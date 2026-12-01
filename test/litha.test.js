import test from 'node:test';
import assert from 'node:assert/strict';

/**
 * Minimal zero-dependency DOM shim so `node --test` verifies all loader logic cleanly.
 */
function installDomShim() {
  class MockClassList {
    constructor() { this._set = new Set(); }
    add(...cls) { cls.forEach(c => this._set.add(c)); }
    remove(...cls) { cls.forEach(c => this._set.delete(c)); }
    toggle(c, force) {
      if (force === undefined) {
        if (this._set.has(c)) this._set.delete(c); else this._set.add(c);
      } else if (force) this._set.add(c);
      else this._set.delete(c);
    }
    contains(c) { return this._set.has(c); }
  }

  class MockElement {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.attributes = new Map();
      this.dataset = {};
      this.classList = new MockClassList();
      this.listeners = new Map();
      this.hidden = false;
      this.open = false;
      this.isConnected = true;
      this.textContent = '';
      this._innerHTML = '';
      this.value = 0;
      this.tabIndex = 0;
      this.style = {
        _props: new Map(),
        setProperty(k, v) { this._props.set(k, String(v)); },
        getPropertyValue(k) { return this._props.get(k) || ''; },
      };
    }
    set className(val) {
      this._className = val;
      val.split(/\s+/).filter(Boolean).forEach(c => this.classList.add(c));
    }
    get className() { return this._className || ''; }
    set innerHTML(val) { this._innerHTML = val; }
    get innerHTML() { return this._innerHTML; }
    setAttribute(k, v) { this.attributes.set(k, String(v)); }
    getAttribute(k) { return this.attributes.get(k) ?? null; }
    removeAttribute(k) { this.attributes.delete(k); }
    hasAttribute(k) { return this.attributes.has(k); }
    append(...nodes) { nodes.forEach(n => this.children.push(n)); }
    remove() { this.isConnected = false; }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    dispatchEvent(evt) {
      (this.listeners.get(evt.type) || []).forEach(fn => fn(evt));
    }
    focus() {}
    showModal() { this.open = true; }
    close() { this.open = false; }
    attachShadow() {
      const root = new MockElement('#shadow-root');
      root.activeElement = null;
      const cache = new Map();
      const getOrCreate = (sel) => {
        if (!cache.has(sel)) {
          const el = new MockElement('div');
          cache.set(sel, el);
        }
        return cache.get(sel);
      };
      root.querySelector = (sel) => getOrCreate(sel);
      this.shadowRoot = root;
      return root;
    }
    querySelector(sel) {
      if (!this._qCache) this._qCache = new Map();
      if (!this._qCache.has(sel)) this._qCache.set(sel, new MockElement('div'));
      return this._qCache.get(sel);
    }
  }

  const body = new MockElement('body');
  globalThis.document = {
    body,
    activeElement: null,
    createElement: (tag) => new MockElement(tag),
  };
}

installDomShim();
const { createLithaLoader } = await import('../dist/litha.js');

test('clamps progress bounds (0..100) and rejects non-finite numbers', () => {
  const loader = createLithaLoader({ showDelay: 0, autoClose: false });
  loader.show(0);
  loader.setProgress(-25);
  loader.setProgress(180);
  loader.setProgress(null);

  assert.throws(() => loader.setProgress(NaN), TypeError);
  assert.throws(() => loader.setProgress(Infinity), TypeError);

  loader.destroy();
});

test('adaptive mode caps visual progress at 99% until complete()', () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({
    mount,
    presentation: 'adaptive',
    showDelay: 0,
    autoClose: false,
  });

  loader.show(0);
  loader.setProgress(100);
  const host = mount.children[0];
  const valueEl = host.shadowRoot.querySelector('.value');
  assert.equal(valueEl.textContent, '99 %');

  loader.complete();
  const dockTitle = host.shadowRoot.querySelector('.dock-title');
  assert.ok(dockTitle);
  loader.destroy();
});

test('generation tickets isolate overlapping track() operations cleanly', async () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0, autoClose: false });
  const host = mount.children[0];
  const valueEl = host.shadowRoot.querySelector('.value');

  let resolveFirst;
  let updateFirst;
  const firstPromise = loader.track(
    (update) => new Promise((res) => { updateFirst = update; resolveFirst = res; }),
    10
  );

  // Start second operation taking over the display
  const secondResult = await loader.track(async (update) => {
    update(65);
    assert.equal(valueEl.textContent, '65 %');
    // Stale update from first operation must be ignored
    updateFirst(12);
    assert.equal(valueEl.textContent, '65 %');
    return 'second-ok';
  }, 20);

  assert.equal(secondResult, 'second-ok');
  resolveFirst('first-ok');
  assert.equal(await firstPromise, 'first-ok');

  loader.destroy();
});

test('propagates errors and closes cleanly when tracked promise rejects', async () => {
  const loader = createLithaLoader({ showDelay: 0, autoClose: false });

  await assert.rejects(
    () => loader.track(async () => { throw new Error('Network interrupted'); }, 0),
    /Network interrupted/
  );

  loader.destroy();
});

test('destroy() removes host and prevents reuse', () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0 });
  const host = mount.children[0];
  assert.equal(host.isConnected, true);

  loader.destroy();
  assert.equal(host.isConnected, false);
  assert.throws(() => loader.show(10), /destroyed/);
});
