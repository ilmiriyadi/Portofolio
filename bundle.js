import { rollup } from 'rollup';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import fs from 'fs';
import path from 'path';

async function build() {
  console.log('Starting Rollup bundle build from dist-ts...');
  try {
    const bundle = await rollup({
      input: 'dist-ts/main.js',
      plugins: [
        resolve({ browser: true, preferBuiltins: false }),
        commonjs()
      ]
    });

    const outDir = path.resolve(process.cwd(), 'dist');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    await bundle.write({
      file: 'dist/bundle.js',
      format: 'iife',
      name: 'RiyadiApp',
      sourcemap: false
    });

    await bundle.close();
    console.log('✓ Successfully bundled into dist/bundle.js');
  } catch (err) {
    console.error('Rollup build error:', err);
    process.exit(1);
  }
}

build();
