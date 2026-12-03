import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

// Strips `@layer <name> { ... }` wrappers from a CSS string, keeping their
// inner rules in place as plain unlayered CSS, and drops bare layer-order
// statements (`@layer a, b, c;`). Brace-depth matching handles the nested
// rules Tailwind emits inside each layer block.
function unwrapCssLayers(css: string): string {
  const withoutOrderDecls = css.replace(/@layer\s+[^{};]+;/g, '');
  let result = '';
  let i = 0;
  while (i < withoutOrderDecls.length) {
    const idx = withoutOrderDecls.indexOf('@layer', i);
    if (idx === -1) {
      result += withoutOrderDecls.slice(i);
      break;
    }
    const braceIdx = withoutOrderDecls.indexOf('{', idx);
    if (braceIdx === -1) {
      result += withoutOrderDecls.slice(i);
      break;
    }
    result += withoutOrderDecls.slice(i, idx);
    let depth = 1;
    let j = braceIdx + 1;
    while (j < withoutOrderDecls.length && depth > 0) {
      if (withoutOrderDecls[j] === '{') depth++;
      else if (withoutOrderDecls[j] === '}') depth--;
      j++;
    }
    result += withoutOrderDecls.slice(braceIdx + 1, j - 1);
    i = j;
  }
  return result;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Unwraps Tailwind v4's native `@layer` blocks in the built CSS.
      // This bundle is injected into an existing WordPress site whose theme
      // ships unlayered CSS (e.g. a plain `button { color: ... }` rule) —
      // per the CSS cascading-layers spec, ANY unlayered rule beats ANY
      // layered rule regardless of specificity, so our Tailwind utilities
      // would silently lose to the host site's styles. Flattening the
      // layers makes our utilities compete on normal specificity/order,
      // which is what every component here is written assuming happens.
      // Do not remove while this bundle is embedded in the WordPress site.
      {
        name: 'unwrap-tailwind-cascade-layers',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const assetsDir = path.resolve(__dirname, 'dist/assets');
          if (!fs.existsSync(assetsDir)) {
            return;
          }
          for (const name of fs.readdirSync(assetsDir)) {
            if (!name.endsWith('.css')) {
              continue;
            }
            const filePath = path.join(assetsDir, name);
            const css = fs.readFileSync(filePath, 'utf8');
            fs.writeFileSync(filePath, unwrapCssLayers(css));
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
          entryFileNames: 'shepower-editions.js',
        },
      },
    },
  };
});
