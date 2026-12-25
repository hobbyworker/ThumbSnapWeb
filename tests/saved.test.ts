import { describe, expect, it } from 'vitest';
import pkg from '../package.json';
import { HISTORY_LIMIT, decodeHistory, decodeOptions, encodeHistory, encodeOptions, type HistoryItem } from '../src/core/saved';

const DEFAULTS = { format: 'original', crop: false, filename: 'id' };
/** What localStorage gives back. */
const stored = (value: unknown): unknown => JSON.parse(JSON.stringify(value));
const envelope = { app: 'thumbsnap', schema: 1, version: pkg.version };
const id = (n: number) => `video-id-${String(n).padStart(2, '0')}`;

describe('saved options', () => {
  it('come back from an envelope that names the app, the schema and the build', () => {
    const options = { format: 'webp', crop: true, filename: 'title' } as const;
    expect(stored(encodeOptions(options))).toEqual({ ...envelope, ...options });
    expect(decodeOptions(stored(encodeOptions(options)))).toEqual(options);
  });

  it('are read from the bare object kept before the envelope', () => {
    expect(decodeOptions({ format: 'avif', crop: true, filename: 'title' })).toEqual({ format: 'avif', crop: true, filename: 'title' });
  });

  it('fall back to the defaults, value by value', () => {
    expect(decodeOptions({ ...envelope, format: 'jpeg', crop: 'yes', filename: 'title' })).toEqual({ ...DEFAULTS, filename: 'title' });
    for (const raw of [undefined, null, 'png', 3, [], {}, envelope]) expect(decodeOptions(raw)).toEqual(DEFAULTS);
  });

  it('are ignored in a schema or from an app this build does not know', () => {
    expect(decodeOptions({ ...envelope, schema: 2, format: 'png' })).toEqual(DEFAULTS);
    expect(decodeOptions({ ...envelope, app: 'other', format: 'png' })).toEqual(DEFAULTS);
  });
});

describe('saved recent videos', () => {
  const at = '2026-12-25T01:02:03.000Z';

  it('come back from an envelope, with or without a title', () => {
    const videos: HistoryItem[] = [{ id: id(1), title: 'One', at }, { id: id(2), at }];
    expect(stored(encodeHistory(videos))).toEqual({ ...envelope, videos });
    expect(decodeHistory(stored(encodeHistory(videos)))).toEqual(videos);
  });

  it('are read from the bare list kept before the envelope, dated in milliseconds', () => {
    expect(decodeHistory([{ id: id(1), title: 'One', at: Date.parse(at) }, { id: id(2), at: Date.parse(at) }])).toEqual([
      { id: id(1), title: 'One', at },
      { id: id(2), at },
    ]);
  });

  it('leave out entries that do not hold up, and stop at the limit', () => {
    const bad = [null, 'x', { id: 'short', at }, { id: id(1) }, { id: id(1), at: 'soon' }, { id: id(1), at: 9e15 }, { id: id(1), title: 5, at }];
    expect(decodeHistory({ ...envelope, videos: [...bad, { id: id(2), at }] })).toEqual([{ id: id(2), at }]);
    const many = Array.from({ length: HISTORY_LIMIT + 3 }, (_, n) => ({ id: id(n), at }));
    expect(decodeHistory({ ...envelope, videos: many }).map((video) => video.id)).toEqual(many.slice(0, HISTORY_LIMIT).map((video) => video.id));
  });

  it('are ignored in a schema or from an app this build does not know', () => {
    const videos = [{ id: id(1), at }];
    expect(decodeHistory({ ...envelope, schema: 2, videos })).toEqual([]);
    expect(decodeHistory({ ...envelope, app: 'other', videos })).toEqual([]);
    expect(decodeHistory({ videos })).toEqual([]);
    for (const raw of [undefined, null, 'x', {}, envelope]) expect(decodeHistory(raw)).toEqual([]);
  });
});
