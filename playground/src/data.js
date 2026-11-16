/**
 * Fixtures for the consumer playground.
 *
 * Every exported factory returns a fresh tree so "Reset demo" cannot mutate
 * the module-level copy. Ids are explicit and stable because open / selected
 * state, persistence and drag & drop all rely on them.
 */

export function createRowActions() {
  return [
    { id: 'duplicate', label: 'Duplicate', title: 'Duplicate item', icon: '⧉' },
    {
      id: 'delete',
      label: 'Delete',
      title: 'Delete item',
      icon: '🗑',
      danger: true,
    },
  ]
}

export function createInitialItems() {
  return [
    {
      id: 'product',
      title: 'Product',
      description: 'Everything the user sees',
      icon: '🚀',
      tone: '#2563eb',
      children: [
        {
          id: 'product-web',
          title: 'Web application',
          description: 'The main customer-facing app',
          icon: '🖥️',
          badge: 'Active',
          status: 'success',
          children: [
            {
              id: 'product-web-dashboard',
              title: 'Dashboard',
              description: 'KPIs, charts and the activity feed',
              badge: 'New',
              status: 'success',
              actions: createRowActions(),
            },
            {
              id: 'product-web-settings',
              title: 'Settings',
              description: 'Workspace preferences and members',
              actions: createRowActions(),
            },
            {
              id: 'product-web-billing',
              title: 'Billing',
              description: 'Plans, invoices and seats',
              badge: 'Beta',
              status: 'warning',
              meta: '3 seats',
            },
            {
              id: 'product-web-legacy',
              title: 'Legacy dashboard',
              description: 'Read-only while it is migrated',
              badge: 'Disabled',
              disabled: true,
            },
          ],
        },
        {
          id: 'product-mobile',
          title: 'Mobile app',
          description: 'iOS and Android clients',
          icon: '📱',
          children: [
            { id: 'product-mobile-ios', title: 'iOS', badge: '3.5' },
            { id: 'product-mobile-android', title: 'Android', badge: '3.5' },
          ],
        },
        {
          id: 'product-design',
          title: 'Design system',
          description: 'Rendered with a per-item grid layout',
          icon: '🎨',
          layout: 'grid',
          tone: '#7c3aed',
          className: 'playground-highlight',
          children: [
            {
              id: 'product-design-tokens',
              title: 'Design tokens',
              description: 'Colour, spacing and type',
              locked: true,
              badge: 'Locked',
            },
            {
              id: 'product-design-buttons',
              title: 'Buttons',
              description: 'Primary, ghost and danger',
            },
            {
              id: 'product-design-forms',
              title: 'Forms',
              description: 'Inputs, selects and validation',
            },
          ],
        },
      ],
    },
    {
      id: 'operations',
      title: 'Operations',
      description: 'Behind the scenes',
      icon: '🛠️',
      tone: '#0f9488',
      children: [
        {
          id: 'operations-support',
          title: 'Support inbox',
          description: 'Eight conversations need a reply',
          icon: '💬',
          badge: '8',
          status: 'info',
          meta: '2 waiting',
          actions: createRowActions(),
        },
        {
          id: 'operations-releases',
          title: 'Releases',
          icon: '🏷️',
          children: [
            {
              id: 'operations-releases-v2',
              title: 'v2.0.0',
              description: 'Current stable release',
              badge: 'Latest',
              status: 'success',
            },
            {
              id: 'operations-releases-v1',
              title: 'v1.9.4',
              description: 'Maintenance window',
              meta: 'Archived',
            },
          ],
        },
      ],
    },
    {
      id: 'docs',
      title: 'Vue documentation',
      description: 'External link rendered outside the trigger',
      icon: '📚',
      badge: 'External',
      link: 'https://vuejs.org',
    },
    {
      id: 'lazy-resources',
      title: 'External resources',
      description: 'Children load on first expand',
      icon: '📡',
      badge: 'Lazy',
      lazy: true,
      childCount: 3,
    },
    {
      id: 'archived',
      title: 'Archived workspace',
      description: 'Locked, so its rows cannot be dragged',
      icon: '🗄️',
      locked: true,
      children: [
        {
          id: 'archived-legacy',
          title: 'Legacy project',
          description: 'Kept for reference',
          badge: 'Archived',
          status: 'danger',
        },
      ],
    },
  ]
}

/**
 * Lazy loader used by `item.lazy === true`. A real app would fetch from an
 * API; a delay makes the built-in loading state visible.
 */
export function loadChildren(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (item.id !== 'lazy-resources') {
        reject(new Error(`No loader registered for "${item.id}"`))
        return
      }
      resolve([
        {
          id: 'lazy-resources-guide',
          title: 'Migration guide',
          description: 'v1 to v2 in five steps',
          badge: 'Loaded',
          status: 'success',
        },
        {
          id: 'lazy-resources-changelog',
          title: 'Changelog',
          description: 'Every release, newest first',
        },
        {
          id: 'lazy-resources-recipes',
          title: 'Recipes',
          description: 'Search, selection, drag and CRUD',
        },
      ])
    }, 900)
  })
}

/* --------------------------------------------------------------------------
 * Customisation lab fixtures
 * ------------------------------------------------------------------------ */

export function createSlotItems() {
  return [
    {
      id: 'slot-design',
      title: 'Design',
      description: 'Design system notes',
      badge: '4',
      children: [
        { id: 'slot-design-tokens', title: 'Tokens' },
        { id: 'slot-design-type', title: 'Typography' },
      ],
    },
    {
      id: 'slot-engineering',
      title: 'Engineering',
      description: 'Technical documentation',
      children: [{ id: 'slot-engineering-api', title: 'API reference' }],
    },
  ]
}

export function createMappedItems() {
  return [
    {
      key: 'mapped-docs',
      label: 'Documentation',
      summary: 'Guides, references and recipes',
      nodes: [
        {
          key: 'mapped-docs-start',
          label: 'Getting started',
          summary: 'Install in one minute',
        },
        {
          key: 'mapped-docs-api',
          label: 'API reference',
          summary: 'Props, events, slots and methods',
        },
      ],
    },
    {
      key: 'mapped-community',
      label: 'Community',
      summary: 'Questions and contributions',
      nodes: [
        {
          key: 'mapped-community-issues',
          label: 'Issues',
          summary: 'Report a bug',
        },
      ],
    },
  ]
}

export function createAdapterItems() {
  return [
    {
      sys: { id: 'adapter-product' },
      name: 'Product',
      info: { summary: 'Adapter-mapped nodes' },
      emoji: '🧩',
      nodes: [
        {
          sys: { id: 'adapter-roadmap' },
          name: 'Roadmap',
          info: { summary: 'Planned work' },
          emoji: '🗺️',
        },
        {
          sys: { id: 'adapter-feedback' },
          name: 'Feedback',
          info: { summary: 'Customer requests' },
          emoji: '💬',
        },
      ],
    },
    {
      sys: { id: 'adapter-operations' },
      name: 'Operations',
      info: { summary: 'Computed values fall back safely' },
      emoji: '⚙️',
    },
  ]
}

/** Function adapter: every accessor is optional. */
export const adapterExample = {
  getId: (item) => item.sys && item.sys.id,
  getTitle: (item) => item.name,
  getDescription: (item) => item.info && item.info.summary,
  getIcon: (item) => item.emoji,
  getBadge: (item) =>
    Array.isArray(item.nodes) && item.nodes.length
      ? `${item.nodes.length} children`
      : null,
}

/* --------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------ */

export function cloneTree(items) {
  return JSON.parse(JSON.stringify(items))
}

export function countNodes(nodes) {
  let count = 0
  for (const node of nodes || []) {
    count += 1
    if (Array.isArray(node.children)) count += countNodes(node.children)
  }
  return count
}
