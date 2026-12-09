// ============================================================
//  SILENT PROTOCOL — game configuration
//  Edit this file before the event (see README.md)
// ============================================================
window.CID_CONFIG = {
  // 'local'    — demo mode: everything is stored in this browser, tabs sync with each other.
  //              Good for testing alone. Does NOT sync between different computers.
  // 'firebase' — real game: all 20+ agents and the host sync through Firebase Realtime Database.
  MODE: 'firebase',

  // Unique id of the game session. Change it to start a completely fresh game.
  GAME_ID: 'silent-protocol-2026',

  // Host (Chief Investigator) opens:  https://your-site/?host=<HOST_KEY>
  // Change it to something only the host knows.
  HOST_KEY: 'oracle-2026',

  // Paste your Firebase web app config here (Firebase console → Project settings → Your apps → Web).
  // Project: silent-protocol-project.
  // TODO: fill apiKey, databaseURL and appId from the console (they were cut off in the screenshot).
  // While databaseURL is empty the game falls back to local demo mode.
  FIREBASE: {
    apiKey: '',
    authDomain: 'silent-protocol-project.firebaseapp.com',
    databaseURL: '', // shown at the top of Realtime Database page, e.g. https://silent-protocol-project-default-rtdb.europe-west1.firebasedatabase.app
    projectId: 'silent-protocol-project',
    messagingSenderId: '244590024130',
    appId: '',
  },

  DEFAULT_DURATION_MIN: 60,

  // Evidence waves open automatically at these minutes (host can also open them earlier).
  AUTO_WAVES_MIN: [0, 15, 30],

  // Minute at which ALFRED secretly asks the "Pixel" agent to confirm operation #047
  // (host can trigger it earlier from Mission Control).
  PIXEL_REQUEST_MIN: 20,

  // Number of units. Agents are balanced across units automatically (any count works).
  UNITS: ['jaguar', 'navigator', 'eagle', 'flame', 'trident'],
};
