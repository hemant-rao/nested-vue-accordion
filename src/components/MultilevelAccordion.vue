<template>
  <!--
    ============================================================================
    MultilevelAccordion — the everything-accordion for Vue 3
    ============================================================================
    A recursive, dependency-free accordion with a genuinely deep API.

    HIGHLIGHTS
    ----------
    • Unlimited nesting with per-depth accents and connector rails.
    • Drag & drop: pointer, touch and keyboard reordering, cross-level moves
      and "drop inside" to create new nesting. No external library.
    • Built-in fuzzy search with highlighted matches and auto-expanded paths.
    • Multi-select tree checkboxes with cascade and indeterminate states.
    • Lazy loading for huge trees (`load-children` + `item.lazy`).
    • Undo / redo for every structural change.
    • Persistence to localStorage (`persist-key`).
    • Arbitrary data shapes through `fields` mapping.
    • Fully customisable: variants, sizes, tones, indicators, slots, events
      and an imperative API for open state, search, selection and item CRUD.
    • Secure: no v-html, URL validation, rel="noopener noreferrer".
    • Accessible: ARIA wiring, roving arrows, Home/End, live-region
      announcements and a complete keyboard reorder mode.

    Public API is documented in the README. Every prop, event, slot and method
    below is intentionally stable and safe to compose.
  ============================================================================ -->
  <div
    ref="wrapperRef"
    class="mva-accordion"
    :class="[accordionClasses, partClass('root')]"
    :style="accordionStyle"
    :data-depth="Math.min(levelValue, 4)"
    role="group"
    :aria-label="ariaLabel || levelAriaLabel(levelValue)"
    :aria-busy="isRootAccordion && isLoadingAny ? 'true' : undefined"
    @keydown="isRootAccordion ? onRootKeydown : undefined"
  >
    <!-- --------------------------
         Built-in fuzzy search (root only)
         -------------------------- -->
    <div
      v-if="isRootAccordion && config.searchable"
      class="mva-search"
      :class="[
        { 'mva-search--active': searchActive },
        partClass('search'),
      ]"
      role="search"
    >
      <slot name="search" v-bind="searchSlotProps()">
        <svg
          class="mva-search-icon"
          :class="partClass('searchIcon')"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="8.5" cy="8.5" r="5.25" />
          <path d="m12.5 12.5 4 4" />
        </svg>
        <input
          :id="searchInputId()"
          class="mva-search-input"
          :class="partClass('searchInput')"
          type="search"
          autocomplete="off"
          :value="queryRef"
          :placeholder="legacyLabel('searchPlaceholder', searchPlaceholder)"
          :aria-label="legacyLabel('searchAriaLabel', searchAriaLabel)"
          @input="onSearchInput"
          @keydown="onSearchKeydown"
        />
        <span
          v-if="searchActive"
          class="mva-search-count"
          :class="partClass('searchCount')"
          role="status"
          aria-live="polite"
          :aria-label="matchesAriaLabel(totalMatches)"
        >
          {{ totalMatches }}
        </span>
        <button
          v-if="queryRef"
          class="mva-search-clear"
          :class="partClass('searchClear')"
          type="button"
          :aria-label="label('clearSearch', 'Clear search')"
          :title="label('clearSearch', 'Clear search')"
          @click="clearQuery"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="m4.5 4.5 7 7m0-7-7 7" />
          </svg>
        </button>
      </slot>
    </div>

    <!-- Empty search state (root only) -->
    <div
      v-if="isRootAccordion && searchActive && totalMatches === 0"
      class="mva-empty"
      :class="partClass('empty')"
      role="status"
    >
      <slot name="empty" :query="queryRef" :clear="clearQuery">
        <span class="mva-empty-glyph" aria-hidden="true">⌕</span>
        <strong>{{ legacyLabel('emptyTitle', emptyText) }}</strong>
        <span class="mva-empty-hint">
          {{ label('emptyHint', 'Try a different keyword, or clear the search.') }}
        </span>
        <button class="mva-empty-clear" type="button" @click="clearQuery">
          {{ label('clearSearch', 'Clear search') }}
        </button>
      </slot>
    </div>

    <!-- --------------------------
         Items
         -------------------------- -->
    <template v-for="(item, index) in visibleItems" :key="getItemKey(item, index)">
      <div
        v-if="!isHidden(item)"
        class="mva-item"
        :class="[itemClasses(item), classOf(item), partClass('item')]"
        :data-level="levelValue"
        :data-mva-id="getItemId(item)"
        :data-status="statusOf(item) || undefined"
        :style="itemStyle(item)"
      >
        <!-- Header: drag handle + checkbox + trigger + actions + link. All
             interactive siblings — never nested inside each other. -->
        <div
          class="mva-header"
          :class="[
            {
              'mva-header--has-link': hasLink(item),
              'mva-header--has-actions': actionsOf(item).length > 0,
            },
            partClass('header'),
          ]"
        >
          <button
            v-if="config.selectable"
            class="mva-check"
            :class="partClass('check')"
            type="button"
            role="checkbox"
            :aria-checked="selectionAria(item)"
            :aria-label="selectionLabel(item)"
            :disabled="isDisabled(item)"
            @click.stop="sharedApi.toggleSelection(item, levelValue)"
          >
            <span
              class="mva-check-box"
              :class="{
                'mva-check-box--checked': selectionState(item).checked,
                'mva-check-box--mixed': selectionState(item).indeterminate,
              }"
              aria-hidden="true"
            >
              <svg v-if="selectionState(item).indeterminate" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M2.5 6h7" />
              </svg>
              <svg v-else-if="selectionState(item).checked" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m2.4 6.3 2.3 2.3 4.9-5" />
              </svg>
            </span>
          </button>

          <button
            v-if="config.dragEnabled && !searchActive"
            class="mva-drag-handle"
            :class="partClass('dragHandle')"
            type="button"
            :aria-label="dragAriaLabel(item)"
            :aria-pressed="dragState.grabbedId === getItemId(item) ? 'true' : 'false'"
            :disabled="!canDrag(item)"
            @pointerdown="sharedApi.startDragFromPointer($event, item, levelValue)"
            @keydown="sharedApi.onDragHandleKeydown($event, item, levelValue)"
          >
            <slot
              name="drag-handle"
              :item="item"
              :level="levelValue"
              :disabled="!canDrag(item)"
              :grabbed="dragState.grabbedId === getItemId(item)"
            >
              <svg viewBox="0 0 10 16" fill="currentColor" aria-hidden="true" focusable="false">
                <circle cx="3" cy="3" r="1.15" />
                <circle cx="7" cy="3" r="1.15" />
                <circle cx="3" cy="8" r="1.15" />
                <circle cx="7" cy="8" r="1.15" />
                <circle cx="3" cy="13" r="1.15" />
                <circle cx="7" cy="13" r="1.15" />
              </svg>
            </slot>
          </button>

          <component
            :is="hasBranch(item) ? 'button' : 'div'"
            :id="triggerId(item)"
            class="mva-trigger"
            :class="[
              {
                'mva-trigger--open': isExpanded(item),
                'mva-trigger--leaf': !hasBranch(item),
                'mva-trigger--disabled': isDisabled(item),
              },
              partClass('trigger'),
            ]"
            :type="hasBranch(item) ? 'button' : undefined"
            :tabindex="hasBranch(item) ? undefined : -1"
            :title="titleOf(item)"
            :aria-expanded="hasBranch(item) ? (isExpanded(item) ? 'true' : 'false') : undefined"
            :aria-controls="hasBranch(item) ? panelId(item) : undefined"
            :aria-label="hasBranch(item) ? buildAriaLabel(item) : undefined"
            :aria-disabled="isDisabled(item) ? 'true' : undefined"
            :disabled="hasBranch(item) && isDisabled(item) ? true : undefined"
            @click="hasBranch(item) && handleToggle(item)"
            @keydown="onKeydown($event, item)"
          >
            <!-- Branch indicator / leaf marker -->
            <span
              v-if="hasBranch(item)"
              class="mva-chevron"
              :class="[
                {
                  'mva-chevron--open': isExpanded(item),
                  'mva-chevron--loading': isLoading(item),
                },
                partClass('indicator'),
              ]"
              aria-hidden="true"
            >
              <slot
                name="indicator"
                :item="item"
                :level="levelValue"
                :open="isExpanded(item)"
                :loading="isLoading(item)"
                :variant="config.indicator"
              >
                <span v-if="isLoading(item)" class="mva-spinner"></span>
                <svg v-else-if="config.indicator === 'plus'" viewBox="0 0 16 16" focusable="false">
                  <path d="M8 3.2v9.6M3.2 8h9.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                </svg>
                <svg v-else viewBox="0 0 16 16" focusable="false">
                  <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </slot>
            </span>
            <span v-else class="mva-leaf-dot" :class="partClass('leaf')" aria-hidden="true" />

            <!-- Custom header replaces the default heading content -->
            <span v-if="$slots.header || $slots.default" class="mva-slot" :class="partClass('slot')">
              <slot v-if="$slots.header" name="header" v-bind="headerSlotProps(item)" />
              <slot v-else name="default" v-bind="headerSlotProps(item)" />
            </span>

            <!-- Default header content -->
            <template v-else>
              <slot v-if="$slots.icon" name="icon" :item="item" :level="levelValue" />
              <template v-else>
                <span v-if="iconOf(item)" class="mva-icon" :class="partClass('icon')" aria-hidden="true">
                  <img
                    v-if="isSafeImage(iconOf(item))"
                    :src="iconOf(item)"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    referrerpolicy="no-referrer"
                  />
                  <span v-else>{{ iconOf(item) }}</span>
                </span>
                <span v-else-if="config.showAvatars && hasBranch(item)" class="mva-avatar" :class="partClass('avatar')" aria-hidden="true">
                  <img
                    v-if="imageOf(item) && isSafeImage(imageOf(item))"
                    :src="imageOf(item)"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    referrerpolicy="no-referrer"
                  />
                  <span v-else>{{ initial(item) }}</span>
                </span>
              </template>

              <span class="mva-heading" :class="partClass('heading')">
                <span class="mva-title-row" :class="partClass('titleRow')">
                  <span
                    v-if="statusOf(item)"
                    class="mva-status"
                    :class="partClass('status')"
                    :data-status="statusOf(item)"
                    aria-hidden="true"
                  ></span>
                  <span class="mva-title" :class="partClass('title')">
                    <template v-for="(part, partIndex) in titleParts(item)" :key="partIndex">
                      <mark v-if="part.hit" class="mva-mark">{{ part.text }}</mark>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </span>
                </span>
                <span
                  v-if="descriptionOf(item)"
                  class="mva-subtitle"
                  :class="partClass('subtitle')"
                  v-text="descriptionOf(item)"
                ></span>
              </span>

              <slot
                v-if="badgeOf(item) || $slots.badge"
                name="badge"
                :item="item"
                :level="levelValue"
                :badge="badgeOf(item)"
              >
                <span
                  v-if="badgeOf(item)"
                  class="mva-badge"
                  :class="partClass('badge')"
                  v-text="badgeOf(item)"
                ></span>
              </slot>

              <span
                v-if="metaOf(item)"
                class="mva-meta"
                :class="partClass('meta')"
                v-text="metaOf(item)"
              ></span>

              <span
                v-if="config.showCounts && hasBranch(item)"
                class="mva-count"
                :class="partClass('count')"
                aria-hidden="true"
              >
                {{ childCount(item) }}
              </span>
            </template>
          </component>

          <!-- Per-item actions, kept outside the trigger for valid semantics -->
          <div
            v-if="actionsOf(item).length || $slots.actions"
            class="mva-actions"
            :class="partClass('actions')"
          >
            <slot
              name="actions"
              :item="item"
              :level="levelValue"
              :actions="actionsOf(item)"
              :run="(action) => sharedApi.runAction(action, item, levelValue)"
            >
              <button
                v-for="(action, actionIndex) in actionsOf(item)"
                :key="action.id || actionIndex"
                class="mva-action"
                :class="[
                  {
                    'mva-action--danger': action.danger,
                    'mva-action--disabled': action.disabled,
                  },
                  partClass('action'),
                ]"
                type="button"
                :disabled="Boolean(action.disabled)"
                :title="actionLabel(action)"
                :aria-label="actionLabel(action)"
                @click.stop="sharedApi.runAction(action, item, levelValue)"
              >
                <span v-if="action.icon" aria-hidden="true">{{ action.icon }}</span>
                <span v-else class="mva-action-text">{{ actionLabel(action) }}</span>
              </button>
            </slot>
          </div>

          <!-- External link — kept outside the trigger for valid semantics -->
          <a
            v-if="hasLink(item)"
            :href="linkOf(item)"
            :target="linkTarget(item)"
            :rel="linkRel(item)"
            class="mva-link"
            :class="partClass('link')"
            :data-external="isExternalLink(linkOf(item)) ? 'true' : undefined"
            :title="linkOf(item)"
            :aria-label="linkAriaLabel(item)"
          >
            <svg
              class="mva-link-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.73" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.72-1.73" />
            </svg>
          </a>
        </div>

        <!-- Children panel (animated, mounted only when open) -->
        <Transition
          name="mva-collapse"
          @before-enter="onPanelBeforeEnter"
          @enter="onPanelEnter"
          @after-enter="onPanelAfterEnter"
          @leave="onPanelLeave"
          @after-leave="onPanelAfterLeave"
        >
          <div
            v-if="hasBranch(item) && isExpanded(item)"
            :id="panelId(item)"
            class="mva-panel"
            :class="partClass('panel')"
            role="region"
            :aria-labelledby="triggerId(item)"
          >
            <div class="mva-panel-inner" :class="partClass('panelInner')">
              <div
                v-if="isLoading(item)"
                class="mva-loading"
                :class="partClass('loading')"
                role="status"
              >
                <slot name="loading" :item="item">
                  <span class="mva-spinner" aria-hidden="true"></span>
                  <span>{{ label('loadingChildren', 'Loading children…') }}</span>
                </slot>
              </div>

              <div v-else-if="canLoad(item)" class="mva-loading" :class="partClass('loading')">
                <button
                  class="mva-load-btn"
                  :class="partClass('loadButton')"
                  type="button"
                  @click.stop="sharedApi.loadLazyItem(item)"
                >
                  {{ label('loadChildren', 'Load children') }}
                </button>
              </div>

              <slot
                v-else-if="$slots.panel"
                name="panel"
                :item="item"
                :level="levelValue"
                :children="childItems(item)"
                :isOpen="isExpanded(item)"
              />

              <MultilevelAccordion
                v-else
                :items="childItems(item)"
                :level="levelValue + 1"
                :layout="layoutOf(item)"
                :grid-cols="gridCols"
                nested
                :aria-label="levelAriaLabel(levelValue + 1)"
              />

              <slot name="footer" v-bind="footerSlotProps(item)" />
            </div>
          </div>
        </Transition>
      </div>
    </template>

    <!-- Screen-reader announcements (root only) -->
    <div
      v-if="isRootAccordion"
      class="mva-sr-only"
      role="status"
      aria-live="polite"
    >
      {{ liveMessage }}
    </div>

    <!-- Floating drag preview (teleported; root only) -->
    <Teleport to="body">
      <div
        v-if="isRootAccordion && dragState.active"
        class="mva-drag-ghost"
        :class="partClass('dragGhost')"
        :style="{ transform: `translate3d(${dragState.x + 14}px, ${dragState.y + 10}px, 0)` }"
        aria-hidden="true"
      >
        <span class="mva-drag-ghost-grip">⠿</span>
        <span class="mva-drag-ghost-title">{{ titleOf(dragState.item) }}</span>
        <span class="mva-drag-ghost-badge">{{ dragGhostLabel() }}</span>
      </div>
    </Teleport>
  </div>
</template>

<script>
import { toRaw } from 'vue'

/**
 * Module-scope helpers shared by every recursive instance.
 *
 * They must live outside <script setup> so all levels share the same WeakMap
 * and the same auto-ID counter. Items are never mutated to receive IDs.
 */
const MVA_STATE_KEY = '__mva_accordion_state__'
const generatedItemIds = new WeakMap()
let generatedIdCounter = 0

const DEFAULT_FIELDS = Object.freeze({
  id: 'id',
  title: 'title',
  description: 'description',
  badge: 'badge',
  icon: 'icon',
  image: 'image',
  link: 'link',
  children: 'children',
  status: 'status',
  meta: 'meta',
  actions: 'actions',
  disabled: 'disabled',
  hidden: 'hidden',
  locked: 'locked',
  lazy: 'lazy',
  tone: 'tone',
  childCount: 'childCount',
  layout: 'layout',
  className: 'className',
  style: 'style',
})

const DEFAULT_SEARCH_FIELDS = Object.freeze([
  'title',
  'description',
  'badge',
  'meta',
])

/**
 * Every user-facing string can be replaced through the `labels` prop, so the
 * component can be localised without forking it. Values may be strings or
 * functions that receive a context object.
 */
const DEFAULT_LABELS = Object.freeze({
  // Search + empty state
  searchPlaceholder: 'Search this tree…',
  searchAriaLabel: 'Search items',
  clearSearch: 'Clear search',
  emptyTitle: 'No matching items',
  emptyHint: 'Try a different keyword, or clear the search.',
  matches: ({ count = 0 } = {}) =>
    `${count} matching item${count === 1 ? '' : 's'}`,
  loadChildren: 'Load children',
  loadingChildren: 'Loading children…',

  // ARIA fragments
  selected: 'selected',
  partiallySelected: 'partially selected',
  expanded: 'expanded',
  collapsed: 'collapsed',
  disabled: 'disabled',
  action: 'Action',
  nestedItems: ({ count = 0 } = {}) =>
    count === '…'
      ? 'nested items'
      : `${count} nested item${count === 1 ? '' : 's'}`,
  levelGroup: ({ level = 0 } = {}) =>
    level === 0 ? 'Multilevel accordion' : `Nested items, level ${level}`,
  selectItem: ({ title = '' } = {}) => `Select ${title}`,
  deselectItem: ({ title = '' } = {}) => `Deselect ${title}`,
  externalLink: ({ title = '' } = {}) => `Open external link: ${title}`,
  openLink: ({ title = '' } = {}) => `Open ${title}`,
  reorder: ({ title = '' } = {}) =>
    `Reorder ${title}. Press Space, then use arrow keys.`,

  // Drag ghost
  dropInside: 'Nest',
  dropBefore: 'Before',
  dropAfter: 'After',
  dropMove: 'Move',

  // Live-region announcements
  itemExpanded: ({ title = '' } = {}) => `${title} expanded`,
  itemCollapsed: ({ title = '' } = {}) => `${title} collapsed`,
  itemSelected: ({ title = '' } = {}) => `${title} selected`,
  itemDeselected: ({ title = '' } = {}) => `${title} deselected`,
  itemAdded: ({ title = '' } = {}) => `${title} added`,
  itemRemoved: ({ title = '' } = {}) => `${title} removed`,
  itemUpdated: 'Item updated',
  treeReplaced: 'Tree replaced',
  itemMoved: ({ title = '' } = {}) => `${title} moved`,
  itemMovedInside: ({ title = '', target = '' } = {}) =>
    `${title} moved inside ${target}`,
  itemMovedBefore: ({ title = '', target = '' } = {}) =>
    `${title} moved before ${target}`,
  itemMovedAfter: ({ title = '', target = '' } = {}) =>
    `${title} moved after ${target}`,
  itemPickedUp: ({ title = '' } = {}) => `Picked up ${title}`,
  itemGrabbed: ({ title = '' } = {}) =>
    `${title} grabbed. Use arrow keys to move, Space to drop, Escape to cancel.`,
  itemDropped: ({ title = '' } = {}) => `${title} dropped`,
  moveCancelled: 'Move cancelled',
  moveImpossible: 'Move not possible',
  alreadyTop: 'Already at the top of this level',
  alreadyBottom: 'Already at the bottom of this level',
  alreadyRoot: 'Already at the root level',
  noPreviousSibling: 'No previous sibling to nest inside',
  movedAbove: ({ target = '' } = {}) => `Moved above ${target}`,
  movedBelow: ({ target = '' } = {}) => `Moved below ${target}`,
  nestedInside: ({ target = '' } = {}) => `Nested inside ${target}`,
  movedOut: ({ target = '' } = {}) => `Moved out, after ${target}`,
  undoDone: 'Undo complete',
  redoDone: 'Redo complete',
  openUpdated: 'Open state updated',
  allExpanded: 'All branches expanded',
  allCollapsed: 'All branches collapsed',
  selectionUpdated: 'Selection updated',
  allSelected: 'All items selected',
  selectionCleared: 'Selection cleared',
  itemLoaded: ({ title = '', count = 0 } = {}) =>
    `${title} loaded with ${count} item${count === 1 ? '' : 's'}`,
  itemLoadFailed: ({ title = '' } = {}) => `Could not load ${title}`,
  actionDone: ({ action = '', title = '' } = {}) => `${action} on ${title}`,
  persistedCleared: 'Persisted state cleared',
  syncedOtherTab: 'State synced from another tab',
})

function getAutoItemId(item) {
  if (item == null || typeof item !== 'object') return null
  // Use the raw object as the key: Vue exposes a new proxy around the same raw
  // object across reactive reads, and a proxy-keyed WeakMap would lose the id.
  const key = toRaw(item)
  const existing = generatedItemIds.get(key)
  if (existing) return existing

  generatedIdCounter += 1
  // Deterministic on purpose: SSR and client hydration generate the same ids
  // when the tree renders in the same order. Prefer explicit ids for data that
  // can be reordered, because auto ids are only stable for a given instance.
  const id = `mva-auto-${generatedIdCounter}`
  generatedItemIds.set(key, id)
  return id
}

/**
 * Copy an item without breaking its generated identity. Structural updates
 * clone nodes; without this the clone would receive a brand new auto id and
 * open/selected state would silently break for items that omit `id`.
 * @param {object} item
 * @param {object} patch
 * @returns {object}
 */
function cloneItem(item, patch = {}) {
  const clone = { ...item, ...patch }
  const autoId = generatedItemIds.get(toRaw(item))
  if (autoId) generatedItemIds.set(toRaw(clone), autoId)
  return clone
}

/**
 * @param {string} key
 * @returns {{openIds: Array, selectedIds: Array}|null}
 */
function readPersistedState(key) {
  if (!key || typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(`nested-vue-accordion:${key}`)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return {
      openIds: Array.isArray(parsed.openIds) ? parsed.openIds : [],
      selectedIds: Array.isArray(parsed.selectedIds) ? parsed.selectedIds : [],
    }
  } catch {
    return null
  }
}

export default {
  name: 'MultilevelAccordion',
}
</script>

<script setup>
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  reactive,
  ref,
  useId,
  watch,
} from 'vue'

/** ------------------------------------------------------------------
 *  Props — every knob is optional and backwards compatible.
 *  ------------------------------------------------------------------ */
const props = defineProps({
  /** Accordion items array (required). */
  items: { type: Array, required: true, default: () => [] },
  /** Nesting depth; 0 = root. Incremented by recursion. */
  level: { type: Number, default: 0 },
  /**
   * Internal: set by the recursive child instance. It keeps an independent
   * accordion used inside a slot from inheriting the outer tree's state.
   */
  nested: { type: Boolean, default: false },
  /** Allow more than one branch per level to stay open. */
  allowMultipleOpen: { type: Boolean, default: false },
  /** Controlled open ids (use with v-model:open-ids). */
  openIds: { type: Array, default: () => [] },
  /** Legacy prop kept for API compatibility. IDs are always generated safely. */
  autoId: { type: Boolean, default: false },
  /** ARIA label for this accordion group. */
  ariaLabel: { type: String, default: '' },
  /** Layout mode: 'row' or 'grid'. A per-item `layout` field overrides nested levels. */
  layout: {
    type: String,
    default: 'row',
    validator: (value) => value === 'row' || value === 'grid',
  },
  /** Grid columns when layout=grid. */
  gridCols: {
    type: String,
    default: 'repeat(auto-fit, minmax(min(100%, 17rem), 1fr))',
  },
  /** Map arbitrary data shapes onto the component's expected fields. */
  fields: { type: Object, default: () => ({}) },
  /**
   * Function-based adapter for schemas that need more than key remapping.
   * Every accessor is optional; missing ones fall back to `fields`.
   * See the README for the full contract.
   */
  adapter: { type: Object, default: () => ({}) },
  /** Extra classes for internal parts: root, search, item, header, trigger, panel… */
  classes: { type: Object, default: () => ({}) },
  /** Replace any user-facing text (i18n). Values may be strings or functions. */
  labels: { type: Object, default: () => ({}) },
  /** Visual preset. */
  variant: {
    type: String,
    default: 'default',
    validator: (value) =>
      ['default', 'minimal', 'bordered', 'glass', 'unstyled'].includes(value),
  },
  /** Size preset. */
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  /** Root accent colour, e.g. '#8b5cf6'. Per-item `tone` overrides it. */
  tone: { type: String, default: '' },
  /** Expand/collapse glyph. */
  indicator: {
    type: String,
    default: 'chevron',
    validator: (value) => ['chevron', 'plus'].includes(value),
  },
  showConnectors: { type: Boolean, default: true },
  showCounts: { type: Boolean, default: true },
  showAvatars: { type: Boolean, default: true },

  /** Built-in fuzzy search UI (root only). */
  searchable: { type: Boolean, default: false },
  /** Controlled search query (use with v-model:query). */
  query: { type: String, default: '' },
  searchPlaceholder: { type: String, default: 'Search this tree…' },
  searchAriaLabel: { type: String, default: 'Search items' },
  searchFields: { type: Array, default: () => [...DEFAULT_SEARCH_FIELDS] },
  /** 'fuzzy' allows skipped characters; 'contains' is stricter. */
  matchMode: {
    type: String,
    default: 'fuzzy',
    validator: (value) => ['fuzzy', 'contains'].includes(value),
  },
  /** Auto-expand branches that contain a match. */
  expandOnSearch: { type: Boolean, default: true },
  /** Wrap matched characters in <mark>. */
  highlightMatches: { type: Boolean, default: true },
  /** Custom matcher: (item, query) => boolean. */
  filterMethod: { type: Function, default: null },
  emptyText: { type: String, default: 'No matching items' },

  /** Tree selection with tri-state cascade. */
  selectable: { type: Boolean, default: false },
  selectionMode: {
    type: String,
    default: 'multiple',
    validator: (value) => ['single', 'multiple'].includes(value),
  },
  selectedIds: { type: Array, default: () => [] },
  cascadeSelection: { type: Boolean, default: true },

  /** Drag & drop reordering and reparenting. */
  dragEnabled: { type: Boolean, default: false },
  /** ms to hover over a collapsed branch before it auto-expands. 0 disables. */
  dragAutoExpand: { type: Number, default: 700 },
  /** Allow dropping in the middle of a row to nest the item inside it. */
  dragInside: { type: Boolean, default: true },

  /** Persist open + selected ids under this localStorage key. */
  persistKey: { type: String, default: '' },
  /** Undo/redo snapshot limit. */
  historyLimit: { type: Number, default: 50 },
  /** Async child loader for `item.lazy === true`. Must return an array. */
  loadChildren: { type: Function, default: null },

  /** Motion preset: 'height' or 'none'. */
  animation: {
    type: String,
    default: 'height',
    validator: (value) => ['height', 'none'].includes(value),
  },
  /** Override animation duration in ms (0 keeps the theme default). */
  duration: { type: Number, default: 0 },
})

/** ------------------------------------------------------------------
 *  Emits
 *  ------------------------------------------------------------------ */
const emit = defineEmits([
  'update:open-ids',
  'toggle',
  'update:items',
  'reorder',
  'drag-start',
  'drag-end',
  'update:selected-ids',
  'select',
  'action',
  'update:query',
  'search',
  'load',
  'load-error',
  'history-change',
])

/** ------------------------------------------------------------------
 *  Root detection, injected state and behaviour config
 *  ------------------------------------------------------------------ */
const injectedState = inject(MVA_STATE_KEY, null)
const injected = props.nested ? injectedState : null
const isRootAccordion = injected === null

const resolvedFields = computed(() => ({
  ...DEFAULT_FIELDS,
  ...(props.fields && typeof props.fields === 'object' ? props.fields : {}),
}))

/**
 * Default adapter delegates to `fields`, so `fields` stays the simple path.
 * Power users can override any accessor without touching the tree structure.
 * Children intentionally remain structural (`fields.children`) so every engine
 * operation is guaranteed to know where to write.
 */
function defaultAdapter() {
  return {
    getId: (item) => fieldOf(item, 'id'),
    getTitle: (item) => fieldOf(item, 'title'),
    getDescription: (item) => fieldOf(item, 'description'),
    getBadge: (item) => fieldOf(item, 'badge'),
    getMeta: (item) => fieldOf(item, 'meta'),
    getIcon: (item) => fieldOf(item, 'icon'),
    getImage: (item) => fieldOf(item, 'image'),
    getLink: (item) => fieldOf(item, 'link'),
    getStatus: (item) => fieldOf(item, 'status'),
    getActions: (item) => fieldOf(item, 'actions'),
    isDisabled: (item) => Boolean(fieldOf(item, 'disabled')),
    isHidden: (item) => Boolean(fieldOf(item, 'hidden')),
    isLocked: (item) => Boolean(fieldOf(item, 'locked')),
    isLazy: (item) => fieldOf(item, 'lazy') === true,
    getChildCount: (item) => fieldOf(item, 'childCount'),
    getTone: (item) => fieldOf(item, 'tone'),
    getLayout: (item) => fieldOf(item, 'layout'),
    getClass: (item) => fieldOf(item, 'className'),
    getStyle: (item) => fieldOf(item, 'style'),
  }
}

const rootConfig = computed(() => ({
  fields: resolvedFields.value,
  adapter: {
    ...defaultAdapter(),
    ...(props.adapter && typeof props.adapter === 'object' ? props.adapter : {}),
  },
  classes: props.classes || {},
  labels: props.labels || {},
  allowMultipleOpen: props.allowMultipleOpen,
  selectable: props.selectable,
  selectionMode: props.selectionMode,
  cascadeSelection: props.cascadeSelection,
  dragEnabled: props.dragEnabled,
  dragAutoExpand: props.dragAutoExpand,
  dragInside: props.dragInside,
  showCounts: props.showCounts,
  showAvatars: props.showAvatars,
  showConnectors: props.showConnectors,
  indicator: props.indicator,
  animation: props.animation,
  searchable: props.searchable,
  searchFields:
    Array.isArray(props.searchFields) && props.searchFields.length
      ? props.searchFields
      : [...DEFAULT_SEARCH_FIELDS],
  matchMode: props.matchMode,
  expandOnSearch: props.expandOnSearch,
  highlightMatches: props.highlightMatches,
  filterMethod:
    typeof props.filterMethod === 'function' ? props.filterMethod : null,
  loadChildren:
    typeof props.loadChildren === 'function' ? props.loadChildren : null,
}))

const config = isRootAccordion ? rootConfig : injected.config

/**
 * SSR-safe ids. `useId()` is stable between server and client, so multiple
 * accordions on one page never collide and hydration stays clean.
 */
const ownUid = useId()
const rootUid = isRootAccordion ? ownUid : injected.uid

/**
 * Initial state comes from props only. Persisted state is applied in
 * `onMounted`, which keeps SSR markup deterministic while still restoring
 * before the first paint in a normal SPA.
 */
const initialOpenIds = Array.isArray(props.openIds) ? props.openIds : []
const initialSelectedIds = Array.isArray(props.selectedIds)
  ? props.selectedIds
  : []

const treeRef = isRootAccordion
  ? ref(Array.isArray(props.items) ? props.items.slice() : [])
  : injected.tree
const openSet = isRootAccordion
  ? ref(new Set(normalizeIds(initialOpenIds)))
  : injected.openSet
const selectedSet = isRootAccordion
  ? ref(new Set(buildSelectionSet(initialSelectedIds, treeRef.value)))
  : injected.selectedSet
const queryRef = isRootAccordion ? ref(safeText(props.query)) : injected.query
const loadingSet = isRootAccordion ? ref(new Set()) : injected.loadingSet
const loadedSet = isRootAccordion ? ref(new Set()) : injected.loadedSet
const liveMessage = isRootAccordion ? ref('') : injected.liveMessage
const dragState = isRootAccordion
  ? reactive({
      active: false,
      id: null,
      item: null,
      level: 0,
      x: 0,
      y: 0,
      overId: null,
      position: null,
      grabbedId: null,
    })
  : injected.dragState

const wrapperRef = ref(null)
let externalQuery = false
let persistReady = false
let announceTimer = null
let autoExpandTimer = null
let autoExpandTargetId = null
let bodyPreviousUserSelect = ''
let bodyPreviousCursor = ''

/** ------------------------------------------------------------------
 *  Computed
 *  ------------------------------------------------------------------ */
const levelValue = computed(() => Number(props.level) || 0)

/** Root uses its mutable tree; nested levels render the slice they receive. */
const sourceItems = computed(() => {
  const raw = isRootAccordion ? treeRef.value : props.items
  return Array.isArray(raw) ? raw : []
})

const searchActive = computed(() => queryRef.value.trim().length > 0)

const visibleItems = computed(() => {
  const term = queryRef.value.trim()
  return sourceItems.value.filter(
    (item) => !isHidden(item) && (!term || subtreeMatches(item, term))
  )
})

const totalMatches = computed(() => {
  if (!isRootAccordion) return 0
  const term = queryRef.value.trim()
  if (!term) return 0
  return countSelfMatches(sourceItems.value, term)
})

const isLoadingAny = computed(() => loadingSet.value.size > 0)

const canUndo = computed(() =>
  Boolean(isRootAccordion && undoStack && undoStack.value.length)
)
const canRedo = computed(() =>
  Boolean(isRootAccordion && redoStack && redoStack.value.length)
)

const accordionClasses = computed(() => ({
  'mva-accordion--root': isRootAccordion,
  'mva-accordion--layout-row': props.layout !== 'grid',
  'mva-accordion--layout-grid': props.layout === 'grid',
  'mva-accordion--single': !config.value.allowMultipleOpen,
  'mva-accordion--multi': config.value.allowMultipleOpen,
  'mva-accordion--selectable': config.value.selectable,
  'mva-accordion--draggable': config.value.dragEnabled,
  'mva-accordion--no-connectors': !config.value.showConnectors,
  'mva-accordion--no-avatars': !config.value.showAvatars,
  'mva-accordion--plus': config.value.indicator === 'plus',
  'mva-accordion--no-animation': config.value.animation === 'none',
  'mva-accordion--searching': searchActive.value,
  'mva-accordion--dragging': dragState.active,
  'mva-accordion--variant-minimal': isRootAccordion && props.variant === 'minimal',
  'mva-accordion--variant-bordered': isRootAccordion && props.variant === 'bordered',
  'mva-accordion--variant-glass': isRootAccordion && props.variant === 'glass',
  'mva-accordion--variant-unstyled': isRootAccordion && props.variant === 'unstyled',
  'mva-accordion--size-sm': isRootAccordion && props.size === 'sm',
  'mva-accordion--size-lg': isRootAccordion && props.size === 'lg',
}))

const accordionStyle = computed(() => {
  const style = {}
  if (props.layout === 'grid') {
    style['--mva-grid-cols'] = props.gridCols
  }
  if (isRootAccordion && props.tone) style['--mva-tone'] = props.tone
  if (isRootAccordion && Number(props.duration) > 0) {
    style['--mva-duration'] = `${Number(props.duration)}ms`
    style['--mva-duration-slow'] = `${Math.round(Number(props.duration) * 1.4)}ms`
  }
  return style
})

/** ------------------------------------------------------------------
 *  Root-only watchers (controlled props, external data, persistence)
 *  ------------------------------------------------------------------ */
const undoStack = isRootAccordion ? ref([]) : null
const redoStack = isRootAccordion ? ref([]) : null

if (isRootAccordion) {
  watch(
    () => props.openIds,
    (value) => {
      const next = new Set(normalizeIds(value))
      if (!sameSet(openSet.value, next)) openSet.value = next
    },
    { deep: true }
  )

  watch(
    () => props.selectedIds,
    (value) => {
      // Use the same cascade expansion as initial state so a controlled
      // parent can pass just a root id and still select its descendants.
      const next = buildSelectionSet(value)
      if (!sameSet(selectedSet.value, next)) selectedSet.value = next
    },
    { deep: true }
  )

  watch(
    () => props.items,
    (value) => {
      const next = Array.isArray(value) ? value : []
      if (next === treeRef.value) {
        // Parent re-assigned the tree we just emitted. Refresh identity so
        // deep mutations made by the parent still propagate to the DOM.
        treeRef.value = next.slice()
        return
      }
      treeRef.value = next.slice()
    },
    { deep: true }
  )

  watch(
    () => props.query,
    (value) => {
      externalQuery = true
      queryRef.value = safeText(value)
      nextTick(() => {
        externalQuery = false
      })
    }
  )

  watch(queryRef, (value) => {
    if (externalQuery) return
    emit('update:query', value)
    emit('search', { query: value, matches: totalMatches.value })
  })

  watch(
    [openSet, selectedSet],
    () => {
      savePersistedState()
    },
    { flush: 'post' }
  )
}

/** ------------------------------------------------------------------
 *  Security / field helpers
 *  ------------------------------------------------------------------ */
function safeText(value) {
  return value == null ? '' : String(value)
}

/**
 * Resolve one label. Labels can be strings or functions, which makes dynamic
 * ARIA text (counts, titles) fully localisable.
 */
function resolveLabelValue(value, context, fallback = '') {
  let resolved = value
  if (typeof value === 'function') {
    try {
      resolved = value(context)
    } catch {
      resolved = fallback
    }
  }
  return resolved == null || resolved === ''
    ? safeText(fallback)
    : safeText(resolved)
}

function label(key, fallback = '', context = {}) {
  const custom = config.value.labels ? config.value.labels[key] : undefined
  if (custom !== undefined) return resolveLabelValue(custom, context, fallback)
  if (DEFAULT_LABELS[key] !== undefined) {
    return resolveLabelValue(DEFAULT_LABELS[key], context, fallback)
  }
  return safeText(fallback)
}

/** Legacy dedicated props win unless the matching label is overridden. */
function legacyLabel(key, propValue, context = {}) {
  const custom = config.value.labels ? config.value.labels[key] : undefined
  return custom !== undefined
    ? resolveLabelValue(custom, context, propValue)
    : safeText(propValue)
}

function fieldOf(item, name) {
  if (item == null) return undefined
  const key = config.value.fields[name] || name
  return item[key]
}

/**
 * Adapter accessors are called defensively: one bad custom accessor must not
 * break the whole tree.
 */
function adapterValue(name, item, fallback = undefined) {
  const fn = config.value.adapter ? config.value.adapter[name] : null
  if (typeof fn !== 'function') return fallback
  try {
    const value = fn(item)
    return value === undefined ? fallback : value
  } catch {
    return fallback
  }
}

const SCHEME = /^[a-z][a-z0-9+.-]*:/i

/** Control characters are never valid inside a URL or image source. */
function hasControlChars(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    if (code <= 31 || code === 127) return true
  }
  return false
}

/**
 * Allow absolute http(s), protocol-relative, relative, hash, mailto and tel
 * links. Reject `javascript:`, `data:` and anything else that could execute.
 */
function safeLink(value) {
  const raw = safeText(value).trim()
  if (!raw || hasControlChars(raw)) return ''
  if (/^(mailto:|tel:)/i.test(raw)) return raw
  if (/^(#|\/(?!\/)|\.{0,2}\/|\?)/.test(raw)) return raw
  if (/^\/\//.test(raw)) return raw
  if (SCHEME.test(raw)) {
    try {
      const parsed = new URL(raw)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
        ? raw
        : ''
    } catch {
      return ''
    }
  }
  return raw
}

function isExternalLink(url) {
  return /^(https?:)?\/\//i.test(safeText(url))
}

/** Images accept absolute, relative, blob and data:image sources only. */
function isSafeImage(value) {
  const raw = safeText(value).trim()
  if (!raw || hasControlChars(raw)) return false
  if (/^data:image\//i.test(raw)) return true
  if (/^blob:/i.test(raw)) return true
  if (/^(https?:)?\/\//i.test(raw)) return true
  if (/^(#|\/(?!\/)|\.{0,2}\/|\?)/.test(raw)) return raw.length > 1
  // A bare relative path such as `images/logo.png` is an image; plain text
  // (including emoji used as icons) is not, so it stays text instead of 404ing.
  if (/[\\/]/.test(raw)) return true
  if (/^[^/?.#]+\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)([?#].*)?$/i.test(raw)) {
    return true
  }
  return false
}

function titleOf(item) {
  return safeText(adapterValue('getTitle', item, fieldOf(item, 'title')))
}

function descriptionOf(item) {
  return safeText(
    adapterValue('getDescription', item, fieldOf(item, 'description'))
  )
}

function badgeOf(item) {
  return safeText(adapterValue('getBadge', item, fieldOf(item, 'badge')))
}

function metaOf(item) {
  return safeText(adapterValue('getMeta', item, fieldOf(item, 'meta')))
}

function iconOf(item) {
  return safeText(adapterValue('getIcon', item, fieldOf(item, 'icon')))
}

function imageOf(item) {
  return safeText(adapterValue('getImage', item, fieldOf(item, 'image')))
}

function statusOf(item) {
  return safeText(adapterValue('getStatus', item, fieldOf(item, 'status')))
}

function toneOf(item) {
  return safeText(adapterValue('getTone', item, fieldOf(item, 'tone')))
}

function layoutOf(item) {
  const value = safeText(
    adapterValue('getLayout', item, fieldOf(item, 'layout'))
  ).trim()
  return value === 'grid' ? 'grid' : 'row'
}

function classOf(item) {
  const value = adapterValue('getClass', item, fieldOf(item, 'className'))
  return Array.isArray(value) || typeof value === 'object' || typeof value === 'string'
    ? value
    : undefined
}

function styleOf(item) {
  const value = adapterValue('getStyle', item, fieldOf(item, 'style'))
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value
    : undefined
}

/** Structural field: children always live in `fields.children`. */
function childItems(item) {
  const value = fieldOf(item, 'children')
  return Array.isArray(value) ? value : []
}

function hasChildren(item) {
  return childItems(item).length > 0
}

function isHidden(item) {
  return Boolean(adapterValue('isHidden', item, fieldOf(item, 'hidden')))
}

function isDisabled(item) {
  return Boolean(adapterValue('isDisabled', item, fieldOf(item, 'disabled')))
}

function isLocked(item) {
  return Boolean(adapterValue('isLocked', item, fieldOf(item, 'locked')))
}

function isLazy(item) {
  return Boolean(adapterValue('isLazy', item, fieldOf(item, 'lazy')))
}

function isLoading(item) {
  const id = getItemId(item)
  return id != null && loadingSet.value.has(id)
}

function canLoad(item) {
  if (!config.value.loadChildren) return false
  if (!isLazy(item)) return false
  const id = getItemId(item)
  return id != null && !loadedSet.value.has(id)
}

function hasBranch(item) {
  return hasChildren(item) || canLoad(item) || isLoading(item)
}

function childCount(item) {
  const known = childItems(item).length
  if (known > 0) return known
  const custom = adapterValue(
    'getChildCount',
    item,
    fieldOf(item, 'childCount')
  )
  if (custom != null && custom !== '') return custom
  if (canLoad(item) || isLoading(item)) return '…'
  return 0
}

function initial(item) {
  const title = titleOf(item).trim()
  return title ? title.slice(0, 1).toUpperCase() : '•'
}

function actionsOf(item) {
  const value = adapterValue('getActions', item, fieldOf(item, 'actions'))
  return Array.isArray(value) ? value : []
}

function actionLabel(action) {
  if (!action || typeof action !== 'object') return label('action', 'Action')
  return safeText(
    action.label || action.title || action.id || label('action', 'Action')
  )
}

function hasLink(item) {
  return Boolean(safeLink(adapterValue('getLink', item, fieldOf(item, 'link'))))
}

function linkOf(item) {
  return safeLink(adapterValue('getLink', item, fieldOf(item, 'link')))
}

function linkTarget(item) {
  return isExternalLink(linkOf(item)) ? '_blank' : undefined
}

function linkRel(item) {
  return isExternalLink(linkOf(item)) ? 'noopener noreferrer' : undefined
}

function linkAriaLabel(item) {
  const external = isExternalLink(linkOf(item))
  return label(
    external ? 'externalLink' : 'openLink',
    external ? `Open external link: ${titleOf(item)}` : `Open ${titleOf(item)}`,
    {
      item,
      title: titleOf(item),
      link: linkOf(item),
    }
  )
}

function matchesAriaLabel(count) {
  return label('matches', `${count} matching items`, { count })
}

function dragGhostLabel() {
  if (dragState.position === 'inside') return label('dropInside', 'Nest')
  if (dragState.position === 'before') return label('dropBefore', 'Before')
  if (dragState.position === 'after') return label('dropAfter', 'After')
  return label('dropMove', 'Move')
}

function levelAriaLabel(levelNum) {
  return label(
    'levelGroup',
    levelNum === 0 ? 'Multilevel accordion' : `Nested items, level ${levelNum}`,
    { level: levelNum }
  )
}

function buildAriaLabel(item) {
  const parts = [titleOf(item)]
  if (hasBranch(item)) {
    const count = childCount(item)
    parts.push(label('nestedItems', 'nested items', { count, item }))
    parts.push(
      isExpanded(item)
        ? label('expanded', 'expanded')
        : label('collapsed', 'collapsed')
    )
  }
  if (isDisabled(item)) parts.push(label('disabled', 'disabled'))
  if (config.value.selectable) {
    const state = selectionState(item)
    if (state.checked) parts.push(label('selected', 'selected'))
    else if (state.indeterminate) {
      parts.push(label('partiallySelected', 'partially selected'))
    }
  }
  return parts.join(', ')
}

function dragAriaLabel(item) {
  return label(
    'reorder',
    `Reorder ${titleOf(item)}. Press Space, then use arrow keys.`,
    { item, title: titleOf(item) }
  )
}

/** ------------------------------------------------------------------
 *  ID helpers
 *  ------------------------------------------------------------------ */
function getItemId(item) {
  if (item == null || typeof item !== 'object') return null
  const raw = adapterValue('getId', item, fieldOf(item, 'id'))
  if (raw != null && raw !== '') return String(raw)
  return getAutoItemId(item)
}

function getItemKey(item, index) {
  return getItemId(item) || `mva-index-${levelValue.value}-${index}`
}

function domId(kind, item) {
  const id = getItemId(item)
  if (id == null) return undefined
  const uid = safeText(rootUid).replace(/[^a-zA-Z0-9_-]/g, '') || 'root'
  return `mva-${uid}-${kind}-${encodeURIComponent(id)}`
}

function triggerId(item) {
  return domId('trigger', item)
}

function panelId(item) {
  return domId('panel', item)
}

/** Unique search-input id so external <label for> and tests can target it. */
function searchInputId() {
  const uid = safeText(rootUid).replace(/[^a-zA-Z0-9_-]/g, '') || 'root'
  return `mva-${uid}-search`
}

/** ------------------------------------------------------------------
 *  Open state
 *  ------------------------------------------------------------------ */
function isOpen(item) {
  const id = getItemId(item)
  return id != null && openSet.value.has(id)
}

/**
 * Open state used for rendering. During search, matched paths are expanded
 * temporarily without touching the user's persisted open set.
 */
function isExpanded(item) {
  if (!hasBranch(item)) return false
  if (isOpen(item)) return true
  const term = queryRef.value.trim()
  return (
    Boolean(term) &&
    config.value.expandOnSearch &&
    subtreeMatches(item, term)
  )
}

function itemClasses(item) {
  const id = getItemId(item)
  const selection = selectionState(item)
  return {
    'mva-item--open': isExpanded(item),
    'mva-item--branch': hasBranch(item),
    'mva-item--leaf': !hasBranch(item),
    'mva-item--linked': hasLink(item),
    'mva-item--disabled': isDisabled(item),
    'mva-item--loading': isLoading(item),
    'mva-item--selected': config.value.selectable && selection.checked,
    'mva-item--indeterminate': config.value.selectable && selection.indeterminate,
    'mva-item--dragging': dragState.active && dragState.id === id,
    'mva-item--grabbed': dragState.grabbedId === id,
    'mva-item--drop-before':
      dragState.active &&
      dragState.overId === id &&
      dragState.position === 'before',
    'mva-item--drop-after':
      dragState.active &&
      dragState.overId === id &&
      dragState.position === 'after',
    'mva-item--drop-inside':
      dragState.active &&
      dragState.overId === id &&
      dragState.position === 'inside',
  }
}

/**
 * Part class hook: `classes.item`, `classes.header`, etc. Nested levels
 * inherit the same map from the root config.
 */
function partClass(name) {
  const map = config.value.classes
  return map && map[name] ? map[name] : undefined
}

function itemStyle(item) {
  const tone = toneOf(item).trim()
  const custom = styleOf(item)
  if (!tone && !custom) return undefined
  return {
    ...(tone ? { '--mva-tone': tone } : {}),
    ...(custom || {}),
  }
}

function handleToggle(item) {
  if (isDisabled(item) || !hasBranch(item)) return
  const id = getItemId(item)
  if (id == null) return

  if (!isOpen(item) && canLoad(item)) {
    sharedApi.loadLazyItem(item)
  }

  if (isRootAccordion) {
    applyToggle(id, sourceItems.value, item, levelValue.value)
  } else {
    injected.toggle(id, sourceItems.value, item, levelValue.value)
  }
}

/**
 * Root-level toggle. Child instances call this through injection so the whole
 * tree shares one open set and v-model:open-ids stays coherent.
 */
function applyToggle(id, levelItems, item, level) {
  if (id == null) return

  const wasOpen = openSet.value.has(id)
  const next = new Set(openSet.value)

  if (wasOpen) {
    next.delete(id)
    collectDescendantIds(item).forEach((childId) => next.delete(childId))
  } else {
    if (!config.value.allowMultipleOpen) {
      for (const sibling of levelItems) {
        const siblingId = getItemId(sibling)
        if (siblingId == null || siblingId === id) continue
        next.delete(siblingId)
        collectDescendantIds(sibling).forEach((childId) => next.delete(childId))
      }
    }
    next.add(id)
  }

  openSet.value = next
  emit('update:open-ids', Array.from(next))
  emit('toggle', { item, isOpen: !wasOpen, level })
  announce(
    wasOpen
      ? label('itemCollapsed', `${titleOf(item)} collapsed`, {
          item,
          title: titleOf(item),
        })
      : label('itemExpanded', `${titleOf(item)} expanded`, {
          item,
          title: titleOf(item),
        })
  )
}

function collectDescendantIds(item, result = []) {
  for (const child of childItems(item)) {
    const childId = getItemId(child)
    if (childId != null) result.push(childId)
    collectDescendantIds(child, result)
  }
  return result
}

function collectTreeIds(items, result = new Set()) {
  for (const item of items) {
    const id = getItemId(item)
    if (id != null) result.add(id)
    collectTreeIds(childItems(item), result)
  }
  return result
}

function ensureOpen(id) {
  if (id == null || openSet.value.has(id)) return false
  const next = new Set(openSet.value)
  next.add(id)
  openSet.value = next
  emit('update:open-ids', Array.from(next))
  return true
}

function closeItem(id) {
  if (!isRootAccordion) return false
  const key = String(id)
  if (!openSet.value.has(key)) return false
  const next = new Set(openSet.value)
  next.delete(key)
  openSet.value = next
  emit('update:open-ids', Array.from(next))
  const item = findItemById(key)
  announce(
    item
      ? label('itemCollapsed', `${titleOf(item)} collapsed`, {
          item,
          title: titleOf(item),
        })
      : label('itemCollapsed', 'Branch collapsed')
  )
  return true
}

function openItem(id) {
  if (!isRootAccordion) return false
  const key = String(id)
  const item = findItemById(key)
  if (!item) return false
  if (canLoad(item)) sharedApi.loadLazyItem(item)
  const changed = ensureOpen(key)
  if (changed) {
    announce(
      label('itemExpanded', `${titleOf(item)} expanded`, {
        item,
        title: titleOf(item),
      })
    )
  }
  return true
}

function toggleItemById(id) {
  if (!isRootAccordion) return false
  const item = findItemById(String(id))
  if (!item) return false
  if (isOpen(item)) return closeItem(id)
  return openItem(id)
}

function setOpenIds(ids) {
  if (!isRootAccordion) return
  openSet.value = new Set(normalizeIds(ids))
  emit('update:open-ids', Array.from(openSet.value))
  announce(label('openUpdated', 'Open state updated'))
}

function expandAll() {
  if (!isRootAccordion) return
  const next = new Set(openSet.value)
  const walk = (items) => {
    for (const item of items) {
      if (hasBranch(item)) next.add(getItemId(item))
      walk(childItems(item))
    }
  }
  walk(treeRef.value)
  openSet.value = next
  emit('update:open-ids', Array.from(next))
  announce(label('allExpanded', 'All branches expanded'))
}

function collapseAll() {
  if (!isRootAccordion) return
  openSet.value = new Set()
  emit('update:open-ids', [])
  announce(label('allCollapsed', 'All branches collapsed'))
}

function findPathToItem(id, items = treeRef.value, path = []) {
  for (const item of items) {
    const itemId = getItemId(item)
    if (itemId === id) return path
    const kids = childItems(item)
    if (kids.length) {
      const found = findPathToItem(id, kids, [...path, itemId])
      if (found) return found
    }
  }
  return null
}

function expandTo(id) {
  if (!isRootAccordion) return false
  const key = String(id)
  const path = findPathToItem(key)
  if (!path) return false
  const next = new Set(openSet.value)
  path.forEach((ancestorId) => {
    if (ancestorId != null) next.add(ancestorId)
  })
  next.add(key)
  openSet.value = next
  emit('update:open-ids', Array.from(next))
  return true
}

/** ------------------------------------------------------------------
 *  Tree selection (tri-state, cascade)
 *  ------------------------------------------------------------------ */
function selectionState(item) {
  const id = getItemId(item)
  const direct = id != null && selectedSet.value.has(id)

  if (
    config.value.selectionMode === 'single' ||
    !config.value.cascadeSelection ||
    !hasChildren(item)
  ) {
    return { checked: direct, indeterminate: false }
  }

  const descendants = collectDescendantIds(item)
  if (!descendants.length) {
    return { checked: direct, indeterminate: false }
  }

  let selectedCount = 0
  for (const childId of descendants) {
    if (selectedSet.value.has(childId)) selectedCount += 1
  }

  const all = selectedCount === descendants.length
  return {
    checked: all,
    indeterminate: !all && (direct || selectedCount > 0),
  }
}

function selectionAria(item) {
  const state = selectionState(item)
  if (state.indeterminate) return 'mixed'
  return state.checked ? 'true' : 'false'
}

function selectionLabel(item) {
  const state = selectionState(item)
  const deselected = state.checked || state.indeterminate
  return label(
    deselected ? 'deselectItem' : 'selectItem',
    `${deselected ? 'Deselect' : 'Select'} ${titleOf(item)}`,
    { item, title: titleOf(item) }
  )
}

function setSubtreeSelected(item, checked, next) {
  const id = getItemId(item)
  if (id != null) {
    if (checked) next.add(id)
    else next.delete(id)
  }
  for (const child of childItems(item)) {
    setSubtreeSelected(child, checked, next)
  }
}

/**
 * Recompute parent ids: a parent is stored only when every direct child is
 * selected. Selected leaves therefore produce a clean tri-state tree.
 */
function normalizeAncestors(items, next) {
  for (const item of items) {
    const kids = childItems(item)
    if (!kids.length) continue
    normalizeAncestors(kids, next)
    const id = getItemId(item)
    if (id == null) continue
    const allChildrenSelected = kids.every((child) => {
      const childId = getItemId(child)
      return childId != null && next.has(childId)
    })
    if (allChildrenSelected) next.add(id)
    else next.delete(id)
  }
}

/**
 * Normalize any incoming id list. In cascade mode selecting a parent implies
 * selecting its descendants, which makes `v-model:selected-ids` predictable
 * even when the parent id is the only one supplied.
 */
function buildSelectionSet(ids, items = treeRef.value) {
  const input = new Set(normalizeIds(ids))
  if (config.value.selectionMode === 'single') {
    const first = input.values().next()
    return first.done ? new Set() : new Set([first.value])
  }
  if (!config.value.cascadeSelection) return input

  const expand = (item, inherited) => {
    const id = getItemId(item)
    const selected = inherited || (id != null && input.has(id))
    if (selected && id != null) input.add(id)
    for (const child of childItems(item)) expand(child, selected)
  }
  for (const item of items) expand(item, false)
  normalizeAncestors(items, input)
  return input
}

/**
 * Keep selection coherent after structural changes (add, remove, move,
 * lazy load, undo/redo). Emits a new array only when something changed.
 */
function syncSelection() {
  if (!isRootAccordion) return
  const next = buildSelectionSet([...selectedSet.value])
  if (sameSet(selectedSet.value, next)) return
  selectedSet.value = next
  emit('update:selected-ids', Array.from(next))
}

function toggleSelection(item, level) {
  if (!isRootAccordion || !config.value.selectable || isDisabled(item)) return
  const id = getItemId(item)
  if (id == null) return

  const state = selectionState(item)
  const next = new Set(selectedSet.value)
  const willSelect = !state.checked

  if (config.value.selectionMode === 'single') {
    next.clear()
    if (willSelect) next.add(id)
  } else if (config.value.cascadeSelection) {
    setSubtreeSelected(item, willSelect, next)
    normalizeAncestors(treeRef.value, next)
  } else if (willSelect) {
    next.add(id)
  } else {
    next.delete(id)
  }

  selectedSet.value = next
  emit('update:selected-ids', Array.from(next))
  emit('select', { item, selected: willSelect, level, ids: Array.from(next) })
  announce(
    willSelect
      ? label('itemSelected', `${titleOf(item)} selected`, {
          item,
          title: titleOf(item),
        })
      : label('itemDeselected', `${titleOf(item)} deselected`, {
          item,
          title: titleOf(item),
        })
  )
}

function setSelectedIds(ids) {
  if (!isRootAccordion) return
  selectedSet.value = buildSelectionSet(ids)
  emit('update:selected-ids', Array.from(selectedSet.value))
  announce(label('selectionUpdated', 'Selection updated'))
}

function selectAll() {
  if (!isRootAccordion) return
  selectedSet.value = buildSelectionSet(collectTreeIds(treeRef.value))
  emit('update:selected-ids', Array.from(selectedSet.value))
  announce(label('allSelected', 'All items selected'))
}

function clearSelection() {
  if (!isRootAccordion || selectedSet.value.size === 0) return
  selectedSet.value = new Set()
  emit('update:selected-ids', [])
  announce(label('selectionCleared', 'Selection cleared'))
}

/** ------------------------------------------------------------------
 *  Fuzzy search
 *  ------------------------------------------------------------------ */
function normalizeQuery(value) {
  return safeText(value).trim()
}

function fuzzyIndexes(text, query) {
  const haystack = safeText(text).toLowerCase()
  const needle = normalizeQuery(query).toLowerCase().replace(/\s+/g, '')
  if (!needle) return []
  if (!haystack) return null

  let from = 0
  const marks = []
  for (const char of needle) {
    const found = haystack.indexOf(char, from)
    if (found === -1) return null
    marks.push(found)
    from = found + 1
  }
  return marks
}

function matchesText(text, query) {
  const term = normalizeQuery(query)
  if (!term) return true
  const haystack = safeText(text).toLowerCase()
  if (haystack.includes(term.toLowerCase())) return true
  if (config.value.matchMode === 'contains') return false
  return fuzzyIndexes(haystack, term) !== null
}

/** Search the same values the adapter renders, plus any extra mapped fields. */
function searchValue(item, name) {
  switch (name) {
    case 'title':
      return titleOf(item)
    case 'description':
      return descriptionOf(item)
    case 'badge':
      return badgeOf(item)
    case 'meta':
      return metaOf(item)
    case 'status':
      return statusOf(item)
    case 'icon':
      return iconOf(item)
    default:
      return safeText(fieldOf(item, name))
  }
}

function textMatches(item, query) {
  if (typeof config.value.filterMethod === 'function') {
    try {
      return Boolean(config.value.filterMethod(item, query))
    } catch {
      return false
    }
  }
  return config.value.searchFields.some((name) =>
    matchesText(searchValue(item, name), query)
  )
}

function subtreeMatches(item, query) {
  const term = normalizeQuery(query)
  if (!term) return true
  if (isHidden(item)) return false
  if (textMatches(item, term)) return true
  return childItems(item).some((child) => subtreeMatches(child, term))
}

function countSelfMatches(items, query) {
  let count = 0
  for (const item of items) {
    if (isHidden(item)) continue
    if (textMatches(item, query)) count += 1
    count += countSelfMatches(childItems(item), query)
  }
  return count
}

function titleParts(item) {
  const text = titleOf(item)
  const term = normalizeQuery(queryRef.value)
  if (
    !searchActive.value ||
    !term ||
    !text ||
    !config.value.highlightMatches
  ) {
    return [{ text, hit: false }]
  }

  const lower = text.toLowerCase()
  const needle = term.toLowerCase()

  if (lower.includes(needle)) {
    const parts = []
    let from = 0
    let found = lower.indexOf(needle, from)
    while (found !== -1) {
      if (found > from) parts.push({ text: text.slice(from, found), hit: false })
      parts.push({ text: text.slice(found, found + needle.length), hit: true })
      from = found + needle.length
      found = lower.indexOf(needle, from)
    }
    if (from < text.length) parts.push({ text: text.slice(from), hit: false })
    return parts.length ? parts : [{ text, hit: false }]
  }

  if (config.value.matchMode === 'contains') return [{ text, hit: false }]

  const marks = fuzzyIndexes(text, term)
  if (!marks) return [{ text, hit: false }]

  const marked = new Set(marks)
  const parts = []
  for (let index = 0; index < text.length; index += 1) {
    const hit = marked.has(index)
    const previous = parts[parts.length - 1]
    if (previous && previous.hit === hit) previous.text += text[index]
    else parts.push({ text: text[index], hit })
  }
  return parts
}

function setQuery(value) {
  queryRef.value = safeText(value)
}

function clearQuery() {
  queryRef.value = ''
}

function onSearchInput(event) {
  setQuery(event.target.value)
}

function onSearchKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    clearQuery()
    return
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    nextTick(() => {
      visibleTriggers()[0]?.focus()
    })
  }
}

function searchSlotProps() {
  return {
    query: queryRef.value,
    setQuery,
    clear: clearQuery,
    count: totalMatches.value,
  }
}

/** ------------------------------------------------------------------
 *  Lazy loading
 *  ------------------------------------------------------------------ */
async function loadLazyItem(item) {
  if (!isRootAccordion || !canLoad(item)) return
  const id = getItemId(item)
  if (id == null || loadingSet.value.has(id)) return
  loadingSet.value = new Set(loadingSet.value).add(id)

  try {
    const loader = config.value.loadChildren
    const result = await loader(item)
    const children = Array.isArray(result)
      ? result
      : result && Array.isArray(result[config.value.fields.children])
        ? result[config.value.fields.children]
        : []

    const replaced = replaceChildrenById(treeRef.value, id, () => children)
    if (replaced.found) {
      treeRef.value = replaced.items
      notifyItemsChanged()
    }

    loadedSet.value = new Set(loadedSet.value).add(id)
    emit('load', { item, children })
    announce(
      label('itemLoaded', `${titleOf(item)} loaded with ${children.length} items`, {
        item,
        title: titleOf(item),
        count: children.length,
      })
    )
  } catch (error) {
    emit('load-error', { item, error })
    announce(
      label('itemLoadFailed', `Could not load ${titleOf(item)}`, {
        item,
        title: titleOf(item),
        error,
      })
    )
  } finally {
    const next = new Set(loadingSet.value)
    next.delete(id)
    loadingSet.value = next
  }
}

/** Forget which lazy items were loaded, allowing them to load again. */
function resetLazyState() {
  if (!isRootAccordion) return
  loadingSet.value = new Set()
  loadedSet.value = new Set()
}

/** ------------------------------------------------------------------
 *  Immutable tree helpers
 *  ------------------------------------------------------------------ */
function withChildItems(item, children) {
  return cloneItem(item, { [config.value.fields.children]: children })
}

function removeItemById(items, id) {
  let removed = null
  const next = []

  for (const item of items) {
    if (getItemId(item) === id) {
      removed = item
      continue
    }

    const kids = childItems(item)
    if (kids.length) {
      const nested = removeItemById(kids, id)
      if (nested.removed) {
        removed = nested.removed
        next.push(withChildItems(item, nested.items))
        continue
      }
    }

    next.push(item)
  }

  return removed ? { items: next, removed } : { items, removed: null }
}

function replaceChildrenById(items, parentId, updater) {
  let found = false
  const next = items.map((item) => {
    if (getItemId(item) === parentId) {
      found = true
      return withChildItems(item, updater(childItems(item)))
    }

    const kids = childItems(item)
    if (!kids.length) return item

    const nested = replaceChildrenById(kids, parentId, updater)
    if (!nested.found) return item

    found = true
    return withChildItems(item, nested.items)
  })

  return found ? { items: next, found: true } : { items, found: false }
}

function updateItemById(items, id, patch) {
  let found = false
  const next = items.map((item) => {
    if (getItemId(item) === id) {
      found = true
      return cloneItem(item, patch)
    }

    const kids = childItems(item)
    if (!kids.length) return item

    const nested = updateItemById(kids, id, patch)
    if (!nested.found) return item

    found = true
    return withChildItems(item, nested.items)
  })

  return found ? { items: next, found: true } : { items, found: false }
}

function findEntry(items, id, parentId = null, level = 0) {
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index]
    if (getItemId(item) === id) {
      return { item, parentId, index, level, siblings: items }
    }

    const kids = childItems(item)
    if (kids.length) {
      const found = findEntry(kids, id, getItemId(item), level + 1)
      if (found) return found
    }
  }
  return null
}

function findItemById(id, items = treeRef.value) {
  if (id == null) return null
  for (const item of items) {
    if (getItemId(item) === String(id)) return item
    const found = findItemById(id, childItems(item))
    if (found) return found
  }
  return null
}

function containsItemId(item, id) {
  if (getItemId(item) === id) return true
  return childItems(item).some((child) => containsItemId(child, id))
}

/**
 * Move `movedItem` relative to `targetId`.
 * Positions: before | after | inside. Never mutates the input tree.
 */
function performMove(movedItem, targetId, position) {
  if (!isRootAccordion || !movedItem || targetId == null) return false
  if (!['before', 'after', 'inside'].includes(position)) return false

  const movedId = getItemId(movedItem)
  if (movedId == null || movedId === targetId) return false
  if (containsItemId(movedItem, targetId)) return false

  const removal = removeItemById(treeRef.value, movedId)
  if (!removal.removed) return false

  let next

  if (position === 'inside') {
    const inserted = replaceChildrenById(removal.items, targetId, (kids) => [
      ...kids,
      removal.removed,
    ])
    if (!inserted.found) return false
    next = inserted.items
  } else {
    const entry = findEntry(removal.items, targetId)
    if (!entry) return false

    const insertAt = entry.index + (position === 'after' ? 1 : 0)
    const siblings = [...entry.siblings]
    siblings.splice(insertAt, 0, removal.removed)

    if (entry.parentId == null) {
      next = siblings
    } else {
      const inserted = replaceChildrenById(
        removal.items,
        entry.parentId,
        () => siblings
      )
      if (!inserted.found) return false
      next = inserted.items
    }
  }

  treeRef.value = next
  return true
}

function notifyItemsChanged() {
  if (!isRootAccordion) return
  pruneState()
  syncSelection()
  emit('update:items', treeRef.value)
}

function notifyHistory() {
  if (!isRootAccordion) return
  emit('history-change', {
    canUndo: canUndo.value,
    canRedo: canRedo.value,
    undoCount: undoStack.value.length,
    redoCount: redoStack.value.length,
  })
}

function recordSnapshot(snapshot) {
  if (!isRootAccordion || !undoStack || snapshot === treeRef.value) return
  const limit = Math.max(1, Number(props.historyLimit) || 50)
  undoStack.value.push(snapshot)
  if (undoStack.value.length > limit) undoStack.value.shift()
  redoStack.value = []
  notifyHistory()
}

function pruneState() {
  if (!isRootAccordion) return
  const ids = collectTreeIds(treeRef.value)
  const nextOpen = new Set([...openSet.value].filter((id) => ids.has(id)))
  const nextSelected = new Set(
    [...selectedSet.value].filter((id) => ids.has(id))
  )
  if (!sameSet(openSet.value, nextOpen)) {
    openSet.value = nextOpen
    emit('update:open-ids', Array.from(nextOpen))
  }
  if (!sameSet(selectedSet.value, nextSelected)) {
    selectedSet.value = nextSelected
    emit('update:selected-ids', Array.from(nextSelected))
  }
}

function undo() {
  if (!isRootAccordion || !undoStack.value.length) return false
  redoStack.value.push(treeRef.value)
  treeRef.value = undoStack.value.pop()
  notifyItemsChanged()
  notifyHistory()
  announce(label('undoDone', 'Undo complete'))
  return true
}

function redo() {
  if (!isRootAccordion || !redoStack.value.length) return false
  undoStack.value.push(treeRef.value)
  treeRef.value = redoStack.value.pop()
  notifyItemsChanged()
  notifyHistory()
  announce(label('redoDone', 'Redo complete'))
  return true
}

function clearHistory() {
  if (!isRootAccordion) return
  undoStack.value = []
  redoStack.value = []
  notifyHistory()
}

function addItem(item, parentId = null) {
  if (!isRootAccordion || !item || typeof item !== 'object') return null
  const before = treeRef.value
  let next

  if (parentId == null) {
    next = [...treeRef.value, item]
  } else {
    const inserted = replaceChildrenById(treeRef.value, String(parentId), (kids) => [
      ...kids,
      item,
    ])
    if (!inserted.found) return null
    next = inserted.items
  }

  treeRef.value = next
  recordSnapshot(before)
  notifyItemsChanged()

  if (parentId != null) ensureOpen(String(parentId))
  announce(
    label('itemAdded', `${titleOf(item)} added`, {
      item,
      title: titleOf(item),
    })
  )
  return item
}

function removeItem(id) {
  if (!isRootAccordion) return false
  const key = String(id)
  const before = treeRef.value
  const removed = removeItemById(before, key)
  if (!removed.removed) return false

  treeRef.value = removed.items
  recordSnapshot(before)
  notifyItemsChanged()
  announce(
    label('itemRemoved', `${titleOf(removed.removed)} removed`, {
      item: removed.removed,
      title: titleOf(removed.removed),
    })
  )
  return true
}

function updateItem(id, patch) {
  if (!isRootAccordion || !patch || typeof patch !== 'object') return false
  const before = treeRef.value
  const updated = updateItemById(before, String(id), patch)
  if (!updated.found) return false

  treeRef.value = updated.items
  recordSnapshot(before)
  notifyItemsChanged()
  announce(label('itemUpdated', 'Item updated'))
  return true
}

function replaceItems(items) {
  if (!isRootAccordion) return
  const before = treeRef.value
  treeRef.value = Array.isArray(items) ? items.slice() : []
  recordSnapshot(before)
  notifyItemsChanged()
  announce(label('treeReplaced', 'Tree replaced'))
}

function moveItem(id, targetId, position = 'inside') {
  if (!isRootAccordion) return false
  const item = findItemById(String(id))
  if (!item) return false

  const before = treeRef.value
  const moved = performMove(item, String(targetId), position)
  if (!moved) return false

  recordSnapshot(before)
  notifyItemsChanged()
  if (position === 'inside') ensureOpen(String(targetId))
  announce(
    label('itemMoved', `${titleOf(item)} moved`, {
      item,
      title: titleOf(item),
      targetId: String(targetId),
      position,
    })
  )
  emit('reorder', {
    item,
    targetId: String(targetId),
    position,
    mode: 'api',
    items: treeRef.value,
  })
  return true
}

/** ------------------------------------------------------------------
 *  Drag & drop — pointer, touch and keyboard, no external library
 *  ------------------------------------------------------------------ */
let activeDragCleanup = null

function canDrag(item) {
  return (
    config.value.dragEnabled &&
    !searchActive.value &&
    !isDisabled(item) &&
    !isLocked(item)
  )
}

function startDragFromPointer(event, item, level) {
  if (!isRootAccordion || !canDrag(item)) return
  if (event.button != null && event.button !== 0) return

  event.preventDefault()
  if (typeof event.currentTarget?.focus === 'function') {
    event.currentTarget.focus({ preventScroll: true })
  }

  const startX = event.clientX
  const startY = event.clientY
  let started = false

  const onMove = (pointerEvent) => {
    if (!started) {
      const distance = Math.hypot(
        pointerEvent.clientX - startX,
        pointerEvent.clientY - startY
      )
      if (distance < 4) return
      started = true
      beginPointerDrag(item, level, pointerEvent)
    }

    dragState.x = pointerEvent.clientX
    dragState.y = pointerEvent.clientY
    autoScroll(pointerEvent.clientY)
    updateDropTarget(pointerEvent.clientX, pointerEvent.clientY)
  }

  const cleanup = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onPointerUp)
    window.removeEventListener('pointercancel', onPointerCancel)
    window.removeEventListener('keydown', onPointerKey)
    window.removeEventListener('blur', onPointerCancel)
    activeDragCleanup = null
  }

  const finish = () => {
    cleanup()
    if (started) endPointerDrag()
  }

  const cancel = () => {
    cleanup()
    if (started) cancelPointerDrag()
  }

  const onPointerUp = () => finish()
  const onPointerCancel = () => cancel()
  const onPointerKey = (keyEvent) => {
    if (keyEvent.key === 'Escape') {
      keyEvent.preventDefault()
      cancel()
    }
  }

  activeDragCleanup = cleanup
  window.addEventListener('pointermove', onMove, { passive: false })
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerCancel)
  window.addEventListener('keydown', onPointerKey)
  window.addEventListener('blur', onPointerCancel)
}

function detachDragListeners() {
  if (typeof activeDragCleanup === 'function') {
    const cleanup = activeDragCleanup
    activeDragCleanup = null
    cleanup()
  }
}

function beginPointerDrag(item, level, event) {
  dragState.active = true
  dragState.id = getItemId(item)
  dragState.item = item
  dragState.level = level
  dragState.x = event.clientX
  dragState.y = event.clientY
  dragState.overId = null
  dragState.position = null
  lockBody()
  emit('drag-start', { item, level, mode: 'pointer' })
  announce(
    label('itemPickedUp', `Picked up ${titleOf(item)}`, {
      item,
      title: titleOf(item),
    })
  )
}

function updateDropTarget(x, y) {
  if (!dragState.active || typeof document === 'undefined') return

  const hit = document.elementFromPoint(x, y)
  const itemElement =
    hit && typeof hit.closest === 'function' ? hit.closest('.mva-item') : null

  if (
    !itemElement ||
    !wrapperRef.value ||
    !wrapperRef.value.contains(itemElement)
  ) {
    clearDropTarget()
    return
  }

  const targetId = itemElement.getAttribute('data-mva-id')
  if (
    !targetId ||
    targetId === dragState.id ||
    (dragState.item && containsItemId(dragState.item, targetId))
  ) {
    clearDropTarget()
    return
  }

  const header = itemElement.querySelector(':scope > .mva-header')
  if (!header) {
    clearDropTarget()
    return
  }

  const rect = header.getBoundingClientRect()
  const ratio = (y - rect.top) / Math.max(1, rect.height)

  let position
  if (ratio < 0.3) position = 'before'
  else if (ratio > 0.7) position = 'after'
  else if (config.value.dragInside) position = 'inside'
  else position = ratio < 0.5 ? 'before' : 'after'

  dragState.overId = targetId
  dragState.position = position

  if (position === 'inside') scheduleAutoExpand(targetId)
  else clearAutoExpand()
}

function clearDropTarget() {
  dragState.overId = null
  dragState.position = null
  clearAutoExpand()
}

function scheduleAutoExpand(targetId) {
  const delay = Number(config.value.dragAutoExpand) || 0
  if (delay <= 0 || autoExpandTargetId === targetId) return

  clearAutoExpand()
  const target = findItemById(targetId)
  if (!target || !hasBranch(target) || isOpen(target)) return

  autoExpandTargetId = targetId
  autoExpandTimer = setTimeout(() => {
    autoExpandTimer = null
    if (
      dragState.active &&
      dragState.overId === targetId &&
      dragState.position === 'inside'
    ) {
      ensureOpen(targetId)
    }
  }, Math.max(180, delay))
}

function clearAutoExpand() {
  if (autoExpandTimer) clearTimeout(autoExpandTimer)
  autoExpandTimer = null
  autoExpandTargetId = null
}

function endPointerDrag() {
  const movedItem = dragState.item
  const targetId = dragState.overId
  const position = dragState.position
  const sourceId = dragState.id

  clearAutoExpand()

  if (!movedItem || !targetId || !position || targetId === sourceId) {
    resetDragState()
    announce(label('moveCancelled', 'Move cancelled'))
    if (movedItem) {
      emit('drag-end', {
        item: movedItem,
        targetId: null,
        position: null,
        moved: false,
        mode: 'pointer',
      })
    }
    return
  }

  const before = treeRef.value
  const moved = performMove(movedItem, targetId, position)

  if (moved) {
    recordSnapshot(before)
    notifyItemsChanged()
    if (position === 'inside') ensureOpen(targetId)
    const target = findItemById(targetId)
    const targetTitle = target ? titleOf(target) : ''
    const messageKey =
      position === 'inside'
        ? 'itemMovedInside'
        : position === 'before'
          ? 'itemMovedBefore'
          : 'itemMovedAfter'
    const fallback =
      position === 'inside'
        ? `${titleOf(movedItem)} moved inside ${targetTitle}`
        : `${titleOf(movedItem)} moved ${position} ${targetTitle}`
    announce(
      label(messageKey, fallback, {
        item: movedItem,
        title: titleOf(movedItem),
        target: targetTitle,
      })
    )
    emit('reorder', {
      item: movedItem,
      targetId,
      position,
      mode: 'pointer',
      items: treeRef.value,
    })
  } else {
    announce(label('moveCancelled', 'Move cancelled'))
  }

  emit('drag-end', {
    item: movedItem,
    targetId,
    position,
    moved,
    mode: 'pointer',
  })

  resetDragState()
}

function cancelPointerDrag() {
  const item = dragState.item
  resetDragState()
  announce(label('moveCancelled', 'Move cancelled'))
  if (item) {
    emit('drag-end', {
      item,
      targetId: null,
      position: null,
      moved: false,
      mode: 'pointer',
    })
  }
}

function resetDragState() {
  detachDragListeners()
  clearAutoExpand()
  dragState.active = false
  dragState.id = null
  dragState.item = null
  dragState.overId = null
  dragState.position = null
  dragState.x = 0
  dragState.y = 0
  unlockBody()
}

function lockBody() {
  if (typeof document === 'undefined') return
  bodyPreviousUserSelect = document.body.style.userSelect
  bodyPreviousCursor = document.body.style.cursor
  document.body.style.userSelect = 'none'
  document.body.style.cursor = 'grabbing'
}

function unlockBody() {
  if (typeof document === 'undefined') return
  document.body.style.userSelect = bodyPreviousUserSelect
  document.body.style.cursor = bodyPreviousCursor
}

function autoScroll(y) {
  if (typeof window === 'undefined') return
  const edge = 64
  if (y < edge) window.scrollBy(0, -14)
  else if (y > window.innerHeight - edge) window.scrollBy(0, 14)
}

function onDragHandleKeydown(event, item, level) {
  if (!isRootAccordion || !config.value.dragEnabled) return

  const id = getItemId(item)
  const grabbed = dragState.grabbedId === id

  if (!grabbed) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      dragState.grabbedId = id
      announce(
        label(
          'itemGrabbed',
          `${titleOf(item)} grabbed. Use arrow keys to move, Space to drop, Escape to cancel.`,
          { item, title: titleOf(item) }
        )
      )
      emit('drag-start', { item, level, mode: 'keyboard' })
    }
    return
  }

  if (event.key === ' ' || event.key === 'Enter' || event.key === 'Escape') {
    event.preventDefault()
    const cancelled = event.key === 'Escape'
    dragState.grabbedId = null
    announce(
      cancelled
        ? label('moveCancelled', 'Move cancelled')
        : label('itemDropped', `${titleOf(item)} dropped`, {
            item,
            title: titleOf(item),
          })
    )
    emit('drag-end', {
      item,
      moved: !cancelled,
      mode: 'keyboard',
      cancelled,
    })
    return
  }

  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
    return
  }

  event.preventDefault()
  moveByKeyboard(item, event.key)
}

function moveByKeyboard(item, key) {
  const id = getItemId(item)
  const entry = findEntry(treeRef.value, id)
  if (!entry) return

  let targetId = null
  let position = null
  let message = ''

  if (key === 'ArrowUp') {
    const previous = entry.siblings[entry.index - 1]
    if (!previous) {
      announce(label('alreadyTop', 'Already at the top of this level'))
      return
    }
    targetId = getItemId(previous)
    position = 'before'
    message = label('movedAbove', `Moved above ${titleOf(previous)}`, {
      item,
      target: titleOf(previous),
    })
  } else if (key === 'ArrowDown') {
    const next = entry.siblings[entry.index + 1]
    if (!next) {
      announce(label('alreadyBottom', 'Already at the bottom of this level'))
      return
    }
    targetId = getItemId(next)
    position = 'after'
    message = label('movedBelow', `Moved below ${titleOf(next)}`, {
      item,
      target: titleOf(next),
    })
  } else if (key === 'ArrowRight') {
    const previous = entry.siblings[entry.index - 1]
    if (!previous) {
      announce(
        label('noPreviousSibling', 'No previous sibling to nest inside')
      )
      return
    }
    targetId = getItemId(previous)
    position = 'inside'
    message = label('nestedInside', `Nested inside ${titleOf(previous)}`, {
      item,
      target: titleOf(previous),
    })
  } else if (key === 'ArrowLeft') {
    if (entry.parentId == null) {
      announce(label('alreadyRoot', 'Already at the root level'))
      return
    }
    targetId = entry.parentId
    position = 'after'
    const parent = findItemById(entry.parentId)
    message = label(
      'movedOut',
      `Moved out, after ${parent ? titleOf(parent) : ''}`,
      { item, target: parent ? titleOf(parent) : '' }
    )
  }

  if (targetId == null || !position) return

  const before = treeRef.value
  const moved = performMove(item, targetId, position)
  if (!moved) {
    announce(label('moveImpossible', 'Move not possible'))
    return
  }

  recordSnapshot(before)
  notifyItemsChanged()
  if (position === 'inside') ensureOpen(targetId)
  announce(message)
  emit('reorder', {
    item,
    targetId,
    position,
    mode: 'keyboard',
    items: treeRef.value,
  })
}

/** ------------------------------------------------------------------
 *  Keyboard navigation
 *  ------------------------------------------------------------------ */
function visibleTriggers() {
  if (!wrapperRef.value) return []
  return Array.from(wrapperRef.value.querySelectorAll('.mva-trigger'))
}

function focusRelative(direction, trigger) {
  const triggers = visibleTriggers()
  if (!triggers.length) return

  const index = triggers.indexOf(trigger)
  if (index === -1) return

  const nextIndex =
    direction === 'next'
      ? (index + 1) % triggers.length
      : direction === 'prev'
        ? (index - 1 + triggers.length) % triggers.length
        : direction === 'first'
          ? 0
          : triggers.length - 1

  triggers[nextIndex]?.focus()
}

function focusFirstChild(trigger) {
  const itemElement = trigger.closest('.mva-item')
  const firstChild = itemElement?.querySelector('.mva-panel .mva-trigger')
  if (firstChild) firstChild.focus()
}

function focusParent(trigger) {
  const itemElement = trigger.closest('.mva-item')
  const panel = itemElement?.closest('.mva-panel')
  const parentItem = panel?.closest('.mva-item')
  const parentTrigger = parentItem?.querySelector(
    ':scope > .mva-header .mva-trigger'
  )
  if (parentTrigger) parentTrigger.focus()
}

function onKeydown(event, item) {
  if (event.altKey || event.ctrlKey || event.metaKey) return

  const trigger = event.currentTarget
  const branch = hasBranch(item)
  const keys = [
    'Enter',
    ' ',
    'ArrowDown',
    'ArrowUp',
    'ArrowRight',
    'ArrowLeft',
    'Home',
    'End',
  ]
  if (!keys.includes(event.key)) return

  event.preventDefault()

  if (event.key === 'Enter' || event.key === ' ') {
    if (branch) handleToggle(item)
    return
  }

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    const direction = event.key === 'ArrowDown' ? 'next' : 'prev'
    if (!isRootAccordion) injected.navigate(direction, trigger)
    else focusRelative(direction, trigger)
    return
  }

  if (event.key === 'Home' || event.key === 'End') {
    const direction = event.key === 'Home' ? 'first' : 'last'
    if (!isRootAccordion) injected.navigate(direction, trigger)
    else focusRelative(direction, trigger)
    return
  }

  if (event.key === 'ArrowRight') {
    if (!branch) return
    const open = isOpen(item)
    if (!open) handleToggle(item)
    nextTick(() => focusFirstChild(trigger))
    return
  }

  if (event.key === 'ArrowLeft') {
    if (branch && isOpen(item)) {
      handleToggle(item)
      return
    }
    focusParent(trigger)
  }
}

function onRootKeydown(event) {
  if (!isRootAccordion) return
  const modifier = event.ctrlKey || event.metaKey
  if (!modifier) return

  const target = event.target
  const tag = target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return

  const key = event.key.toLowerCase()
  if (key === 'z') {
    event.preventDefault()
    if (event.shiftKey) redo()
    else undo()
  } else if (key === 'y') {
    event.preventDefault()
    redo()
  }
}

/** ------------------------------------------------------------------
 *  Panel height transition hooks
 *  ------------------------------------------------------------------ */
function onPanelBeforeEnter(element) {
  element.style.overflow = 'hidden'
  element.style.height = '0px'
  element.style.opacity = '0'
}

function onPanelEnter(element) {
  void element.offsetHeight
  element.style.height = `${element.scrollHeight}px`
  element.style.opacity = '1'
}

function onPanelAfterEnter(element) {
  element.style.height = 'auto'
  element.style.overflow = ''
  element.style.opacity = ''
}

function onPanelLeave(element) {
  element.style.overflow = 'hidden'
  element.style.height = `${element.scrollHeight}px`
  element.style.opacity = '1'
  void element.offsetHeight
  element.style.height = '0px'
  element.style.opacity = '0'
}

function onPanelAfterLeave(element) {
  element.style.height = ''
  element.style.overflow = ''
  element.style.opacity = ''
}

/** ------------------------------------------------------------------
 *  Slot props
 *  ------------------------------------------------------------------ */
function headerSlotProps(item) {
  const selection = selectionState(item)
  return {
    item,
    id: getItemId(item),
    level: levelValue.value,
    isOpen: isExpanded(item),
    toggle: () => handleToggle(item),
    hasChildren: hasBranch(item),
    childCount: childCount(item),
    selectable: config.value.selectable,
    selected: selection.checked,
    indeterminate: selection.indeterminate,
    disabled: isDisabled(item),
    actions: actionsOf(item),
    runAction: (action) => sharedApi.runAction(action, item, levelValue.value),
    canDrag: canDrag(item),
  }
}

function footerSlotProps(item) {
  return {
    item,
    level: levelValue.value,
    isOpen: isExpanded(item),
    hasChildren: hasBranch(item),
    childCount: childCount(item),
    children: childItems(item),
  }
}

/** ------------------------------------------------------------------
 *  Announcer and persistence
 *  ------------------------------------------------------------------ */
function announce(message) {
  if (!isRootAccordion) return
  const text = safeText(message)
  if (!text) return
  liveMessage.value = text
  if (announceTimer) clearTimeout(announceTimer)
  announceTimer = setTimeout(() => {
    liveMessage.value = ''
  }, 2400)
}

function storageKey() {
  return `nested-vue-accordion:${props.persistKey}`
}

function savePersistedState() {
  if (!isRootAccordion || !props.persistKey || !persistReady) return
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      storageKey(),
      JSON.stringify({
        openIds: Array.from(openSet.value),
        selectedIds: Array.from(selectedSet.value),
      })
    )
  } catch {
    // Storage can be unavailable (private mode, quota, embedded webviews).
  }
}

function clearPersistedState() {
  if (!isRootAccordion || !props.persistKey || typeof window === 'undefined') {
    return
  }
  try {
    window.localStorage.removeItem(storageKey())
    announce(label('persistedCleared', 'Persisted state cleared'))
  } catch {
    // Ignore storage failures.
  }
}

/** Apply a stored snapshot without emitting duplicates when nothing changed. */
function applyPersistedState(state, { announceSync = false } = {}) {
  if (!state) return false
  const nextOpen = new Set(normalizeIds(state.openIds))
  const nextSelected = buildSelectionSet(state.selectedIds)
  let changed = false

  if (!sameSet(openSet.value, nextOpen)) {
    openSet.value = nextOpen
    emit('update:open-ids', Array.from(nextOpen))
    changed = true
  }
  if (!sameSet(selectedSet.value, nextSelected)) {
    selectedSet.value = nextSelected
    emit('update:selected-ids', Array.from(nextSelected))
    changed = true
  }
  pruneState()
  syncSelection()
  if (changed && announceSync) {
    announce(label('syncedOtherTab', 'State synced from another tab'))
  }
  return changed
}

function onStorage(event) {
  if (!isRootAccordion || !props.persistKey) return
  if (event.key !== storageKey() || !event.newValue) return
  try {
    const parsed = JSON.parse(event.newValue)
    applyPersistedState(parsed, { announceSync: true })
  } catch {
    // Ignore malformed external writes.
  }
}

/** Development-only guard against ambiguous trees. */
function warnDuplicateIds() {
  // `process` is not defined in a plain browser UMD build; guard before use.
  if (
    typeof process !== 'undefined' &&
    process.env &&
    process.env.NODE_ENV === 'production'
  ) {
    return
  }
  const seen = new Set()
  const duplicates = new Set()
  const walk = (items) => {
    for (const item of items) {
      const id = getItemId(item)
      if (id != null) {
        if (seen.has(id)) duplicates.add(id)
        else seen.add(id)
      }
      walk(childItems(item))
    }
  }
  walk(treeRef.value)
  if (duplicates.size) {
    console.warn(
      `[MultilevelAccordion] Duplicate item ids: ${[
        ...duplicates,
      ].join(', ')}. Give every item a unique id — open, selected and drag state rely on it.`
    )
  }
}

onMounted(() => {
  if (!isRootAccordion) return
  const stored = readPersistedState(props.persistKey)
  persistReady = true
  if (stored) {
    applyPersistedState(stored)
  } else if (
    !sameSet(selectedSet.value, new Set(normalizeIds(props.selectedIds)))
  ) {
    // Initial cascade may have expanded parent ids into their descendants.
    // Tell a controlled parent about the normalised set so its own state and
    // chips/checkboxes never disagree with what the tree renders.
    emit('update:selected-ids', Array.from(selectedSet.value))
  }
  savePersistedState()
  if (props.persistKey && typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage)
  }
  warnDuplicateIds()
})

onBeforeUnmount(() => {
  if (!isRootAccordion) return
  resetDragState()
  dragState.grabbedId = null
  if (announceTimer) clearTimeout(announceTimer)
  if (props.persistKey && typeof window !== 'undefined') {
    window.removeEventListener('storage', onStorage)
  }
})

/** ------------------------------------------------------------------
 *  Imperative API helpers
 *  ------------------------------------------------------------------ */
function itemElement(id) {
  if (!wrapperRef.value) return null
  return (
    Array.from(wrapperRef.value.querySelectorAll('.mva-item')).find(
      (element) => element.getAttribute('data-mva-id') === String(id)
    ) || null
  )
}

function scrollToItem(id, options = {}) {
  if (!isRootAccordion) return false
  const element = itemElement(id)
  if (!element) return false
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
    ...options,
  })
  return true
}

function focusItem(id) {
  if (!isRootAccordion) return false
  const key = String(id)
  if (!expandTo(key)) return false
  nextTick(() => {
    const element = itemElement(key)
    const trigger = element?.querySelector('.mva-header .mva-trigger')
    if (trigger && typeof trigger.focus === 'function') trigger.focus()
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
  return true
}

function getStats(items = treeRef.value, depth = 1) {
  let count = 0
  let maxDepth = depth
  for (const item of items) {
    count += 1
    const kids = childItems(item)
    if (kids.length) {
      const childStats = getStats(kids, depth + 1)
      count += childStats.count
      maxDepth = Math.max(maxDepth, childStats.depth)
    }
  }
  return { count, depth: maxDepth }
}

function getState() {
  return {
    openIds: Array.from(openSet.value),
    selectedIds: Array.from(selectedSet.value),
    query: queryRef.value,
    canUndo: canUndo.value,
    canRedo: canRedo.value,
  }
}

function getTree() {
  return treeRef.value
}

function getItemById(id) {
  return isRootAccordion ? findItemById(String(id)) : null
}

/** ------------------------------------------------------------------
 *  Shared API handed to every recursive level
 *  ------------------------------------------------------------------ */
const sharedApi = isRootAccordion
  ? {
      startDragFromPointer,
      onDragHandleKeydown,
      toggleSelection,
      loadLazyItem,
      runAction,
      announce,
    }
  : injected.api

function runAction(action, item, level) {
  if (!isRootAccordion || !action || typeof action !== 'object') return
  if (action.disabled) return
  emit('action', { action, item, level })
  announce(
    label('actionDone', `${actionLabel(action)} on ${titleOf(item)}`, {
      action: actionLabel(action),
      actionId: action.id,
      item,
      title: titleOf(item),
    })
  )
}

/** ------------------------------------------------------------------
 *  Provide the single source of truth to every nested level
 *  ------------------------------------------------------------------ */
if (isRootAccordion) {
  provide(MVA_STATE_KEY, {
    openSet,
    selectedSet,
    query: queryRef,
    tree: treeRef,
    loadingSet,
    loadedSet,
    liveMessage,
    dragState,
    config,
    api: sharedApi,
    toggle: applyToggle,
    navigate: focusRelative,
  })
}

/** ------------------------------------------------------------------
 *  Public imperative surface
 *  ------------------------------------------------------------------ */
defineExpose({
  // Open state
  open: openItem,
  close: closeItem,
  toggle: toggleItemById,
  openPath: expandTo,
  setOpenIds,
  expandAll,
  collapseAll,
  getOpenIds: () => Array.from(openSet.value),
  // Search
  search: setQuery,
  setQuery,
  clearQuery,
  // Selection
  select: setSelectedIds,
  setSelectedIds,
  selectAll,
  clearSelection,
  getSelectedIds: () => Array.from(selectedSet.value),
  // Tree CRUD + history
  getTree,
  getItem: getItemById,
  addItem,
  removeItem,
  updateItem,
  replaceItems,
  moveItem,
  undo,
  redo,
  clearHistory,
  canUndo,
  canRedo,
  getStats,
  getState,
  // Navigation + storage
  focusItem,
  scrollToItem,
  clearPersistedState,
  resetLazyState,
})

/** ------------------------------------------------------------------
 *  Small utilities
 *  ------------------------------------------------------------------ */
function normalizeIds(value) {
  const source =
    value instanceof Set ? Array.from(value) : Array.isArray(value) ? value : []
  return source
    .filter((id) => id != null && id !== '')
    .map((id) => String(id))
}

function sameSet(a, b) {
  if (a.size !== b.size) return false
  for (const value of a) {
    if (!b.has(value)) return false
  }
  return true
}
</script>

<style scoped src="./multilevel-accordion.css"></style>
