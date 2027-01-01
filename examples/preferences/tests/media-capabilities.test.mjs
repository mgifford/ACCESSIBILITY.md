import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mediaCapabilities, captionChoice } from '../settings/media-capabilities.mjs';

test('independent media capabilities and explicit transcript association', () => {
  const audio = mediaCapabilities({ transcript: { available: true } });
  assert.equal(audio.transcriptAvailable, true);
  assert.equal(audio.selectableCaptions, false);
  assert.equal(mediaCapabilities().transcriptAvailable, false);
  const open = mediaCapabilities({ openCaptions: true });
  assert.equal(open.openCaptions, true);
  assert.deepEqual(captionChoice(open, 'off'), { applicable: false });
});

test('selectable captions differ from subtitles, pending and failed tracks', () => {
  const tracks = [
    { kind: 'captions', status: 'ready', language: 'en' },
    { kind: 'captions', status: 'ready', language: 'fr' },
    { kind: 'captions', status: 'pending', language: 'nl' },
    { kind: 'captions', status: 'failed', language: 'de' },
    { kind: 'subtitles', status: 'ready', language: 'es' },
  ];
  const capability = mediaCapabilities({ tracks });
  assert.deepEqual(capability.languages, ['en', 'fr']);
  assert.equal(capability.pendingCaptions, true);
  assert.equal(capability.failedCaptions, true);
  assert.deepEqual(captionChoice(capability, undefined, 'fr'), {
    applicable: true, enabled: true, language: 'fr',
  });
  assert.equal(captionChoice(capability, 'off', 'es').enabled, false);
  assert.equal(captionChoice(capability, 'on', 'es').language, null);
  const replacement = mediaCapabilities({ tracks: [] });
  assert.deepEqual(captionChoice(replacement, 'on'), { applicable: false });
});
