/**
 * The demo app keeps Core-js polyfills for older browsers.
 * The published library does not: consumers already transpile for their own
 * targets, and injecting polyfills here would both bloat the bundle and create
 * a hidden runtime dependency.
 */
const isLibraryBuild = process.env.VUE_CLI_BUILD_TARGET === 'lib'

module.exports = {
  presets: [
    [
      '@vue/cli-plugin-babel/preset',
      isLibraryBuild ? { useBuiltIns: false } : {},
    ],
  ],
}
