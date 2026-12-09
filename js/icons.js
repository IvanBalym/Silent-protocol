// Original SVG icons (no external images needed)
(function () {
  const CID = (window.CID = window.CID || {});
  const s = (d, extra = '') => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  CID.ICONS = {
    // unit symbols
    jaguar: s('<path d="M4 4l4.5 3h7L20 4l-1 7-2 5-5 4-5-4-2-5z"/><path d="M9 11.5l1.5.8M15 11.5l-1.5.8M10.5 16h3L12 17.5z"/>'),
    navigator: s('<circle cx="12" cy="12" r="9"/><path d="M12 3.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5L3.5 12 10 10z" fill="currentColor" fill-opacity=".25"/>'),
    eagle: s('<path d="M2 8c4 0 7 1.5 9 4l1-3 1 3c2-2.5 5-4 9-4-3 2-5 4.5-6 8l-2 1-2 4-2-4-2-1C7 12.5 5 10 2 8z"/>'),
    flame: s('<path d="M8 21c-3-3-2-7 1-10 0 3 2 4 2 4 0-4 1-8 5-11-1 4 4 7 3 12a7 7 0 0 1-3 5"/><path d="M11 21c-1.5-1.5-1-3.5.5-5 .5 2 2.5 2.5 2 5"/>'),
    trident: s('<path d="M12 3v18M9 21h6"/><path d="M6 4v6a6 6 0 0 0 12 0V4"/><path d="M12 3l-1.5 2.5M12 3l1.5 2.5M6 4L4.8 6M6 4l1.2 2M18 4l-1.2 2M18 4l1.2 2"/>'),
    // ui
    fingerprint: s('<path d="M12 11v4a6 6 0 0 1-1.5 4M8.5 13a3.5 3.5 0 0 1 7 0v1.5M6 16.5V13a6 6 0 0 1 12 0v1M4 9.5A9 9 0 0 1 20 9M15.5 17.5a9 9 0 0 1-.8 3"/>'),
    folderLock: s('<path d="M20 11V8a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6"/><rect x="14" y="15" width="7" height="5" rx="1"/><path d="M15.5 15v-1.5a2 2 0 0 1 4 0V15"/>'),
    lock: s('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>'),
    unlock: s('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>'),
    network: s('<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v4M12 11l-6 6M12 11l6 6"/>'),
    bot: s('<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V5M9 13h.01M15 13h.01"/>'),
    monitor: s('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    users: s('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
    file: s('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
    flag: s('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    play: s('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>'),
    pause: s('<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>'),
    bulb: s('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    broadcast: s('<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>'),
    back: s('<path d="M15 18l-6-6 6-6"/>'),
    eye: s('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    shield: s('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    check: s('<path d="M5 12.5l4.5 4.5L19 7"/>'),
    x: s('<path d="M6 6l12 12M18 6L6 18"/>'),
    star: s('<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'),
    copy: s('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
    trash: s('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    send: s('<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>'),
    refresh: s('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'),
    plus: s('<path d="M12 5v14M5 12h14"/>'),
    download: s('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  };

  CID.LOGO = `<svg class="logo" viewBox="0 0 100 100" aria-label="CID Software">
    <circle cx="50" cy="50" r="47" fill="none" stroke="#c9a45c" stroke-width="2"/>
    <circle cx="50" cy="50" r="40" fill="none" stroke="#c9a45c" stroke-width="1" opacity=".45"/>
    <path id="arcTop" d="M18 50a32 32 0 0 1 64 0" fill="none"/>
    <text font-size="8.5" fill="#c9a45c" letter-spacing="1.5" font-family="Georgia,serif"><textPath href="#arcTop" startOffset="50%" text-anchor="middle">CID SOFTWARE</textPath></text>
    <path d="M50 30l16 6v12c0 10-7 16-16 19-9-3-16-9-16-19V36z" fill="#16243a" stroke="#c9a45c" stroke-width="2"/>
    <path d="M50 37l3 9.5 9.5 3-9.5 3-3 9.5-3-9.5-9.5-3 9.5-3z" fill="#c9a45c"/>
  </svg>`;

  // Original rubber-duck agent illustration
  CID.DUCK = `<svg class="duck" viewBox="0 0 120 120" aria-label="Agent Duck">
    <ellipse cx="60" cy="112" rx="38" ry="4" fill="#000" opacity=".25"/>
    <path d="M18 74c-8-14 4-22 12-14" fill="#ffcf33"/>
    <ellipse cx="62" cy="84" rx="42" ry="26" fill="#ffd23f"/>
    <path d="M24 80c14 6 40 8 70-2" fill="none" stroke="#e6b31e" stroke-width="2"/>
    <path d="M58 76c10-6 26-4 30 6-10 6-22 6-30-6z" fill="#f2c12e"/>
    <circle cx="52" cy="44" r="27" fill="#ffd23f"/>
    <path d="M52 17c2-6 8-7 9-2-3 0-5 1-6 3" fill="#ffd23f"/>
    <path d="M74 50c14-3 22 1 23 6-6 6-17 7-25 3z" fill="#ff8c2b"/>
    <path d="M73 56c8 1 15 0 22-1" stroke="#d96a12" stroke-width="1.5" fill="none"/>
    <rect x="31" y="35" width="19" height="12" rx="4" fill="#111"/>
    <rect x="55" y="35" width="19" height="12" rx="4" fill="#111"/>
    <path d="M50 39h5M31 38l-6-2" stroke="#111" stroke-width="2.5"/>
    <path d="M35 38l5 0M59 38l5 0" stroke="#fff" stroke-width="1.5" opacity=".6"/>
    <path d="M44 66l-9-5v12zM56 66l9-5v12z" fill="#c0392b"/>
    <circle cx="50" cy="67" r="3.5" fill="#962d22"/>
  </svg>`;

  CID.avatar = function (s) {
    if (s.avatar === 'duck') return `<div class="avatar duck-av">${CID.DUCK}</div>`;
    if (s.id === 'alfred') return `<div class="avatar orb"></div>`;
    return `<div class="avatar initials">${s.avatar}</div>`;
  };
})();
