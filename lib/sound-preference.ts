const key = 'manav-sound';
let sessionPreference = true;

export function readSoundPreference() {
  try {
    return localStorage.getItem(key) !== 'off';
  } catch {
    return sessionPreference;
  }
}

export function saveSoundPreference(enabled: boolean) {
  sessionPreference = enabled;
  try {
    localStorage.setItem(key, enabled ? 'on' : 'off');
  } catch {
    // Keep the preference in memory when the browser blocks storage.
  }
  if (!enabled) window.dispatchEvent(new Event('manav:mute'));
}
