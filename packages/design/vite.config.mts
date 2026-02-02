/// <reference types='vitest' />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import * as fs from 'node:fs';
import * as path from 'node:path';
import {defineConfig} from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/design',
  plugins: [
    react(),
    dts({
      entryRoot: 'src',
      tsconfigPath: path.join(import.meta.dirname, 'tsconfig.lib.json'),
    }),
    tailwindcss(),
  ],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  // Configuration for building your library.
  // See: https://vite.dev/guide/build.html#library-mode
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    lib: {
      // Could also be a dictionary or array of multiple entry points.
      entry: {
        index: 'src/index.ts',
        ...computeEntrypoints().reduce(
          (acc, file) => {
            acc[file] = `src/lib/${file}.tsx`;
            return acc;
          },
          {} as Record<string, string>
        ),
      },
      name: '@lambda-studio/design',
      fileName: (_format, entryName) => `${entryName}.js`,
      // Change this to the formats you want to support.
      // Don't forget to update your package.json as well.
      formats: ['es' as const],
    },
    rollupOptions: {
      // External packages that should not be bundled into your library.
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {dir: 'dist'},
    },
  },
  test: {
    name: '@lambda-studio/design',
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8' as const,
    },
  },
}));

function computeEntrypoints(): string[] {
  const STORYBOOK_FILE_EXT_PATTERNS = ['.stories.'];
  const TEST_FILE_EXT_PATTERN = ['.test.', '.spec.'];

  function isStorybookFile(file: string): boolean {
    return STORYBOOK_FILE_EXT_PATTERNS.some((extension) => file.includes(extension));
  }

  function isTestFile(file: string): boolean {
    return TEST_FILE_EXT_PATTERN.some((extension) => file.includes(extension));
  }

  const base = path.join(import.meta.dirname, 'src', 'lib');
  const files = fs.readdirSync(base);
  return files
    .filter((file) => !isStorybookFile(file) && !isTestFile(file))
    .map((file) => file.trim().replace('.tsx', ''))
    .sort();
}
