import { render as renderStory } from './home-trace-story.js';

/* PROTOTYPE, scene B of /opcion-3/historia/ (Dec 10, 2026), for comparison: the same page, the same story,
   only the opening drawing rebuilt as one scene: one camera (fitted on the bars the figure was drawn against),
   one light, the bars as simple boxes on that camera (fewer, lighter as they recede, their tops into the
   paper), their shadows and his computed from that light, and the figure (a 2.5D picture) graded into it.
   Its files are in public/img/story-b/ (made by tools/story-b/*.py, from the GPT figure); the light, the bars' shadows,
   his shadow and his figure are separate layers (src/story.js, uLayers). Not linked from the site;
   /opcion-3/historia/ is untouched. To drop it: delete this file and public/img/story-b/. */
export const route = 'opcion-3/historia-b/index.html';

export const render = () => {
  let html = renderStory();
  const swap = (a, b) => {
    if (!html.includes(a)) throw new Error(`home-trace-story-b: "${a}" has moved`);
    html = html.replace(a, b);
  };
  swap('src="/img/story/prison.webp"', 'src="/img/story-b/prison.webp"');
  swap('width="1672" height="941" fetchpriority="high"', 'width="1536" height="1024" fetchpriority="high"');
  swap('<body class="page-t3 page-t3-story"', '<body class="page-t3 page-t3-story page-t3-story-b"');
  return html;
};
