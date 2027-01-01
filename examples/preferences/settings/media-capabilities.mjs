/**
 * Classify capabilities supplied by a player adapter. This does not load,
 * select, validate, or play media. Pending and failed captions are distinct.
 * Track descriptors must reflect actual player/HTML track events and API.
 */
export function mediaCapabilities({ tracks = [], openCaptions = false, transcript = null } = {}) {
  const captions = tracks.filter(track => track.kind === 'captions');
  const available = captions.filter(track => track.status === 'ready');
  return {
    selectableCaptions: available.length > 0,
    languages: [...new Set(available.map(track => track.language).filter(Boolean))],
    pendingCaptions: captions.some(track => track.status === 'pending'),
    failedCaptions: captions.some(track => track.status === 'failed'),
    openCaptions: openCaptions === true,
    transcriptAvailable: transcript?.available === true,
  };
}

/** Preference lookup only: choosing a usable track and invoking the player's
 * API remain the adapter's responsibility. Open captions cannot be disabled.
 */
export function captionChoice(capabilities, preference, language) {
  if (!capabilities.selectableCaptions) return { applicable: false };
  return {
    applicable: true,
    enabled: preference !== 'off',
    language: capabilities.languages.includes(language) ? language : null,
  };
}
