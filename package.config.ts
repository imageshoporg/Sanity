import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',

  // Disable strict API extraction (TSDoc tag validation)
  tsdoc: false,

  // Leave package.json#sideEffects as it is instead of writing it after each build
  sideEffects: false,
})
