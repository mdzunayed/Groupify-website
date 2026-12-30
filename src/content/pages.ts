/** Every public page, for the sitemap. `bangla` pages also have a /bn/ version. */
export const pages = [
  { path: '/', bangla: true }, { path: '/safety/', bangla: true }, { path: '/help/', bangla: true }, { path: '/delete-account/', bangla: true },
  { path: '/privacy/', bangla: false }, { path: '/terms/', bangla: false }, { path: '/community-rules/', bangla: false },
] as const;
