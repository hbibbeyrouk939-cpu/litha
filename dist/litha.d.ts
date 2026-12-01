export type LithaTheme = 'light' | 'dark' | 'auto';
export type LithaBeverage = 'espresso' | 'lungo' | 'cappuccino';
export type LithaPresentation = 'modal' | 'adaptive';
export type LithaEcoIcon = 'wood' | 'sail' | 'leaf' | 'handshake';

export interface LithaEcoTip {
  icon?: LithaEcoIcon;
  text: string;
}

export interface LithaLabels {
  brand?: string;
  title?: string;
  ready?: string;
  waiting?: string;
  pouring?: string;
  finalizing?: string;
  served?: string;
  readyNote?: string;
  dismiss?: string;
  continue?: string;
  progress?: string;
  minimize?: string;
  restore?: string;
  dismissReceipt?: string;
  soundOn?: string;
  soundOff?: string;
}

export interface LithaLoaderOptions {
  theme?: LithaTheme;
  beverage?: LithaBeverage;
  accent?: string;
  paper?: string;
  labels?: LithaLabels;
  showEcoTips?: boolean;
  ecoTips?: LithaEcoTip[];
  sound?: boolean;
  showDelay?: number;
  autoClose?: boolean;
  closeDelay?: number;
  mount?: ParentNode;
  nonce?: string;
  presentation?: LithaPresentation;
  reducedMotion?: boolean;
}

export interface LithaLoaderInstance {
  show(initialPercent?: number | null): void;
  setProgress(next: number | null): void;
  complete(): void;
  hide(): void;
  track<T>(
    operation: Promise<T> | ((update: (percent: number | null) => void) => Promise<T>),
    initialPercent?: number | null
  ): Promise<T>;
  destroy(): void;
  setTheme(nextTheme: LithaTheme): void;
  setBeverage(nextBeverage: LithaBeverage): void;
  setReducedMotion(flag: boolean): void;
}

export interface LithaPreviewOptions {
  level?: number;
  state?: 'preview' | 'running' | 'ready';
  beverage?: LithaBeverage;
  unknown?: boolean;
  theme?: LithaTheme;
  reducedMotion?: boolean;
}

export interface LithaPreviewElement extends HTMLDivElement {
  update(options?: LithaPreviewOptions): void;
}

export declare function createLithaLoader(options?: LithaLoaderOptions): LithaLoaderInstance;
export declare function createCoffeePreview(options?: LithaPreviewOptions): LithaPreviewElement;

export declare class LithaCoffeeLoaderElement extends HTMLElement {
  static readonly observedAttributes: string[];
  track<T>(
    operation: Promise<T> | ((update: (percent: number | null) => void) => Promise<T>),
    initialPercent?: number | null
  ): Promise<T>;
}

export declare function defineLithaLoader(tagName?: string): void;

declare global {
  interface HTMLElementTagNameMap {
    'litha-coffee-loader': LithaCoffeeLoaderElement;
  }
}
