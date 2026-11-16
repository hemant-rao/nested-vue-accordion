/**
 * Public entry point for `nested-vue-accordion`.
 *
 * Three ways to use it:
 *   1. Local component:    import MultilevelAccordion from 'nested-vue-accordion'
 *   2. Named component:    import { MultilevelAccordion } from 'nested-vue-accordion'
 *   3. Global plugin:      import { install } from 'nested-vue-accordion'
 *                          app.use(install)
 *
 * The component itself is dependency-free beyond Vue, so this file only adds
 * the convenience `install` helper and named exports.
 */
import MultilevelAccordion from './components/MultilevelAccordion.vue'

/** Register the component globally: `app.use(MultilevelAccordionPlugin)`. */
export const MultilevelAccordionPlugin = {
  install(app, options = {}) {
    const name =
      typeof options.name === 'string' && options.name.trim()
        ? options.name.trim()
        : 'MultilevelAccordion'
    app.component(name, MultilevelAccordion)
  },
}

/** Standalone helper: `install(app)` or `app.use({ install })`. */
export function install(app, options = {}) {
  MultilevelAccordionPlugin.install(app, options)
}

// `app.use(MultilevelAccordion)` also works without importing a plugin object.
MultilevelAccordion.install = (app, options = {}) => {
  MultilevelAccordionPlugin.install(app, options)
}

export { MultilevelAccordion }
export default MultilevelAccordion
