<template>
  <div class="playground">
    <!-- Sticky context bar -->
    <header class="topbar">
      <div class="shell topbar__inner">
        <div class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="2" />
              <rect x="14" y="3" width="7" height="7" rx="2" />
              <rect x="8.5" y="14" width="7" height="7" rx="2" />
              <path d="M6.5 10v2.5a2 2 0 0 0 2 2H10M17.5 10v2.5a2 2 0 0 1-2 2H14" />
            </svg>
          </span>
          <span class="brand-copy">
            <strong>nested-vue-accordion</strong>
            <span>Consumer playground</span>
          </span>
        </div>

        <div class="topbar__meta">
          <span class="status-dot" aria-hidden="true"></span>
          <span class="status-text">linked from node_modules</span>
          <span class="version-chip">v{{ pkg.version }}</span>
        </div>
      </div>
    </header>

    <main id="top" class="shell page">
      <!-- Intro -->
      <section class="hero">
        <div class="hero__copy">
          <p class="eyebrow">
            <span class="eyebrow-dot" aria-hidden="true"></span>
            End-user test page
          </p>
          <h1>
            This tree runs from the
            <span class="accent">installed package</span>.
          </h1>
          <p class="lede">
            Everything below imports <code>nested-vue-accordion</code> by name
            and loads <code>nested-vue-accordion/style.css</code>. There are no
            relative imports into <code>src/</code>, so a broken npm entry point
            or a missing stylesheet breaks this page immediately.
          </p>

          <div class="install-line">
            <span class="install-prompt" aria-hidden="true">$</span>
            <code>npm install nested-vue-accordion</code>
            <button class="ghost-button" type="button" @click="copyInstall">
              {{ copied ? 'Copied' : 'Copy' }}
            </button>
          </div>

          <div class="hero__badges" aria-label="Package highlights">
            <span>Vue 3.5+</span>
            <span>ESM + CJS + UMD</span>
            <span>Zero runtime deps</span>
            <span>Styles exported</span>
          </div>
        </div>

        <aside class="verify-card" aria-labelledby="verify-title">
          <div class="verify-card__head">
            <span class="verify-check" aria-hidden="true">✓</span>
            <div>
              <strong id="verify-title">Package checks</strong>
              <span>Resolved at runtime in the browser</span>
            </div>
          </div>
          <ul>
            <li
              v-for="check in packageChecks"
              :key="check.label"
              :class="check.ok ? 'is-ok' : 'is-bad'"
            >
              <span class="check-icon" aria-hidden="true">
                {{ check.ok ? '✓' : '✕' }}
              </span>
              <span class="check-copy">
                <strong>{{ check.label }}</strong>
                <code>{{ check.detail }}</code>
              </span>
            </li>
          </ul>
        </aside>
      </section>

      <!-- Workspace -->
      <section class="workspace-grid">
        <div class="workspace-main">
          <article class="card tree-card">
            <header class="card-head">
              <div>
                <p class="card-kicker">Live component</p>
                <h2>Workspace tree</h2>
                <p>
                  Search, tri-state selection, drag and drop, lazy loading,
                  persistence, undo/redo and the imperative API are all wired
                  to the package.
                </p>
              </div>
              <div class="card-stats" aria-label="Tree statistics">
                <span><strong>{{ stats.count }}</strong>nodes</span>
                <span><strong>{{ stats.depth }}</strong>levels</span>
              </div>
            </header>

            <div class="control-grid">
              <label class="control">
                <span>Variant</span>
                <select v-model="variant">
                  <option value="default">default</option>
                  <option value="minimal">minimal</option>
                  <option value="bordered">bordered</option>
                  <option value="glass">glass</option>
                </select>
              </label>
              <label class="control">
                <span>Size</span>
                <select v-model="size">
                  <option value="sm">sm</option>
                  <option value="md">md</option>
                  <option value="lg">lg</option>
                </select>
              </label>
              <label class="control">
                <span>Layout</span>
                <select v-model="layout">
                  <option value="row">row</option>
                  <option value="grid">grid</option>
                </select>
              </label>
              <label class="control">
                <span>Indicator</span>
                <select v-model="indicator">
                  <option value="chevron">chevron</option>
                  <option value="plus">plus</option>
                </select>
              </label>
            </div>

            <div class="switch-row">
              <label class="switch">
                <input v-model="allowMultipleOpen" class="switch-input" type="checkbox" />
                <span class="switch-track" aria-hidden="true"></span>
                <span>Multiple open</span>
              </label>
              <label class="switch">
                <input
                  v-model="searchable"
                  class="switch-input"
                  type="checkbox"
                  @change="onSearchableChange"
                />
                <span class="switch-track" aria-hidden="true"></span>
                <span>Search</span>
              </label>
              <label class="switch">
                <input v-model="selectable" class="switch-input" type="checkbox" />
                <span class="switch-track" aria-hidden="true"></span>
                <span>Selection</span>
              </label>
              <label class="switch">
                <input v-model="dragEnabled" class="switch-input" type="checkbox" />
                <span class="switch-track" aria-hidden="true"></span>
                <span>Drag &amp; drop</span>
              </label>
            </div>

            <div class="button-row">
              <button class="btn" type="button" @click="expandAll">Expand all</button>
              <button class="btn" type="button" @click="collapseAll">Collapse all</button>
              <button class="btn" type="button" :disabled="!canUndo" @click="undo">
                Undo
                <span class="btn-count">{{ historyCounts.undo }}</span>
              </button>
              <button class="btn" type="button" :disabled="!canRedo" @click="redo">
                Redo
                <span class="btn-count">{{ historyCounts.redo }}</span>
              </button>
            </div>

            <div class="button-row">
              <button class="btn btn-primary" type="button" @click="addRootItem">
                + Add root item
              </button>
              <button class="btn" type="button" @click="addChildItem">
                + Add under Product
              </button>
              <button class="btn btn-ghost" type="button" @click="resetDemo">
                Reset demo
              </button>
            </div>

            <div class="tree-canvas">
              <MultilevelAccordion
                ref="tree"
                v-model:items="items"
                v-model:open-ids="openIds"
                v-model:selected-ids="selectedIds"
                v-model:query="query"
                :allow-multiple-open="allowMultipleOpen"
                :searchable="searchable"
                :selectable="selectable"
                :drag-enabled="dragEnabled"
                :variant="variant"
                :size="size"
                :indicator="indicator"
                :layout="layout"
                :load-children="loadChildren"
                persist-key="consumer-playground-v2"
                aria-label="Consumer playground workspace tree"
                @toggle="onToggle"
                @select="onSelect"
                @reorder="onReorder"
                @drag-start="onDragStart"
                @drag-end="onDragEnd"
                @action="onAction"
                @search="onSearch"
                @load="onLoad"
                @load-error="onLoadError"
                @history-change="onHistory"
              />
            </div>

            <footer class="tree-hint">
              <span><kbd>↑</kbd><kbd>↓</kbd> move focus</span>
              <span><kbd>→</kbd> expand</span>
              <span><kbd>←</kbd> collapse</span>
              <span><kbd>Space</kbd> toggle or grab</span>
              <span class="tree-hint__note">
                Drag the six-dot handle — drop before, after or inside a branch.
              </span>
            </footer>
          </article>

          <!-- Customisation lab -->
          <article class="card lab-card">
            <header class="card-head">
              <div>
                <p class="card-kicker">Customisation paths</p>
                <h2>Slots, fields &amp; adapter</h2>
                <p>
                  The same component adapts to custom markup or a completely
                  different data shape. Switch between the three examples.
                </p>
              </div>
              <label class="control control--compact">
                <span>Variant</span>
                <select v-model="labVariant">
                  <option value="default">default</option>
                  <option value="minimal">minimal</option>
                  <option value="bordered">bordered</option>
                  <option value="glass">glass</option>
                  <option value="unstyled">unstyled</option>
                </select>
              </label>
            </header>

            <div class="tab-row" role="tablist" aria-label="Customisation examples">
              <button
                v-for="tab in labTabs"
                :key="tab.value"
                class="tab"
                :class="{ 'is-active': labMode === tab.value }"
                type="button"
                role="tab"
                :aria-selected="labMode === tab.value"
                @click="labMode = tab.value"
              >
                {{ tab.label }}
              </button>
            </div>

            <div class="lab-body">
              <div class="lab-demo" role="tabpanel">
                <MultilevelAccordion
                  v-if="labMode === 'slots'"
                  :items="slotItems"
                  :variant="labVariant"
                  allow-multiple-open
                  aria-label="Custom slots example"
                >
                  <template #header="{ item, isOpen, hasChildren, level }">
                    <span class="mini-row">
                      <span
                        class="mini-row__dot"
                        :class="{ 'is-open': isOpen }"
                        aria-hidden="true"
                      ></span>
                      <span class="mini-row__title">{{ item.title }}</span>
                      <span v-if="hasChildren" class="mini-row__tag">
                        level {{ level + 1 }}
                      </span>
                      <span v-if="item.description" class="mini-row__desc">
                        {{ item.description }}
                      </span>
                    </span>
                  </template>
                  <template #indicator="{ open }">
                    <span
                      class="mini-chevron"
                      :class="{ 'is-open': open }"
                      aria-hidden="true"
                    >⌄</span>
                  </template>
                </MultilevelAccordion>

                <MultilevelAccordion
                  v-else-if="labMode === 'fields'"
                  :items="mappedItems"
                  :fields="{
                    id: 'key',
                    title: 'label',
                    description: 'summary',
                    children: 'nodes',
                  }"
                  :variant="labVariant"
                  allow-multiple-open
                  aria-label="Fields mapping example"
                />

                <MultilevelAccordion
                  v-else
                  :items="adapterItems"
                  :fields="{ children: 'nodes' }"
                  :adapter="adapterExample"
                  :variant="labVariant"
                  allow-multiple-open
                  aria-label="Adapter example"
                />
              </div>

              <pre class="lab-code"><code>{{ labCode }}</code></pre>
            </div>
          </article>
        </div>

        <!-- Sidebar -->
        <aside class="workspace-side">
          <article class="card state-card">
            <header class="card-head card-head--tight">
              <div>
                <p class="card-kicker">Reactive state</p>
                <h2>v-model values</h2>
              </div>
              <span class="live-pill">live</span>
            </header>

            <dl class="stat-grid">
              <div><dt>Nodes</dt><dd>{{ stats.count }}</dd></div>
              <div><dt>Depth</dt><dd>{{ stats.depth }}</dd></div>
              <div><dt>Open</dt><dd>{{ openIds.length }}</dd></div>
              <div><dt>Selected</dt><dd>{{ selectedIds.length }}</dd></div>
            </dl>

            <div class="state-block">
              <div class="state-block__head">
                <span>openIds</span>
                <span class="count-pill">{{ openIds.length }}</span>
              </div>
              <div class="chip-list">
                <code v-for="id in visibleOpenIds" :key="id" class="chip">{{ id }}</code>
                <span v-if="openIds.length > visibleOpenIds.length" class="chip chip--muted">
                  +{{ openIds.length - visibleOpenIds.length }}
                </span>
                <span v-if="!openIds.length" class="empty-note">none</span>
              </div>
            </div>

            <div class="state-block">
              <div class="state-block__head">
                <span>selectedIds</span>
                <span class="count-pill">{{ selectedIds.length }}</span>
              </div>
              <div class="chip-list">
                <code v-for="id in visibleSelectedIds" :key="id" class="chip chip--green">
                  {{ id }}
                </code>
                <span
                  v-if="selectedIds.length > visibleSelectedIds.length"
                  class="chip chip--muted"
                >
                  +{{ selectedIds.length - visibleSelectedIds.length }}
                </span>
                <span v-if="!selectedIds.length" class="empty-note">none</span>
              </div>
            </div>

            <div class="state-block state-block--query">
              <div class="state-block__head">
                <span>query</span>
                <span class="count-pill">
                  {{ query ? (matchCount === null ? '…' : `${matchCount} matches`) : '—' }}
                </span>
              </div>
              <code class="query-value">{{ query || 'no active search' }}</code>
            </div>
          </article>

          <article class="card api-card">
            <header class="card-head card-head--tight">
              <div>
                <p class="card-kicker">Imperative API</p>
                <h2>Component ref</h2>
              </div>
              <span class="code-pill">tree.value</span>
            </header>

            <div class="api-grid">
              <button type="button" @click="openDeepPath">
                openPath('product-web-dashboard')
              </button>
              <button type="button" @click="selectAll">selectAll()</button>
              <button type="button" @click="clearSelection">clearSelection()</button>
              <button type="button" @click="readState">getState()</button>
              <button type="button" @click="clearPersisted">clearPersistedState()</button>
              <button type="button" @click="reloadLazy">resetLazyState()</button>
            </div>

            <pre v-if="snapshot" class="snapshot"><code>{{ snapshot }}</code></pre>

            <p class="api-note">
              Persist key:
              <code>nested-vue-accordion:consumer-playground-v2</code>. Only
              open and selected ids are stored, never item payloads.
            </p>
          </article>

          <article class="card event-card">
            <header class="card-head card-head--tight">
              <div>
                <p class="card-kicker">Event stream</p>
                <h2>Live output</h2>
              </div>
              <button class="text-button" type="button" @click="clearEvents">
                Clear
              </button>
            </header>

            <ol class="event-list" aria-live="polite">
              <li v-if="!events.length" class="event-empty">
                Interact with the tree to see events here.
              </li>
              <li
                v-for="event in events"
                :key="event.id"
                class="event-row"
                :class="`event-row--${event.tone}`"
              >
                <div class="event-row__top">
                  <span class="event-name">{{ event.name }}</span>
                  <time>{{ event.time }}</time>
                </div>
                <p class="event-detail">{{ event.detail }}</p>
              </li>
            </ol>
          </article>
        </aside>
      </section>

      <footer class="page-footer">
        <p>
          This playground is a <strong>consumer</strong> of the built package,
          not part of it. <code>package.json#files</code> keeps
          <code>playground/</code> out of the published npm tarball.
        </p>
        <span class="footer-meta">{{ pkg.name }}@{{ pkg.version }} · MIT</span>
      </footer>
    </main>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { version as vueVersion } from 'vue'
import MultilevelAccordion, {
  MultilevelAccordionPlugin,
  install,
} from 'nested-vue-accordion'
import pkg from 'nested-vue-accordion/package.json'
import {
  adapterExample,
  cloneTree,
  createAdapterItems,
  createInitialItems,
  createMappedItems,
  createRowActions,
  createSlotItems,
  loadChildren,
} from './data.js'

/* --------------------------------------------------------------------------
 * Core component state
 * ------------------------------------------------------------------------ */
const tree = ref(null)
const items = ref(createInitialItems())
const openIds = ref(['product', 'product-web', 'product-design'])
const selectedIds = ref(['product-web-dashboard'])
const query = ref('')
const matchCount = ref(null)

const allowMultipleOpen = ref(true)
const searchable = ref(true)
const selectable = ref(true)
const dragEnabled = ref(true)
const variant = ref('default')
const size = ref('md')
const indicator = ref('chevron')
const layout = ref('row')

const canUndo = ref(false)
const canRedo = ref(false)
const historyCounts = ref({ undo: 0, redo: 0 })
const snapshot = ref('')

/* --------------------------------------------------------------------------
 * Playground-only state
 * ------------------------------------------------------------------------ */
const events = ref([])
const copied = ref(false)
const stylesheetLoaded = ref(false)
let eventSeq = 0
let addSeq = 0
let copySeq = 0
let copyTimer = null

const labMode = ref('slots')
const labVariant = ref('default')
const slotItems = ref(createSlotItems())
const mappedItems = ref(createMappedItems())
const adapterItems = ref(createAdapterItems())

const labTabs = [
  { value: 'slots', label: 'Custom slots' },
  { value: 'fields', label: 'fields mapping' },
  { value: 'adapter', label: 'adapter functions' },
]

/* --------------------------------------------------------------------------
 * Derived UI state
 * ------------------------------------------------------------------------ */
const stats = computed(() => {
  let count = 0
  let depth = 0

  const walk = (nodes, level) => {
    for (const node of nodes || []) {
      count += 1
      depth = Math.max(depth, level)
      if (Array.isArray(node.children) && node.children.length) {
        walk(node.children, level + 1)
      }
    }
  }

  walk(items.value, 1)
  return { count, depth, matches: matchCount.value }
})

const visibleOpenIds = computed(() => openIds.value.slice(0, 6))
const visibleSelectedIds = computed(() => selectedIds.value.slice(0, 6))

const packageChecks = computed(() => {
  const minor = Number(vueVersion.split('.')[1])

  return [
    {
      label: 'Default component export',
      ok: Boolean(MultilevelAccordion),
      detail: 'import MultilevelAccordion from "nested-vue-accordion"',
    },
    {
      label: 'Named plugin export',
      ok: typeof install === 'function',
      detail: 'import { install } from "nested-vue-accordion"',
    },
    {
      label: 'Plugin object',
      ok: Boolean(
        MultilevelAccordionPlugin &&
          typeof MultilevelAccordionPlugin.install === 'function'
      ),
      detail: 'MultilevelAccordionPlugin',
    },
    {
      label: 'Package metadata',
      ok: Boolean(pkg && pkg.version),
      detail: `${pkg.name}@${pkg.version}`,
    },
    {
      label: 'Vue peer runtime',
      ok: minor >= 5,
      detail: `vue@${vueVersion} · peer ^3.5.0`,
    },
    {
      label: 'Published stylesheet',
      ok: stylesheetLoaded.value,
      detail: 'nested-vue-accordion/style.css',
    },
  ]
})

const labCode = computed(() => {
  if (labMode.value === 'fields') {
    return `const items = [
  { key: 'docs', label: 'Documentation', nodes: [...] },
]

<MultilevelAccordion
  :items="items"
  :fields="{
    id: 'key',
    title: 'label',
    description: 'summary',
    children: 'nodes',
  }"
/>`
  }

  if (labMode.value === 'adapter') {
    return `const adapter = {
  getId: (item) => item.sys.id,
  getTitle: (item) => item.name,
  getDescription: (item) => item.info.summary,
  getBadge: (item) => item.nodes?.length + ' children',
}

<MultilevelAccordion
  :items="entries"
  :fields="{ children: 'nodes' }"
  :adapter="adapter"
/>`
  }

  return `<MultilevelAccordion :items="items">
  <template #header="{ item, isOpen, level }">
    <span class="my-row">
      {{ item.title }} · level {{ level + 1 }}
    </span>
  </template>

  <template #indicator="{ open }">
    <span class="my-chevron">{{ open ? '−' : '+' }}</span>
  </template>
</MultilevelAccordion>`
})

/* --------------------------------------------------------------------------
 * Event log
 * ------------------------------------------------------------------------ */
function logEvent(name, detail = '', tone = 'neutral') {
  eventSeq += 1
  events.value.unshift({
    id: eventSeq,
    name,
    detail,
    tone,
    time: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  })
  if (events.value.length > 40) events.value.length = 40
}

function titleOf(item) {
  return (item && (item.title || item.id)) || 'item'
}

function clearEvents() {
  events.value = []
}

/* --------------------------------------------------------------------------
 * Component event handlers
 * ------------------------------------------------------------------------ */
function onToggle({ item, isOpen, level }) {
  logEvent(
    'toggle',
    `${titleOf(item)} · ${isOpen ? 'opened' : 'closed'} · level ${level + 1}`
  )
}

function onSelect({ item, selected, ids }) {
  logEvent(
    'select',
    `${titleOf(item)} · ${selected ? 'selected' : 'deselected'} · ${ids.length} total`,
    'success'
  )
}

function onReorder({ item, targetId, position, mode }) {
  logEvent(
    'reorder',
    `${titleOf(item)} → ${position} "${targetId}" · ${mode}`,
    'accent'
  )
}

function onDragStart({ item, mode }) {
  logEvent('drag-start', `${titleOf(item)} · ${mode}`)
}

function onDragEnd({ item, targetId, position, moved, mode }) {
  logEvent(
    'drag-end',
    moved
      ? `${titleOf(item)} → ${position} "${targetId}" · ${mode}`
      : `${titleOf(item)} cancelled · ${mode}`
  )
}

function onSearch({ query: nextQuery, matches }) {
  matchCount.value = nextQuery ? matches : null
  if (nextQuery) {
    logEvent(
      'search',
      `"${nextQuery}" · ${matches} ${matches === 1 ? 'match' : 'matches'}`,
      'accent'
    )
  }
}

function onLoad({ item, children }) {
  logEvent(
    'load',
    `${titleOf(item)} · ${children.length} children loaded`,
    'success'
  )
}

function onLoadError({ item, error }) {
  logEvent(
    'load-error',
    `${titleOf(item)} · ${error && error.message ? error.message : 'failed'}`,
    'danger'
  )
}

function onHistory({ canUndo: nextUndo, canRedo: nextRedo, undoCount, redoCount }) {
  canUndo.value = nextUndo
  canRedo.value = nextRedo
  historyCounts.value = { undo: undoCount, redo: redoCount }
}

function onAction({ action, item }) {
  if (!action) return
  logEvent('action', `${action.id || action.label || 'action'} · ${titleOf(item)}`)

  if (action.id === 'delete') {
    const removed = tree.value && tree.value.removeItem(item.id)
    if (removed) logEvent('api', `removeItem('${item.id}')`, 'warning')
    return
  }

  if (action.id === 'duplicate') {
    duplicateItem(item)
  }
}

/* --------------------------------------------------------------------------
 * Playground actions
 * ------------------------------------------------------------------------ */
function onSearchableChange() {
  if (!searchable.value) {
    query.value = ''
    matchCount.value = null
  }
}

function expandAll() {
  if (tree.value) tree.value.expandAll()
  logEvent('api', 'expandAll()')
}

function collapseAll() {
  if (tree.value) tree.value.collapseAll()
  logEvent('api', 'collapseAll()')
}

function undo() {
  if (!tree.value) return
  const changed = tree.value.undo()
  logEvent('api', `undo() → ${changed}`, changed ? 'accent' : 'neutral')
}

function redo() {
  if (!tree.value) return
  const changed = tree.value.redo()
  logEvent('api', `redo() → ${changed}`, changed ? 'accent' : 'neutral')
}

function addRootItem() {
  if (!tree.value) return
  addSeq += 1
  const id = `playground-root-${addSeq}`

  const added = tree.value.addItem({
    id,
    title: `New root item ${addSeq}`,
    description: 'Added from the imperative API',
    icon: '✨',
    badge: 'New',
    status: 'success',
    actions: createRowActions(),
  })

  if (added) logEvent('api', `addItem({ id: '${id}' })`, 'success')
}

function addChildItem() {
  if (!tree.value) return
  addSeq += 1
  const id = `playground-child-${addSeq}`

  const added = tree.value.addItem(
    {
      id,
      title: `New product item ${addSeq}`,
      description: 'Added under "product"',
      icon: '🧩',
      badge: 'New',
      status: 'info',
      actions: createRowActions(),
    },
    'product'
  )

  if (added) {
    logEvent('api', `addItem({ id: '${id}' }, 'product')`, 'success')
    tree.value.openPath(id)
  }
}

function findParent(nodes, id, parent = null) {
  for (const node of nodes || []) {
    if (String(node.id) === String(id)) return { found: true, parent }
    const result = findParent(node.children || [], id, node)
    if (result.found) return result
  }
  return { found: false, parent: null }
}

function withFreshIds(source) {
  const clone = cloneTree(source)
  copySeq += 1
  const stamp = `${source.id || 'item'}-copy-${Date.now().toString(36)}-${copySeq}`

  const walk = (node, path) => {
    node.id = path
    if (Array.isArray(node.children)) {
      node.children.forEach((child, index) => walk(child, `${path}-${index}`))
    }
  }

  walk(clone, stamp)
  return clone
}

function duplicateItem(item) {
  if (!tree.value) return

  const located = findParent(items.value, item.id)
  const clone = withFreshIds(item)
  clone.title = `${titleOf(item)} (copy)`
  clone.badge = 'Copy'
  const added = tree.value.addItem(clone, located.found && located.parent ? located.parent.id : null)

  if (added) {
    logEvent('api', `duplicated "${titleOf(item)}" → ${clone.id}`, 'success')
    tree.value.openPath(clone.id)
  }
}

function resetDemo() {
  if (!tree.value) return
  tree.value.replaceItems(createInitialItems())
  tree.value.setOpenIds(['product', 'product-web', 'product-design'])
  tree.value.setSelectedIds([])
  tree.value.clearQuery()
  tree.value.clearHistory()
  matchCount.value = null
  snapshot.value = ''
  logEvent('api', 'reset demo', 'warning')
}

function copyInstall() {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
    logEvent('error', 'Clipboard API is unavailable', 'danger')
    return
  }

  navigator.clipboard
    .writeText('npm install nested-vue-accordion')
    .then(() => {
      copied.value = true
      clearTimeout(copyTimer)
      copyTimer = setTimeout(() => {
        copied.value = false
      }, 1600)
    })
    .catch(() => logEvent('error', 'Could not copy the install command', 'danger'))
}

/* --------------------------------------------------------------------------
 * Imperative API panel
 * ------------------------------------------------------------------------ */
function openDeepPath() {
  if (!tree.value) return
  const opened = tree.value.openPath('product-web-dashboard')
  logEvent(
    'api',
    `openPath('product-web-dashboard') → ${opened}`,
    opened ? 'accent' : 'neutral'
  )
  if (opened) {
    nextTick(() => {
      if (tree.value) tree.value.scrollToItem('product-web-dashboard')
    })
  }
}

function selectAll() {
  if (!tree.value) return
  tree.value.selectAll()
  const count = tree.value.getSelectedIds().length
  logEvent('api', `selectAll() → ${count} ids`, 'success')
}

function clearSelection() {
  if (!tree.value) return
  tree.value.clearSelection()
  logEvent('api', 'clearSelection()')
}

function readState() {
  if (!tree.value) return
  const state = tree.value.getState()
  snapshot.value = JSON.stringify(state, null, 2)
  logEvent('api', 'getState() snapshot captured', 'accent')
}

function clearPersisted() {
  if (!tree.value) return
  tree.value.clearPersistedState()
  logEvent('persistence', 'clearPersistedState()', 'warning')
}

function reloadLazy() {
  if (!tree.value) return
  tree.value.close('lazy-resources')
  tree.value.resetLazyState()
  tree.value.open('lazy-resources')
  logEvent('api', 'resetLazyState() + re-open lazy branch', 'accent')
}

/* --------------------------------------------------------------------------
 * Stylesheet verification + initial log
 * ------------------------------------------------------------------------ */
onMounted(() => {
  stylesheetLoaded.value = Array.from(document.styleSheets).some((sheet) => {
    try {
      return Array.from(sheet.cssRules || []).some((rule) =>
        String(rule.selectorText || '').includes('.mva-accordion')
      )
    } catch {
      return false
    }
  })
})

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
})

logEvent(
  'ready',
  `${pkg.name}@${pkg.version} loaded from the package entry point`,
  'success'
)
</script>
