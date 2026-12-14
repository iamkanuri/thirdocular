import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Relative base so the build works at both iamkanuri.github.io/thirdocular
// and the thirdocular.com custom domain.
//
// The @font-face blocks reference woff2 files from public/fonts with relative
// URLs so they resolve correctly under both deployments. Vite can't resolve
// public assets at build time and warns about it — that's expected (they're
// served verbatim from the site root), so we filter just that message to keep
// the build log clean.
// Maintained HTML entry points. index.html was implicit before other entries existed; naming
// it here is required, because declaring rollupOptions.input REPLACES Vite's
// default entry rather than adding to it — omitting it would silently stop
// building the home page.
//
// These pages are real Vite entries rather than files dropped in public/,
// so they share the hashed CSS bundle with the home page and cannot drift from
// the design tokens. Everything already under public/ (the ARS bundles, the
// findings pages) is untouched and still copied verbatim.
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        team: resolve(import.meta.dirname, 'agent-team-fit/index.html'),
        accuracy: resolve(import.meta.dirname, 'accuracy/index.html'),
        accuracySample: resolve(import.meta.dirname, 'accuracy/sample/index.html'),
        accuracyLaunchCheck: resolve(import.meta.dirname, 'accuracy/sample/launch-check/index.html'),
        lessons: resolve(import.meta.dirname, 'lessons/index.html'),
        retired: resolve(import.meta.dirname, 'retired/index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
        home: resolve(import.meta.dirname, 'index.html'),
        notes: resolve(import.meta.dirname, 'notes/index.html'),
        replay: resolve(import.meta.dirname, 'notes/same-commit-two-answers/index.html'),
        correction: resolve(import.meta.dirname, 'notes/correcting-my-error-bound/index.html'),
        declarations: resolve(import.meta.dirname, 'notes/tools-that-say-what-they-change/index.html'),
        priviLessons: resolve(import.meta.dirname, 'retired/privi/index.html'),
        aislelensLessons: resolve(import.meta.dirname, 'retired/aislelens/index.html'),
      },
    },
  },
  customLogger: (() => {
    const base = console;
    const mute = (msg) => typeof msg === 'string' && msg.includes("didn't resolve at build time");
    return {
      info: (m) => base.info(m),
      warn: (m) => {
        if (!mute(m)) base.warn(m);
      },
      warnOnce: (m) => {
        if (!mute(m)) base.warn(m);
      },
      error: (m) => base.error(m),
      clearScreen: () => {},
      hasErrorLogged: () => false,
      hasWarned: false,
    };
  })(),
});
