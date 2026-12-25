/**
 * What the tool keeps in localStorage. Each key holds an envelope, `{ app, schema, version, … }`, with its values beside
 * those three: `schema` goes up only when the shape changes, `version` is the build that wrote it.
 */
import { version } from '../../package.json';
import type { FilenameStyle } from './filename';
import type { OutputFormat } from './image';
import { isVideoId } from './parse';

export interface ThumbSnapOptions {
  format: OutputFormat;
  crop: boolean;
  filename: FilenameStyle;
}

export interface HistoryItem {
  readonly id: string;
  readonly title?: string | undefined;
  /** When it was looked up, ISO 8601. */
  readonly at: string;
}

export const OPTIONS_KEY = 'thumbsnap:options';
export const HISTORY_KEY = 'thumbsnap:history';
export const HISTORY_LIMIT = 8;

const APP = 'thumbsnap';
const SCHEMA = 1;
const FORMATS: readonly OutputFormat[] = ['original', 'png', 'webp', 'avif'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Whether a stored object is this tool's, in the shape this build knows. */
function isKnown(value: Record<string, unknown>): boolean {
  return value['app'] === APP && value['schema'] === SCHEMA;
}

function isoDate(value: unknown): string | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

/** Anything missing or unknown becomes its default. Options saved before there was an envelope are the bare object. */
export function decodeOptions(raw: unknown): ThumbSnapOptions {
  const saved = isRecord(raw) && (isKnown(raw) || !('schema' in raw)) ? raw : {};
  return {
    format: FORMATS.find((format) => format === saved['format']) ?? 'original',
    crop: saved['crop'] === true,
    filename: saved['filename'] === 'title' ? 'title' : 'id',
  };
}

export function encodeOptions({ format, crop, filename }: ThumbSnapOptions): object {
  return { app: APP, schema: SCHEMA, version, format, crop, filename };
}

/** Entries that don't hold up are left out. A list saved before there was an envelope is a bare array, dated in ms. */
export function decodeHistory(raw: unknown): HistoryItem[] {
  const videos = isRecord(raw) && isKnown(raw) ? raw['videos'] : raw;
  if (!Array.isArray(videos)) return [];
  return videos
    .flatMap((item: unknown): HistoryItem[] => {
      if (!isRecord(item)) return [];
      const { id, title } = item;
      const at = isoDate(item['at']);
      if (typeof id !== 'string' || !isVideoId(id) || !at) return [];
      if (title !== undefined && typeof title !== 'string') return [];
      return [{ id, title, at }];
    })
    .slice(0, HISTORY_LIMIT);
}

export function encodeHistory(videos: readonly HistoryItem[]): object {
  return { app: APP, schema: SCHEMA, version, videos };
}
