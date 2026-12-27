import { RenderMode, ServerRoute } from '@angular/ssr';

// Movies come from a live API, so pages render in the browser instead of
// being frozen into static HTML at build time.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
