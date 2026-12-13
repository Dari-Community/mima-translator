// Line icons, 24px grid, drawn with currentColor strokes.
window.MIMA_ICONS = (() => {
  const P = {
    general: '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
    tech: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8.5 20h7M12 16v4"/><path d="M9.5 8.5 7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5"/>',
    medicine: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v2.5a5 5 0 0 0 10 0V13"/><circle cx="20" cy="11" r="2"/>',
    engineering: '<path d="M3 20h18M5 20V10l7-5 7 5v10"/><path d="M9.5 20v-5h5v5M12 5v3"/>',
    law: '<path d="M12 3v17M7 20h10M5 6h14"/><path d="M5 6 2.5 12a2.5 2.5 0 0 0 5 0L5 6zM19 6l-2.5 6a2.5 2.5 0 0 0 5 0L19 6z"/>',
    business: '<path d="M3 20h18"/><path d="M6 16v-4M10.5 16V8M15 16v-6M19.5 16V5"/>',
    education: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9z"/><path d="M6.5 11v4.5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2V11M21.5 9v5"/>',
    islamic: '<path d="M15.5 4a8 8 0 1 0 4.5 12.8A6.5 6.5 0 1 1 15.5 4z"/><path d="m17.5 8 .6 1.6 1.7.1-1.3 1.1.4 1.6-1.4-.9-1.4.9.4-1.6-1.3-1.1 1.7-.1z"/>',
    media: '<path d="M4 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><path d="m16 10.5 5-3v9l-5-3"/>',
    agriculture: '<path d="M12 21V9"/><path d="M12 13c-4 0-6-2.5-6-6 4 0 6 2.5 6 6zM12 11c0-3.5 2-6 6-6 0 3.5-2 6-6 6z"/><path d="M7 21h10"/>',
    ngo: '<path d="M12 20s-7.5-4.3-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.7-7.5 10-7.5 10z"/><path d="M8.5 11.5h2l1-2 1.5 4 1-2h1.5"/>',
    design: '<path d="M4 20l3.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20z"/><path d="M14 6.5l3 3"/>',
    science: '<path d="M9.5 3h5M10.5 3v6L5 18.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L13.5 9V3"/><path d="M7.5 15h9"/>',
    plain: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>'
  };
  return id => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[id] || P.general}</svg>`;
})();
