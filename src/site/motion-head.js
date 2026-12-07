// Head snippet for pages with scroll choreography (src/motion.js): hides the entry states before the
// first paint so intros play, unless the visitor prefers reduced motion. If the motion module has
// not started within 4 s, everything is shown as it is.
export const MOTION_HEAD = `
  <script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('has-motion');setTimeout(function(){if(!window.__motion)document.documentElement.classList.remove('has-motion')},4000)}</script>`;
