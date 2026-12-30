/// <reference lib="dom" />

export type Orientation = 'landscape' | 'portrait';
export type Schema = 1 | 2;
export interface Dimensions { width: number; height: number }
export interface ViewportTransform { scale: number; left: number; top: number }
export interface NumericState {
  translateX: number; translateY: number; scaleX: number; scaleY: number;
  rotation: number; opacity: number;
}
export interface AnimationState extends NumericState { src?: string }
export interface Keyframe extends Partial<NumericState> { t: number; src?: string }
export interface NormalizedKeyframe extends AnimationState { t: number }
export interface Animation {
  durationMs: number; iterations?: number | 'infinite'; keyframes: Keyframe[];
}
export interface NormalizedAnimation {
  durationMs: number; iterations: number | 'infinite'; keyframes: NormalizedKeyframe[];
}
export interface ObjectBase {
  id: string; x: number; y: number; w: number; h: number;
  color?: string; text?: string;
}
export type V1Object = ObjectBase & ({type: 'rect' | 'text' | 'line'} | {type: 'image'; src: string});
export type V2Object = (V1Object | (ObjectBase & ({type: 'ellipse'} | {type: 'polygon'; points: [number, number][] }))) & {animation?: Animation};
export type Board = {demo: true; orientation?: Orientation} & (
  {schema: 1; objects: V1Object[]} |
  {schema: 2; objects: V2Object[]}
);
type Canonical<T> = T extends ObjectBase ? T & {color: string; text: string} : never;
export type NormalizedV1Object = Canonical<V1Object>;
type CanonicalV2<T> = T extends ObjectBase ? Omit<T, 'animation'> & {color: string; text: string; animation?: NormalizedAnimation} : never;
export type NormalizedV2Object = CanonicalV2<V2Object>;
export type NormalizedBoard = {demo: true; orientation?: Orientation} & (
  {schema: 1; objects: NormalizedV1Object[]} |
  {schema: 2; objects: NormalizedV2Object[]}
);
export interface PreparedBoard {
  board: NormalizedBoard; dimensions: Dimensions; images: Map<string, CanvasImageSource>;
}
export interface RendererStyle {
  background: string; rectRadius: number; lineWidth: number;
  fontFamily: string; fontWeight: number | string; lineHeight: number;
}
export interface RenderOptions {
  width?: number; height?: number; pixelRatio?: number;
  elapsedMs?: number; style?: Partial<RendererStyle>;
}
export const SUPPORTED_SCHEMAS: readonly [1, 2];
export const SHAPE_TYPES: readonly ['ellipse', 'polygon'];
export const MIN_POLYGON_POINTS: 3;
export const MAX_POLYGON_POINTS: 64;
export const MAX_ANIMATION_IMAGE_TOTAL_LENGTH: 2000000;
export const MAX_ANIMATION_IMAGE_KEYFRAMES: 16;
export function boardDimensions(board?: {orientation?: Orientation}): Dimensions;
export function fitViewport(width: number, height: number, dimensions: Dimensions): ViewportTransform;
export function validateBoard(board: unknown): NormalizedBoard;
export function parseBoard(json: string): NormalizedBoard;
export function validateImageSource(src: unknown): string;
export function normalizeAnimation(animation: unknown, object?: {type?: V2Object['type']; src?: string}): NormalizedAnimation;
export function evaluateAnimation(animation: NormalizedAnimation, elapsedMs: number): AnimationState;
export function staticAnimationState(object?: {type?: V2Object['type']; src?: string; animation?: Animation}): AnimationState;
export function animationImageSources(object: V2Object): string[];
export function assertAnimationImageBudget(objects: readonly V2Object[]): number;
export function applyAnimationTransform(ctx: CanvasRenderingContext2D, object: Pick<ObjectBase, 'x' | 'y' | 'w' | 'h'>, state: AnimationState): void;
export function prepareBoard(input: unknown, options?: {loadImage?: (src: string) => CanvasImageSource | Promise<CanvasImageSource>}): Promise<PreparedBoard>;
export function renderBoard(canvas: HTMLCanvasElement, prepared: PreparedBoard, options?: RenderOptions): ViewportTransform;
export function wrapText(text: string, maxWidth: number, measure: (text: string) => number): string[];
