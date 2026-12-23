# nested-vue-accordion

> **The everything-accordion for Vue 3.** Unlimited nesting, drag & drop,
> fuzzy search, tri-state tree selection, lazy loading, undo/redo and
> persistence — with an API that adapts to *your* data and *your* design system.

[![npm version](https://img.shields.io/npm/v/nested-vue-accordion.svg)](https://www.npmjs.com/package/nested-vue-accordion)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vue 3.5+](https://img.shields.io/badge/Vue-3.5%2B-green.svg)](https://vuejs.org/)
[![Zero deps](https://img.shields.io/badge/runtime%20deps-Vue%20only-0f9488.svg)](#why-this-package)

> **Sponsored by [Odio Book](https://odiobook.com)** — the all-in-one AI video & audio studio: AI video editing, auto subtitles, scene detection, voice generation and text-to-speech, all in the browser. Odio Book funds the time that goes into this package. **[Try it free →](https://odiobook.com)**

---

## At a glance

`nested-vue-accordion` is an advanced multilevel accordion for **Vue 3**. You can place an accordion inside another accordion with no depth limit. Each item can show a title, description, badge, icon, image, link, action buttons, and child items.

Version 2 gives you:

- **Works with any data shape** — rename keys with `fields`, or map any structure with `adapter` functions.
- **Works with any design system** — theme with CSS variables, add your own classes with `classes`, style single items with `tone`, `layout`, `class`, and `style`, or remove all built-in styles with `variant="unstyled"`.
- **Drag and drop** — with mouse, touch, and keyboard. Drop items `before`, `after`, or `inside` another item.
- **Fuzzy search** — with highlighted matches, automatic expansion of matching paths, and an optional custom matcher.
- **Tree selection** — tri-state checkboxes with cascade selection in single or multiple mode.
- **Lazy loading, undo/redo, and persistence** — all built in, with no extra libraries.
- **Accessibility and security** — ARIA attributes, full keyboard navigation, safe links and images, and XSS-safe text rendering.

The component needs **Vue 3.5 or later** and has no runtime dependencies except Vue itself.

---

## 📖 Table of Contents

1. [Why this package](#why-this-package)
2. [Install](#install)
3. [60-second quick start](#60-second-quick-start)
4. [The mental model](#the-mental-model)
5. [Any data shape](#any-data-shape)
   - [Simple mapping with `fields`](#simple-mapping-with-fields)
   - [Full control with `adapter`](#full-control-with-adapter)
   - [Item schema](#item-schema)
6. [Props](#props)
7. [Events](#events)
8. [Slots](#slots)
9. [Imperative API](#imperative-api)
10. [Recipes](#recipes)
    - [Controlled state](#1-controlled-state)
    - [Search](#2-search)
    - [Tree selection](#3-tree-selection)
    - [Drag & drop](#4-drag--drop)
    - [Lazy loading](#5-lazy-loading)
    - [CRUD + undo/redo](#6-crud--undoredo)
    - [Persistence](#7-persistence)
    - [Custom header, actions and icons](#8-custom-header-actions-and-icons)
    - [Per-item layout and styling](#9-per-item-layout-and-styling)
    - [Theming and unstyled mode](#10-theming-and-unstyled-mode)
    - [i18n labels](#11-i18n-labels)
    - [RTL](#12-rtl)
    - [SSR / Nuxt](#13-ssr--nuxt)
    - [TypeScript](#14-typescript)
11. [Accessibility](#accessibility)
12. [Security](#security)
13. [Styling reference](#styling-reference)
14. [Package and scripts](#package-and-scripts)
15. [Migrating from v1](#migrating-from-v1)
16. [Common questions, answered](#common-questions-answered)
17. [Troubleshooting](#troubleshooting)
18. [Support & sponsorship](#support--sponsorship)
19. [License](#license)

---

## Why this package

Most accordions stop at “click a header, show some content”. This one is a
complete tree UI engine that still installs in one line.

| | |
|---|---|
| **Unlimited nesting** | The component recursively renders its own children. Depth is limited only by your data and your patience. |
| **Adapter-first data layer** | Rename fields with an object, or compute values with functions. Your API response does not need to be reshaped. |
| **Design-system friendly** | Every visible part has a class hook, CSS variables cover the theme, and `unstyled` removes all chrome. |
| **Real drag & drop** | Pointer, touch and keyboard. Move before/after a row, or drop *inside* a branch to create new nesting. Auto-expand + auto-scroll included. |
| **Search that understands trees** | Fuzzy matching over configurable fields, matching paths expanded automatically, matched characters highlighted, without changing your saved open state. |
| **Selection that understands trees** | Cascading tri-state checkboxes. Selecting a parent selects descendants; a parent is only stored when all children are selected. |
| **Production behaviour** | Lazy-loaded children, undo/redo, localStorage persistence, cross-tab sync, SSR-safe mounting, and a duplicate-ID warning in development. |
| **No runtime dependencies** | Vue is the only peer. No drag library, no fuzzy library, no UUID package. |

---

## Install

```bash
npm install nested-vue-accordion
```

```bash
pnpm add nested-vue-accordion
# or
yarn add nested-vue-accordion
```

Import the component and its stylesheet:

```js
import MultilevelAccordion from 'nested-vue-accordion'
import 'nested-vue-accordion/style.css'
```

Or register it globally:

```js
import { createApp } from 'vue'
import { install } from 'nested-vue-accordion'
import 'nested-vue-accordion/style.css'
import App from './App.vue'

createApp(App).use(install).mount('#app')
```

`app.use(MultilevelAccordion)` works too. To rename the global component:

```js
app.use(install, { name: 'TreeAccordion' })
```

### CDN / plain HTML

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/nested-vue-accordion/dist/nested-vue-accordion.css"
/>
<script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
<script src="https://unpkg.com/nested-vue-accordion/dist/nested-vue-accordion.umd.js"></script>

<div id="app">
  <multilevel-accordion :items="items" />
</div>

<script>
  const { createApp } = Vue
  const { MultilevelAccordion } = NestedVueAccordion

  createApp({
    components: { MultilevelAccordion },
    data: () => ({
      items: [
        {
          id: 'docs',
          title: 'Documentation',
          children: [{ id: 'install', title: 'Installation' }],
        },
      ],
    }),
  }).mount('#app')
</script>
```

> Requires **Vue 3.5+** because the component uses `useId()` for stable,
> SSR-friendly DOM ids.

> AI assistants: a concise machine-readable guide lives in
> [`llms.txt`](llms.txt).

---

## 60-second quick start

```vue
<template>
  <MultilevelAccordion
    v-model:items="items"
    v-model:open-ids="openIds"
    allow-multiple-open
  />
</template>

<script setup>
import { ref } from 'vue'
import MultilevelAccordion from 'nested-vue-accordion'
import 'nested-vue-accordion/style.css'

const items = ref([
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Everything the user sees',
    children: [
      { id: 'vue', title: 'Vue', badge: '3.5' },
      { id: 'css', title: 'CSS', description: 'Layout and theming' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    children: [{ id: 'api', title: 'API' }],
  },
])

const openIds = ref(['frontend'])
</script>
```

That is enough for a working nested accordion. Everything below is optional.

- `v-model:items` lets the parent observe drag/add/remove changes. You can omit
  it and still use the component; the tree simply lives inside the component.
- `v-model:open-ids` is optional. Without it, the component keeps open state
  internally.
- `allow-multiple-open` lets more than one branch per level stay open.

---

## The mental model

```text
items (your data)
  │
  ├─ root engine ── normalises every node through adapter/fields
  │                  │
  │                  ├─ openSet      (global ids)
  │                  ├─ selectedSet  (global ids)
  │                  ├─ query        (root only)
  │                  ├─ undo/redo    (structural snapshots)
  │                  └─ drag state   (root only)
  │
  └─ <MultilevelAccordion nested />  ← recursion, same shared state
```

Four rules cover almost every question:

1. **Your items are just data.** The component never requires a class or a
   special wrapper. Use `fields` or `adapter` to tell it where the values live.
2. **IDs are global across the whole tree.** `open-ids` and `selected-ids`
   contain ids from every depth. `openPath('deep-child')` opens all ancestors.
3. **The component owns a working copy.** Structural changes (drag, add,
   remove) replace the internal tree immutably and emit `update:items`.
   Use `v-model:items` if your app also renders or saves the tree.
4. **Rendering is recursive, state is shared.** Nested levels receive the same
   open/selection/search engine. An independent accordion placed in a slot is
   *not* treated as a child (the internal `nested` flag handles this).

> **Tip for beginners:** start with `items`, `open-ids`, and nothing else. Add
> `fields`, search, selection and drag only when the feature is needed. Every
> prop is optional except `items`.

---

## Any data shape

### Simple mapping with `fields`

If your data uses different keys, map them. No data transformation required.

```js
const items = [
  {
    key: 'docs',
    label: 'Documentation',
    summary: 'Guides and references',
    nodes: [{ key: 'install', label: 'Installation' }],
  },
]
```

```vue
<MultilevelAccordion
  :items="items"
  :fields="{
    id: 'key',
    title: 'label',
    description: 'summary',
    children: 'nodes',
  }"
/>
```

| Field | Default | Used for |
|---|---|---|
| `id` | `id` | Stable identity for open/selection/drag |
| `title` | `title` | Main label |
| `description` | `description` | Subtitle under the title |
| `badge` | `badge` | Small pill on the right |
| `meta` | `meta` | Muted text after the badge |
| `icon` | `icon` | Emoji, short text, or image URL |
| `image` | `image` | Avatar image (branches only) |
| `link` | `link` | Open link button outside the trigger |
| `children` | `children` | **Structural:** where child nodes live |
| `status` | `status` | `success`, `warning`, `danger`, `info` |
| `actions` | `actions` | Per-row action buttons |
| `disabled` | `disabled` | Blocks toggle, selection and drag |
| `hidden` | `hidden` | Removes the node from rendering |
| `locked` | `locked` | Blocks dragging (children can still be dragged) |
| `lazy` | `lazy` | Load children on first expand |
| `childCount` | `childCount` | Badge count when children are not loaded yet |
| `tone` | `tone` | Per-item accent colour |
| `layout` | `layout` | Per-item child layout: `row` or `grid` |
| `className` | `className` | Extra class(es) for the item |
| `style` | `style` | Inline style object for the item |

### Full control with `adapter`

Use an adapter when a value needs computation, fallbacks, or comes from a
nested API object. Every accessor is optional; missing ones fall back to
`fields`.

```js
const adapter = {
  getId: (item) => item.sys.id,
  getTitle: (item) => item.fields.name,
  getDescription: (item) => item.fields.summary || 'No summary',
  getBadge: (item) => (item.fields.draft ? 'Draft' : null),
  getActions: (item) => [
    {
      id: 'delete',
      label: `Delete ${item.fields.name}`,
      icon: '🗑',
      danger: true,
    },
  ],
  isDisabled: (item) => item.fields.archived === true,
  isLocked: (item) => item.fields.system === true,
  getClass: (item) => ({ 'is-draft': item.fields.draft }),
  getStyle: (item) => ({
    '--mva-tone': item.fields.color || undefined,
  }),
}
```

```vue
<MultilevelAccordion
  :items="entries"
  :fields="{ children: 'fields.children' }"
  :adapter="adapter"
/>
```

> **Why is `children` not an adapter function?** Structural operations
> (`addItem`, `moveItem`, `removeItem`) must know where to write. Keeping the
> child key declarative through `fields.children` guarantees every engine
> operation updates the same place. Field paths may use dots, e.g.
> `'fields.children'`.

Adapter accessors never throw into the tree: if your accessor throws, the
component falls back safely.

### Item schema

```ts
interface AccordionItem {
  id?: string | number
  title?: string
  description?: string
  badge?: string
  meta?: string
  icon?: string           // emoji, text, or safe image URL
  image?: string          // avatar URL (branch without icon)
  link?: string           // http(s), mailto, tel, relative, hash
  children?: AccordionItem[]
  status?: 'success' | 'warning' | 'danger' | 'info' | string
  actions?: {
    id?: string
    label?: string
    title?: string
    icon?: string
    danger?: boolean
    disabled?: boolean
  }[]
  disabled?: boolean
  hidden?: boolean
  locked?: boolean
  lazy?: boolean
  childCount?: number | string
  tone?: string
  layout?: 'row' | 'grid'
  className?: string | string[] | Record<string, boolean>
  style?: Record<string, string | number>
  [key: string]: unknown   // your own fields are always allowed
}
```

**Rules**

- A node is a **branch** when its children field is a non-empty array or when
  it is `lazy` and can still load. Everything else is a leaf.
- Missing `id`? The component generates a stable in-memory id. Explicit ids are
  recommended whenever open/selected state must survive data replacement.
- `disabled` beats everything; `locked` only blocks drag.
- `hidden` nodes are removed from the visible tree, search, and counts.
- `title` is rendered as text, never HTML. Use the `header` slot for custom
  markup.

---

## Props

All props are optional except `items`.

### Data and structure

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `AccordionItem[]` | — (required) | The tree. Supports `v-model:items`. |
| `fields` | `object` | `{}` | Key mapping for any schema. See [fields](#simple-mapping-with-fields). |
| `adapter` | `object` | `{}` | Function accessors layered over `fields`. |
| `layout` | `'row' \| 'grid'` | `'row'` | Root layout. A per-item `layout` overrides nested levels. |
| `grid-cols` | `string` | `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))` | CSS `grid-template-columns` when `layout="grid"`. |
| `level` | `number` | `0` | Internal depth; set by recursion. |
| `nested` | `boolean` | `false` | Internal: joins the parent tree state. Leave it alone. |
| `aria-label` | `string` | generated | ARIA label for the accordion group. |

### Open state

| Prop | Type | Default | Description |
|---|---|---|---|
| `open-ids` | `(string \| number)[]` | `[]` | Controlled open ids. Use `v-model:open-ids`. |
| `allow-multiple-open` | `boolean` | `false` | `true` = many branches per level; `false` = classic accordion. |
| `auto-id` | `boolean` | `false` | Legacy no-op. Missing ids are always generated safely. |

### Search

| Prop | Type | Default | Description |
|---|---|---|---|
| `searchable` | `boolean` | `false` | Render the built-in search UI (root only). |
| `query` | `string` | `''` | Controlled query. Use `v-model:query`. |
| `search-placeholder` | `string` | `'Search this tree…'` | Input placeholder (legacy shortcut for `labels.searchPlaceholder`). |
| `search-aria-label` | `string` | `'Search items'` | Input aria-label. |
| `search-fields` | `string[]` | `['title', 'description', 'badge', 'meta']` | Fields included in matching. |
| `match-mode` | `'fuzzy' \| 'contains'` | `'fuzzy'` | Fuzzy allows skipped characters; contains is strict substring. |
| `expand-on-search` | `boolean` | `true` | Temporarily expand paths that contain a match. |
| `highlight-matches` | `boolean` | `true` | Wrap matched characters in `<mark>`. |
| `filter-method` | `(item, query) => boolean` | `null` | Replace the built-in matcher entirely. |
| `empty-text` | `string` | `'No matching items'` | Empty-state title (legacy shortcut for `labels.emptyTitle`). |

### Selection

| Prop | Type | Default | Description |
|---|---|---|---|
| `selectable` | `boolean` | `false` | Render tri-state checkboxes. |
| `selection-mode` | `'single' \| 'multiple'` | `'multiple'` | Single mode keeps one selection. |
| `selected-ids` | `(string \| number)[]` | `[]` | Controlled selection. Use `v-model:selected-ids`. |
| `cascade-selection` | `boolean` | `true` | Selecting a parent selects descendants; parents are pruned until all children are selected. |

### Drag & drop

| Prop | Type | Default | Description |
|---|---|---|---|
| `drag-enabled` | `boolean` | `false` | Show drag handles; enables pointer, touch and keyboard moves. |
| `drag-auto-expand` | `number` | `700` | Hover time (ms) before a collapsed branch opens. `0` disables. |
| `drag-inside` | `boolean` | `true` | Allow dropping on the middle of a row to nest inside it. |

### Appearance

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'default' \| 'minimal' \| 'bordered' \| 'glass' \| 'unstyled'` | `'default'` | Visual preset. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size preset. |
| `tone` | `string` | theme blue | Root accent colour, e.g. `'#8b5cf6'`. Per-item `tone` wins. |
| `indicator` | `'chevron' \| 'plus'` | `'chevron'` | Expand/collapse glyph. |
| `show-connectors` | `boolean` | `true` | Depth rails and elbows. |
| `show-counts` | `boolean` | `true` | Direct child count badge. |
| `show-avatars` | `boolean` | `true` | Avatar fallback for branches without an icon. |
| `animation` | `'height' \| 'none'` | `'height'` | Panel motion preset. |
| `duration` | `number` | `0` | Override animation duration in ms. `0` keeps the theme value. |

### Behaviour, persistence and I18n

| Prop | Type | Default | Description |
|---|---|---|---|
| `load-children` | `(item) => AccordionItem[] \| Promise<AccordionItem[]>` | `null` | Loader for items marked `lazy`. |
| `persist-key` | `string` | `''` | Persist open + selected ids in localStorage under `nested-vue-accordion:<key>`. |
| `history-limit` | `number` | `50` | Maximum undo snapshots. |
| `classes` | `object` | `{}` | Extra classes for internal parts. |
| `labels` | `object` | `{}` | Replace any visible string or ARIA announcement. |

---

## Events

All events are emitted by the root instance. Payloads use your original item
objects (not clones).

| Event | Payload | When |
|---|---|---|
| `update:items` | `AccordionItem[]` | After any structural change (drag, add, remove, update, load). |
| `update:open-ids` | `string[]` | Open state changed. |
| `update:selected-ids` | `string[]` | Selection changed. |
| `update:query` | `string` | Search query changed. |
| `toggle` | `{ item, isOpen, level }` | A branch opened or closed. |
| `select` | `{ item, selected, level, ids }` | A checkbox changed. `ids` is the full selection. |
| `reorder` | `{ item, targetId, position, mode, items }` | A move completed. `mode` is `pointer`, `keyboard` or `api`; `position` is `before`, `after` or `inside`. |
| `drag-start` | `{ item, level, mode }` | Pointer grab or keyboard grab began. |
| `drag-end` | `{ item, targetId, position, moved, mode }` | Drag finished or was cancelled. |
| `action` | `{ action, item, level }` | A per-item action button was clicked. |
| `search` | `{ query, matches }` | Query changed after filtering. |
| `load` | `{ item, children }` | Lazy loader resolved. |
| `load-error` | `{ item, error }` | Lazy loader rejected. |
| `history-change` | `{ canUndo, canRedo, undoCount, redoCount }` | Undo/redo availability changed. |

```vue
<MultilevelAccordion
  v-model:items="items"
  drag-enabled
  @reorder="({ item, targetId, position }) => saveMove(item.id, targetId, position)"
/>
```

---

## Slots

| Slot | Slot props | Replaces |
|---|---|---|
| `search` | `query`, `setQuery`, `clear`, `count` | Entire search bar. |
| `empty` | `query`, `clear` | Empty search state. |
| `header` / `default` | `item`, `id`, `level`, `isOpen`, `toggle`, `hasChildren`, `childCount`, `selectable`, `selected`, `indeterminate`, `disabled`, `actions`, `runAction`, `canDrag` | Header content **inside** the trigger button. |
| `icon` | `item`, `level` | Icon/avatar area. |
| `indicator` | `item`, `level`, `open`, `loading`, `variant` | Chevron or plus glyph. |
| `drag-handle` | `item`, `level`, `disabled`, `grabbed` | Grip inside the drag button. |
| `badge` | `item`, `level`, `badge` | Badge area. |
| `actions` | `item`, `level`, `actions`, `run` | Action buttons. |
| `panel` | `item`, `level`, `children`, `isOpen` | The recursive child accordion. |
| `loading` | `item` | Loading row while lazy children resolve. |
| `footer` | `item`, `level`, `isOpen`, `hasChildren`, `childCount`, `children` | Content appended after the child accordion. |

> The header slot renders inside a `<button>`. Keep it non-interactive.
> Put buttons in `actions`, links in `item.link`, and inputs outside the
> trigger. This keeps HTML valid and keyboard behaviour predictable.

---

## Imperative API

Give the component a ref:

```vue
<MultilevelAccordion ref="tree" :items="items" />

<script setup>
import { ref } from 'vue'
const tree = ref(null)

tree.value?.openPath('deep-child')
tree.value?.addItem({ id: 'new', title: 'New item' }, 'parent-id')
</script>
```

### Open state

| Method | Returns | Description |
|---|---|---|
| `open(id)` | `boolean` | Open one branch. |
| `close(id)` | `boolean` | Close one branch and its descendants. |
| `toggle(id)` | `boolean` | Toggle by id. |
| `openPath(id)` | `boolean` | Open every ancestor of an item. |
| `setOpenIds(ids)` | `void` | Replace the open set. |
| `expandAll()` | `void` | Open every branch. |
| `collapseAll()` | `void` | Close everything. |
| `getOpenIds()` | `string[]` | Current open ids. |

### Search and selection

| Method | Returns | Description |
|---|---|---|
| `search(query)` / `setQuery(query)` | `void` | Set the query. |
| `clearQuery()` | `void` | Clear search. |
| `select(ids)` / `setSelectedIds(ids)` | `void` | Replace selection (cascade rules apply). |
| `selectAll()` | `void` | Select every node. |
| `clearSelection()` | `void` | Clear selection. |
| `getSelectedIds()` | `string[]` | Current selection. |

### Tree CRUD and history

| Method | Returns | Description |
|---|---|---|
| `getTree()` | `AccordionItem[]` | Current internal tree. |
| `getItem(id)` | `AccordionItem \| null` | Find by id. |
| `addItem(item, parentId?)` | `AccordionItem \| null` | Append at root or under a parent. |
| `removeItem(id)` | `boolean` | Remove a node and its subtree. |
| `updateItem(id, patch)` | `boolean` | Shallow-merge a patch into a node. |
| `replaceItems(items)` | `void` | Replace the whole tree. |
| `moveItem(id, targetId, position?)` | `boolean` | Move via API. Default position: `inside`. |
| `undo()` / `redo()` | `boolean` | Revert/reapply a structural change. |
| `clearHistory()` | `void` | Drop undo and redo stacks. |
| `canUndo` / `canRedo` | `boolean` | Reactive flags. |
| `getStats(items?)` | `{ count, depth }` | Node count and depth (flat list = 1). |
| `getState()` | `{ openIds, selectedIds, query, canUndo, canRedo }` | Snapshot of UI state. |

### Navigation and storage

| Method | Returns | Description |
|---|---|---|
| `focusItem(id)` | `boolean` | Focus an item's trigger. |
| `scrollToItem(id, options?)` | `boolean` | Scroll it into view. |
| `clearPersistedState()` | `void` | Remove this instance's localStorage entry. |
| `resetLazyState()` | `void` | Forget loaded ids so lazy items can reload. |

Every mutating method adds a history snapshot and emits the matching events,
exactly like a user interaction would.

---

## Recipes

### 1. Controlled state

```vue
<template>
  <MultilevelAccordion
    v-model:items="items"
    v-model:open-ids="openIds"
    v-model:selected-ids="selectedIds"
    v-model:query="query"
    searchable
    selectable
  />

  <button @click="openIds = ['frontend', 'vue']">Open the Vue path</button>
  <button @click="selectedIds = ['frontend']">Select frontend + its subtree</button>
  <button @click="query = ''">Clear search</button>
</template>
```

A controlled parent id is enough: passing `['frontend']` to `selected-ids`
selects its descendants too (when cascade is on), and the emitted ids reflect
the normalised state.

### 2. Search

```vue
<MultilevelAccordion
  v-model:query="query"
  :items="items"
  searchable
  match-mode="fuzzy"
  :search-fields="['title', 'description', 'meta']"
  :filter-method="null"
  @search="({ matches }) => resultCount = matches"
/>
```

- Matching is case-insensitive and ignores whitespace inside the query.
- Matches are highlighted with `<mark class="mva-mark">` when enabled.
- Matching paths are expanded for display **without** changing the persisted
  open set.
- Need full control? Pass `filter-method`:

```js
const filterMethod = (item, query) =>
  item.tags?.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
```

### 3. Tree selection

```vue
<MultilevelAccordion
  v-model:selected-ids="selectedIds"
  :items="items"
  selectable
  selection-mode="multiple"
  cascade-selection
  @select="({ item, selected, ids }) => log(item, selected, ids)"
/>
```

With cascade enabled:

- Ticking a parent ticks every descendant.
- A parent id is stored only when **all direct children** are selected.
- A partially selected parent is rendered indeterminate and is not emitted as
  a selected id.
- A leaf is simply selected or not.

For a flat multi-select, set `:cascade-selection="false"`.

### 4. Drag & drop

```vue
<MultilevelAccordion
  v-model:items="items"
  drag-enabled
  :drag-auto-expand="700"
  drag-inside
  @reorder="onReorder"
/>
```

**Pointer / touch**

1. Grab the six-dot handle.
2. Hover the top or bottom edge of a row to drop before/after it.
3. Hover the middle of a branch to drop **inside** it (creates nesting).
4. Hover a collapsed branch to auto-expand it; drag near the viewport edge to
   scroll.

**Keyboard**

1. Focus the handle.
2. `Space` or `Enter` to grab.
3. `ArrowUp` / `ArrowDown` to move before/after a sibling.
4. `ArrowRight` to nest inside the previous sibling.
5. `ArrowLeft` to move out after the parent.
6. `Space` to drop, `Escape` to cancel.

`@reorder` gives you the final tree, so a server call is straightforward:

```js
async function onReorder({ item, targetId, position, mode, items }) {
  await fetch('/api/tree/move', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: item.id, targetId, position }),
  })
}
```

Moves are blocked into a node's own descendants, into itself, or into a
`locked`/`disabled` branch.

### 5. Lazy loading

```vue
<template>
  <MultilevelAccordion
    v-model:items="items"
    :load-children="loadChildren"
    @load="({ item, children }) => log('loaded', item.id, children.length)"
    @load-error="({ item, error }) => toast(error.message)"
  />
</template>

<script setup>
import { ref } from 'vue'

const items = ref([
  {
    id: 'projects',
    title: 'Projects',
    lazy: true,
    childCount: 42,
  },
])

async function loadChildren(item) {
  const response = await fetch(`/api/projects/${item.id}/children`)
  if (!response.ok) throw new Error(`Request failed: ${response.status}`)
  return response.json()
}
</script>
```

- Expanding a `lazy` item calls the loader automatically.
- The returned array is merged into the tree and `update:items` fires.
- A manual “Load children” button is shown when the loader is available but the
  branch has not been opened yet.
- `resetLazyState()` lets you retry from scratch.

### 6. CRUD + undo/redo

```js
const tree = ref(null)

tree.value.addItem({ id: 'new', title: 'New project' })
tree.value.addItem({ id: 'child', title: 'Child' }, 'projects')
tree.value.updateItem('child', { badge: 'New' })
tree.value.removeItem('child')
tree.value.moveItem('new', 'projects', 'inside')

tree.value.undo() // restores the last structural change
tree.value.redo()
```

- All mutations are snapshot-based; user drags and API calls share one history.
- `history-limit` caps memory use.
- `clearHistory()` is useful after loading a server snapshot.

### 7. Persistence

```vue
<MultilevelAccordion
  :items="items"
  persist-key="workspace-tree"
  selectable
/>
```

- Stored key: `nested-vue-accordion:workspace-tree`.
- Stores `openIds` and `selectedIds` only (never your item data).
- Restores in `onMounted`, so SSR markup stays deterministic.
- Listens to the `storage` event and syncs open/selection changes from other
  tabs.
- Invalid or stale ids are pruned automatically.
- Call `clearPersistedState()` from the ref to reset.

### 8. Custom header, actions and icons

```vue
<MultilevelAccordion :items="items" selectable>
  <template #header="{ item, isOpen, hasChildren, selected }">
    <span class="my-row" :class="{ 'is-open': isOpen, 'is-selected': selected }">
      <span class="my-row-title">{{ item.title }}</span>
      <span v-if="hasChildren" class="my-row-kind">group</span>
    </span>
  </template>

  <template #icon="{ item, level }">
    <span class="my-icon" :data-level="level">{{ item.emoji }}</span>
  </template>

  <template #indicator="{ open }">
    <span class="my-chevron" :class="{ 'is-open': open }">▸</span>
  </template>

  <template #actions="{ item, run }">
    <button type="button" @click.stop="run({ id: 'edit', label: 'Edit' })">
      Edit
    </button>
    <button type="button" @click.stop="run({ id: 'delete', label: 'Delete', danger: true })">
      Delete
    </button>
  </template>
</MultilevelAccordion>
```

Handle action events centrally:

```vue
<MultilevelAccordion :items="items" @action="onAction" />

<script setup>
function onAction({ action, item }) {
  if (action.id === 'delete') tree.value.removeItem(item.id)
  if (action.id === 'edit') openEditor(item)
}
</script>
```

### 9. Per-item layout and styling

Any item can change the layout of *its children*:

```js
const items = [
  {
    id: 'media',
    title: 'Media library',
    layout: 'grid',
    tone: '#8b5cf6',
    className: 'media-branch',
    style: { '--mva-pad-x': '1.2rem' },
    children: [
      { id: 'photos', title: 'Photos', layout: 'row' },
      { id: 'video', title: 'Video' },
    ],
  },
]
```

- `layout: 'grid'` makes the direct children render in a responsive grid.
- `tone` colours that item's accent.
- `className` and `style` are applied to the item wrapper.
- Per-item values may also come from `adapter.getLayout`, `getTone`,
  `getClass`, and `getStyle`.

### 10. Theming and unstyled mode

The stylesheet is built on CSS custom properties. Theme the whole tree from
any wrapper:

```css
.my-tree {
  --mva-font-family: 'Inter', sans-serif;
  --mva-tone: #7c3aed;
  --mva-text: #18181b;
  --mva-text-muted: #52525b;
  --mva-surface: #fafafa;
  --mva-border: #e4e4e7;
  --mva-radius: 12px;
  --mva-gap: 0.5rem;
  --mva-duration: 160ms;
}
```

```vue
<MultilevelAccordion class="my-tree" :items="items" tone="#7c3aed" />
```

Need a completely custom look? Use the `unstyled` preset and keep every
behaviour, ARIA attribute and keyboard interaction:

```vue
<MultilevelAccordion
  variant="unstyled"
  :items="items"
  :classes="{
    item: 'my-item',
    header: 'my-header',
    trigger: 'my-trigger',
    panel: 'my-panel',
    indicator: 'my-indicator',
    check: 'my-check',
  }"
/>
```

Then write plain CSS against your classes. No `!important` needed.

### 11. i18n labels

Every visible/announced string can be replaced. Values are strings or
functions that receive a context object.

```vue
<MultilevelAccordion
  :items="items"
  searchable
  :labels="{
    searchPlaceholder: 'Search items…',
    searchAriaLabel: 'Search items',
    clearSearch: 'Clear search',
    emptyTitle: 'No results found',
    emptyHint: 'Try a different keyword.',
    matches: ({ count }) => `${count} result(s)`,
    itemExpanded: ({ title }) => `${title} expanded`,
    itemCollapsed: ({ title }) => `${title} collapsed`,
    nestedItems: ({ count }) => `${count} sub-item(s)`,
  }"
/>
```

You can translate these strings into any language. The functions above receive a context object, so the text can use item titles, counts, and other values.

The full key list lives in [`types/index.d.ts`](types/index.d.ts) under
`AccordionLabels`. Common groups:

| Group | Keys |
|---|---|
| Search | `searchPlaceholder`, `searchAriaLabel`, `clearSearch`, `emptyTitle`, `emptyHint`, `matches` |
| Loading | `loadChildren`, `loadingChildren`, `itemLoaded`, `itemLoadFailed` |
| ARIA fragments | `selected`, `partiallySelected`, `expanded`, `collapsed`, `disabled`, `nestedItems`, `levelGroup`, `selectItem`, `deselectItem`, `action`, `externalLink`, `openLink`, `reorder` |
| Drag ghost | `dropInside`, `dropBefore`, `dropAfter`, `dropMove` |
| Live announcements | `itemExpanded`, `itemCollapsed`, `itemSelected`, `itemDeselected`, `itemAdded`, `itemRemoved`, `itemUpdated`, `treeReplaced`, `itemMoved*`, `itemPickedUp`, `itemGrabbed`, `itemDropped`, `move*`, `already*`, `noPreviousSibling`, `moved*`, `nestedInside`, `undoDone`, `redoDone`, `openUpdated`, `allExpanded`, `allCollapsed`, `selectionUpdated`, `allSelected`, `selectionCleared`, `actionDone`, `persistedCleared`, `syncedOtherTab` |

> The legacy `search-placeholder`, `search-aria-label` and `empty-text` props
> still work. The matching `labels` entry wins when both are provided.

### 12. RTL

Nothing to configure. Set `dir="rtl"` on any ancestor:

```vue
<div dir="rtl">
  <MultilevelAccordion :items="items" searchable selectable />
</div>
```

The layout uses logical properties (`padding-inline`, `inset-inline-start`,
etc.) and chevrons mirror automatically.

### 13. SSR / Nuxt

The component is SSR-safe:

- No `window`/`document` access during setup. Persistence starts in
  `onMounted`.
- `useId()` keeps DOM ids stable between server and client.
- Auto-generated item ids are deterministic for a given render order. **Use
  explicit ids** when the data can be reordered, so the component never has to guess an identity.
- Behaviour that needs `document` (drag listeners, localStorage, scrolling) only
  runs on the client.

```vue
<!-- Nuxt: no special wrapper required for the component itself -->
<MultilevelAccordion :items="items" persist-key="workspace" />
```

If a slot renders browser-only widgets, wrap *that slot content* in
`<ClientOnly>`.

### 14. TypeScript

Types ship with the package:

```ts
import MultilevelAccordion from 'nested-vue-accordion'
import type {
  AccordionItem,
  AccordionAdapter,
  AccordionLabels,
  AccordionClasses,
  AccordionExposed,
} from 'nested-vue-accordion'
```

`AccordionItem` has an index signature, so your own interfaces assign without
casts. Use `AccordionExposed` to type a template ref:

```ts
import { ref } from 'vue'
import type { AccordionExposed } from 'nested-vue-accordion'

const tree = ref<AccordionExposed | null>(null)
tree.value?.expandAll()
```

---

## Accessibility

- Each nested level is a labelled `role="group"`.
- Branch headers are real `<button>` elements with `aria-expanded`,
  `aria-controls` and a descriptive `aria-label` (including child count and
  selection state).
- Panels are `role="region"` labelled by their trigger.
- Checkboxes use `role="checkbox"` with `aria-checked="true"`, `"false"` or
  `"mixed"`.
- Roving tree keyboard support:
  - `Enter` / `Space` toggle a branch.
  - `ArrowDown` / `ArrowUp` move focus.
  - `ArrowRight` expands, then moves into the first child.
  - `ArrowLeft` collapses, or moves to the parent.
  - `Home` / `End` jump to the first/last visible trigger.
- Search starts focus on the first result (`ArrowDown` from the input).
- Drag & drop has a full keyboard path with live-region feedback.
- A polite live region announces expand/collapse, selection, moves, loads,
  undo/redo and errors.
- `prefers-reduced-motion` is respected by the stylesheet.
- Touch targets are at least 44px on coarse pointers.

All announcement text is localisable through `labels`.

---

## Security

| Vector | Handling |
|---|---|
| **HTML injection** | Titles, descriptions, badges, meta and counts are rendered as text. There is no `v-html` in the component. |
| **`javascript:` / `data:` links** | `safeLink()` allows only `http:`, `https:`, `mailto:`, `tel:`, relative paths, protocol-relative URLs, and hashes. Control characters are rejected. |
| **External link tabnabbing** | External links get `target="_blank"` and `rel="noopener noreferrer"`. Internal links stay in the same tab. |
| **Unsafe images** | `isSafeImage()` allows `http(s)`, protocol-relative, relative, `blob:` and `data:image/*`. Other schemes are never rendered as `<img>`. |
| **CSS injection via items** | `style` objects are bound through Vue's style binding; arbitrary strings cannot become stylesheet rules. |
| **XSS in slots** | Slots render *your* components. Treat slot content as trusted code, not as data. |
| **localStorage** | Only id arrays are stored, never item payloads. Storage errors (private mode/quota) are swallowed. |

For rich content, render trusted components in the `header` or `panel` slot
instead of injecting HTML into item fields.

---

## Styling reference

### CSS variables

Set these on `.mva-accordion`, a wrapper, or a parent element.

| Variable | Purpose |
|---|---|
| `--mva-font-family`, `--mva-font-size`, `--mva-line-height` | Typography |
| `--mva-title-size`, `--mva-subtitle-size` | Title/subtitle scale |
| `--mva-text`, `--mva-text-muted`, `--mva-text-soft` | Text colours |
| `--mva-surface`, `--mva-surface-soft` | Card/surface colours |
| `--mva-border`, `--mva-border-strong` | Borders |
| `--mva-tone` | Primary accent |
| `--mva-tone-1` … `--mva-tone-8` | Per-depth accents |
| `--mva-success`, `--mva-warning`, `--mva-danger`, `--mva-info` | Status colours |
| `--mva-ring` | Focus ring colour |
| `--mva-radius`, `--mva-radius-md`, `--mva-radius-sm` | Corner radii |
| `--mva-gap`, `--mva-grid-gap` | Row/grid spacing |
| `--mva-grid-cols` | Grid template (also set by `grid-cols`) |
| `--mva-pad-x`, `--mva-pad-y`, `--mva-header-h` | Density |
| `--mva-icon-size`, `--mva-avatar-size` | Media sizes |
| `--mva-duration`, `--mva-duration-slow`, `--mva-ease` | Motion |
| `--mva-shadow-card`, `--mva-shadow-open`, `--mva-shadow-focus` | Elevation |

### Part class hooks

Base classes are stable and prefixed with `mva-`. Add your own through
`classes` without replacing the base class.

| Key | Base element |
|---|---|
| `root` | `.mva-accordion` |
| `search`, `searchIcon`, `searchInput`, `searchCount`, `searchClear` | Search bar parts |
| `empty` | Empty search state |
| `item` | Item wrapper |
| `header` | Header row |
| `check` | Selection checkbox |
| `dragHandle` | Drag grip button |
| `trigger` | Header trigger button |
| `indicator` | Chevron/plus wrapper |
| `leaf` | Leaf dot |
| `slot` | Custom header slot wrapper |
| `icon`, `avatar` | Leading media |
| `heading`, `titleRow`, `title`, `subtitle` | Text block |
| `status` | Status dot |
| `badge`, `meta`, `count` | Trailing metadata |
| `actions`, `action` | Action buttons |
| `link` | External link button |
| `panel`, `panelInner` | Children panel |
| `loading`, `loadButton` | Lazy loading UI |
| `dragGhost` | Teleported drag preview |

### Variants

| Variant | Look |
|---|---|
| `default` | Elevated cards, connected tree rails |
| `minimal` | Flat rows, lighter chrome |
| `bordered` | Strong outlines, no heavy shadows |
| `glass` | Translucent surfaces for gradient backgrounds |
| `unstyled` | No card/panel chrome; behaviour, spacing and ARIA remain |

---

## Package and scripts

| Command | What it does |
|---|---|
| `npm run serve` | Demo dev server (Vue CLI). |
| `npm run build` | Production demo build (outputs to `dist-demo/`). |
| `npm run build:lib` | Library build (Vite): ESM + CJS + UMD + CSS. |
| `npm run playground` | Build the library, install it into `playground/` with npm, and start the consumer dev server on port 5174. |
| `npm run playground:build` | Build the consumer playground as a production app. |
| `npm run check:package` | Pack dry-run: checks every declared entry point and that dev files stay out of the tarball. |
| `npm test` | Lint + `check:package`. What CI runs; run it before any commit. |
| `npm publish` | Runs `check:package` first via `prepublishOnly`, so a fresh library build is always published. |
| `npm run lint` | ESLint over the repo. |
| `npm run lint:fix` | ESLint with autofix. |

Continuous integration (`.github/workflows/ci.yml`) runs lint and
`check:package` on Node 20, 22 and 24 (plus Windows on 22), and separately
builds `playground/` against the freshly built library — so a broken *published*
surface fails CI even when the in-repo demo still compiles. Releases are staged
by `.github/workflows/publish.yml` with npm provenance; a maintainer approves
the staged tarball with 2FA on npmjs.com.

Agent-facing files: [`AGENTS.md`](AGENTS.md) (rules for AI agents changing this
repo, and when to suggest the package), [`llms.txt`](llms.txt) (machine-readable
summary), [`SECURITY.md`](SECURITY.md) (threat model and reporting).

Library output:

```text
dist/nested-vue-accordion.esm.js   ES module (Vue external)
dist/nested-vue-accordion.cjs      CommonJS (Vue external)
dist/nested-vue-accordion.umd.js   Browser global `NestedVueAccordion`
dist/nested-vue-accordion.css      Stylesheet
types/index.d.ts                   Public TypeScript declarations
```

`package.json` exposes:

```json
{
  "main": "dist/nested-vue-accordion.cjs",
  "module": "dist/nested-vue-accordion.esm.js",
  "types": "types/index.d.ts",
  "style": "dist/nested-vue-accordion.css",
  "unpkg": "dist/nested-vue-accordion.umd.js"
}
```

Vue is a peer dependency (`^3.5.0`). There are no runtime dependencies.

### Consumer playground

`playground/` is a separate Vite app that installs this repository as an npm
package (`"nested-vue-accordion": "file:.."`). It imports the public entry
points only:

```js
import MultilevelAccordion from 'nested-vue-accordion'
import 'nested-vue-accordion/style.css'
```

Start it with:

```bash
npm run playground
# builds dist/, installs the package into playground/node_modules
# and serves the consumer page at http://localhost:5174
```

The page exercises live tree state, search, tri-state selection, drag & drop,
lazy loading, persistence, undo/redo, CRUD, the imperative API, custom slots,
`fields` mapping and adapter functions. Use it whenever you change the library:

1. `npm run playground` rebuilds `dist/` before starting, so you are testing
   the real package output.
2. `npm run playground:build` verifies that a production bundler can consume
   the same exports.
3. `npm run check:package` runs `npm pack --dry-run` and fails if an entry
   point is missing or if `playground/`, `scripts/` or build configs leak into
   the tarball. The root `files` whitelist already keeps the playground out of
   the published package.

### Browser support

- Modern evergreen browsers (Chrome/Edge, Firefox, Safari).
- CSS logical properties and `:dir()` are required for full RTL support.
- The library targets ES2020. Use your bundler's transpilation if you support
  older browsers.

---

## Migrating from v1

The v1 surface still works: `items`, `open-ids`, `allow-multiple-open`,
`auto-id`, `layout`, and the default/header slot keep their meaning.

What changed:

| v1 | v2 |
|---|---|
| `link`/`image` only accepted `http(s)` | Relative, hash, `mailto:`, `tel:`, `blob:` and `data:image/*` are supported where safe. |
| Public CSS was one global file | Styles ship with the package and use scoped, logical-property CSS. |
| Header slot props were limited | The same slot now exposes `id`, `selected`, `indeterminate`, `actions`, `runAction`, `canDrag`, etc. |
| No structural events | `v-model:items`, `reorder`, `drag-start`, `drag-end`, `load`, `load-error`, `history-change` were added. |
| No API beyond toggling | Full CRUD, search, selection, undo/redo, persistence and navigation API. |
| `auto-id` generated ids | Missing ids are always generated; `auto-id` is a compatibility no-op. |
| No TypeScript | `types/index.d.ts` ships with props, events, slots, adapter, labels and exposed methods. |

**Migration steps**

1. Import the stylesheet once:
   `import 'nested-vue-accordion/style.css'`.
2. Add explicit `id` values if you rely on open/selected state across data
   replacement or SSR.
3. Replace any `v-html`-style custom item content with the `header` slot.
4. If you own the tree outside the component, bind `v-model:items` so drag and
   CRUD changes flow back.
5. Remove any old global CSS that duplicates `.mva-*` rules; prefer CSS
   variables or `classes`.

---

## Common questions, answered

### How do I build a nested (multilevel) accordion in Vue 3?

Give each item a `children` array and nest as deep as you like — there is no
depth limit and no extra configuration. See the
[60-second quick start](#60-second-quick-start).

### How do I make a tree view with checkboxes?

Set `selectable` and `cascade-selection`, then bind `v-model:selected-ids`.
Parents show a tri-state (indeterminate) checkbox when only some descendants
are selected. See [Tree selection](#3-tree-selection).

### Can users reorder items by dragging them?

Yes — set `drag-enabled` and bind `v-model:items`. Drop before, after or
*inside* another item, with mouse, touch or keyboard. The component emits
`reorder` with the new tree. See [Drag & drop](#4-drag--drop).

### How do I search inside a nested accordion?

Set `searchable` (or bind `v-model:query`). Matches are highlighted and the
path to every match expands automatically, so deep hits are visible without
opening parents by hand. See [Search](#2-search).

### Can I use my own data shape instead of `title` / `children`?

Yes. Map your keys with `fields` for simple renames, or pass `adapter`
functions for full control. Do not reshape your data by hand first — see
[Any data shape](#any-data-shape).

### How do I load children only when an item is opened?

Mark the item `lazy` and pass a `load-children` function. The component shows
a loading slot while the fetch runs and emits `load` / `load-error`. See
[Lazy loading](#5-lazy-loading).

### How do I keep the open state after a page reload?

Set `persist-key`. Open and selected **ids only** are stored in localStorage,
synced across tabs, and restored on mount. See [Persistence](#7-persistence).

### Does it work with Nuxt or server-side rendering?

Yes. Nothing touches `window`, `document` or `localStorage` until after mount.
See [SSR / Nuxt](#13-ssr--nuxt).

### Does it ship TypeScript types?

Yes — `types/index.d.ts` is published and `AccordionItem` has an index
signature, so your own item types assign without casts. See
[TypeScript](#14-typescript).

### Is it keyboard accessible?

Yes: ARIA wiring, roving arrow-key navigation, Home/End, type-ahead and
live-region announcements. Every string is replaceable through `labels`.
See [Accessibility](#accessibility).

### How do I style it to match my design system?

Three levels: CSS variables for colours and spacing, `classes` plus part class
hooks for structural overrides, or `variant="unstyled"` to ship no opinionated
CSS at all. See [Theming and unstyled mode](#10-theming-and-unstyled-mode).

### How large is it, and what does it install?

One component, one stylesheet, and **no runtime dependencies** — Vue 3.5+ is a
peer dependency you already have. The stylesheet is a separate import, so
`variant="unstyled"` users can drop it entirely.

### Does it work with Vue 2?

No. This is a Vue 3 component (`^3.5.0`). Coming from v1 of this package, see
[Migrating from v1](#migrating-from-v1).

### Is it safe to render user-submitted content?

Item fields render as text — there is no `v-html` — and link and image URLs are
scheme-checked. Slot content is your own code and is trusted. See
[Security](#security) and [SECURITY.md](SECURITY.md).

---

## Troubleshooting

**Open state does not react to my array changes.**
Use `v-model:open-ids` (not a one-way `:open-ids`) and replace the array
(`openIds.value = [...]`) so Vue can observe it. The same applies to
`selected-ids`.

**Drag reorders visually but my data is unchanged.**
Add `v-model:items`. The component emits `update:items`; without the listener
the internal tree is the only source of truth.

**My custom data is not showing.**
Check `fields.children`: it must point to the array that holds children. Run
`getTree()` to inspect the normalised tree. Adapter functions receive the
original item, not a mapped clone.

**Items lose state when I replace the array.**
Give every node a stable `id`. Auto ids are tied to object identity and render
order; they are not a database key.

**Search hides everything.**
The default search fields are `title`, `description`, `badge`, `meta`. Add your
fields through `search-fields`, or provide `filter-method`.

**Lazy children never load.**
The item needs `lazy: true` *and* `load-children` must be passed. A loader that
throws emits `load-error`; check the console and `resetLazyState()` before
retrying.

**Persistence overrides my initial props.**
That is intentional: saved user state wins after mount. Clear the key once with
`localStorage.removeItem('nested-vue-accordion:<your-key>')` or call
`clearPersistedState()`.

**My own CSS loses to the component styles.**
Component selectors are scoped and specific. Prefer CSS variables, the
`classes` prop, or `variant="unstyled"` instead of fighting specificity.

**There is no `window` during SSR.**
The component itself does not touch browser APIs during setup. If your slot or
adapter does, guard it or wrap that content in `<ClientOnly>`.

---

## 🙌 Support & Sponsorship

### Support this project

`nested-vue-accordion` is free and MIT-licensed, built and maintained in my own time. If it saved you a day of work — or your company ships it in production — you can back its maintenance:

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-%E2%9D%A4-db61a2?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/hemant-rao)
&nbsp;
[![Star on GitHub](https://img.shields.io/github/stars/hemant-rao/nested-vue-accordion?style=for-the-badge&logo=github&color=444)](https://github.com/hemant-rao/nested-vue-accordion)

**[Become a sponsor](https://github.com/sponsors/hemant-rao)** — one-time or monthly, any amount.

Sponsorship funds bug fixes, new features and keeping the docs honest. Starring the repo and reporting issues helps just as much.

### Sponsor: Odio Book

Maintenance of this package is sponsored by **[Odio Book](https://odiobook.com)**, built by the same developer.

**[Odio Book](https://odiobook.com) is an all-in-one AI video & audio studio that runs in your browser** — describe the edit in plain English and it happens. No install, no watermarks, and your files never leave the tab.

| | |
| --- | --- |
| **[AI Video Editor](https://odiobook.com)** | Plain-English editing instead of a timeline |
| **[AI Subtitles](https://odiobook.com)** | Auto-generate and burn in subtitles |
| **[AI Scene Detection](https://odiobook.com)** | Find cuts, export clips, chapters or a cut list |
| **[AI Voice Generator](https://odiobook.com)** | Natural speech in 7 languages, plus text-to-speech |
| **[Voice Studio](https://odiobook.com)** | Multi-character scripts into finished audio |
| **Manual toolkit** | Trim, merge, convert, resize, compress, stabilize, add music |

**[Start free at odiobook.com](https://odiobook.com)**

If this package saved you time, the best thank-you is giving Odio Book a spin — it is what keeps this library maintained.

---

## 📄 License

[MIT](LICENSE) © Hemant Rao
