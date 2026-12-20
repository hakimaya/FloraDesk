// Interface icons are small, reusable line drawings.
const paths = {
  dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  plant:'<path d="M12 22v-9M12 15C4 15 3 5 3 5s9-1 9 8M12 18c1-9 9-10 9-10s1 10-9 10"/>',
  cloud:'<path d="M5 17a4 4 0 0 1-.2-8A6 6 0 0 1 16 7a5 5 0 0 1 1 10Z"/><path d="M3 5 2 4m7-2V1m6 2 1-1"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  box:'<path d="m3 7 9-4 9 4v10l-9 4-9-4ZM3 7l9 4 9-4m-9 4v10m-4-16 9 4"/>',
  wallet:'<rect x="3" y="6" width="17" height="14" rx="2"/><path d="M3 8V6l13-3v3m4 5h2v5h-5a2.5 2.5 0 0 1 0-5Z"/>',
  alert:'<path d="M10.3 4.1 2.6 18a2 2 0 0 0 1.8 3h15.2a2 2 0 0 0 1.8-3L13.7 4.1a2 2 0 0 0-3.4 0ZM12 9v4m0 4h.01"/>',
  chart:'<path d="M4 4v16h16M8 15v-3m5 3V7m5 8v-5"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  list:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
  edit:'<path d="m13 6 5 5M4 20l5-1L20 8a2 2 0 0 0-5-5L4 15Z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>'
};
export function setIcons(root=document){
  root.querySelectorAll('[data-icon]').forEach(el=>{
    const drawing=paths[el.dataset.icon];
    if(drawing){el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+drawing+'</svg>'; el.setAttribute('aria-hidden','true');}
  });
}
