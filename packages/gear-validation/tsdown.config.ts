import ttsc from '@ttsc/unplugin/rolldown';
import { defineConfig } from 'tsdown';

export default defineConfig({
  plugins: [ttsc({ project: './tsconfig.lib.json' })],
  entry: './src/index.ts',
  tsconfig: './tsconfig.lib.json',
});
