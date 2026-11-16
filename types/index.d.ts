/**
 * Type definitions for `nested-vue-accordion` v2.
 *
 * The component is schema-agnostic: every known field is optional and an
 * adapter/field map can point at any data shape. `AccordionItem` therefore has
 * an index signature so your own item types assign without casts.
 */
import type { App, DefineComponent, Plugin } from 'vue'

export type AccordionId = string | number

export interface AccordionAction {
  id?: string
  label?: string
  title?: string
  icon?: string
  danger?: boolean
  disabled?: boolean
  [key: string]: unknown
}

export interface AccordionItem {
  id?: AccordionId | null
  title?: string | number | null
  description?: string | number | null
  badge?: string | number | null
  meta?: string | number | null
  icon?: string | null
  image?: string | null
  link?: string | null
  children?: AccordionItem[]
  status?: string | null
  actions?: AccordionAction[]
  disabled?: boolean
  hidden?: boolean
  locked?: boolean
  lazy?: boolean
  childCount?: number | string | null
  tone?: string | null
  layout?: 'row' | 'grid' | null
  className?: string | string[] | Record<string, boolean> | null
  style?: Record<string, string | number> | null
  [key: string]: unknown
}

export type LayoutMode = 'row' | 'grid'
export type Variant = 'default' | 'minimal' | 'bordered' | 'glass' | 'unstyled'
export type Size = 'sm' | 'md' | 'lg'
export type Indicator = 'chevron' | 'plus'
export type MatchMode = 'fuzzy' | 'contains'
export type SelectionMode = 'single' | 'multiple'
export type AnimationMode = 'height' | 'none'
export type DropPosition = 'before' | 'after' | 'inside'

export interface AccordionFields {
  id?: string
  title?: string
  description?: string
  badge?: string
  icon?: string
  image?: string
  link?: string
  children?: string
  status?: string
  meta?: string
  actions?: string
  disabled?: string
  hidden?: string
  locked?: string
  lazy?: string
  tone?: string
  childCount?: string
  layout?: string
  className?: string
  style?: string
}

/**
 * Function adapter for schemas that need computed or renamed values.
 * Any accessor may be omitted; missing accessors fall back to `fields`.
 * `children` stays structural through `fields.children`.
 */
export interface AccordionAdapter {
  getId?: (item: AccordionItem) => AccordionId | null | undefined
  getTitle?: (item: AccordionItem) => unknown
  getDescription?: (item: AccordionItem) => unknown
  getBadge?: (item: AccordionItem) => unknown
  getMeta?: (item: AccordionItem) => unknown
  getIcon?: (item: AccordionItem) => unknown
  getImage?: (item: AccordionItem) => unknown
  getLink?: (item: AccordionItem) => unknown
  getStatus?: (item: AccordionItem) => unknown
  getActions?: (item: AccordionItem) => AccordionAction[] | null | undefined
  isDisabled?: (item: AccordionItem) => boolean
  isHidden?: (item: AccordionItem) => boolean
  isLocked?: (item: AccordionItem) => boolean
  isLazy?: (item: AccordionItem) => boolean
  getChildCount?: (item: AccordionItem) => number | string | null | undefined
  getTone?: (item: AccordionItem) => unknown
  getLayout?: (item: AccordionItem) => 'row' | 'grid' | null | undefined
  getClass?: (
    item: AccordionItem
  ) => string | string[] | Record<string, boolean> | null | undefined
  getStyle?: (item: AccordionItem) => Record<string, unknown> | null | undefined
}

export interface LabelContext {
  item?: AccordionItem
  title?: string
  level?: number
  count?: number | string
  target?: string
  action?: string
  actionId?: string
  link?: string
  error?: unknown
  [key: string]: unknown
}

export type LabelValue = string | ((context: LabelContext) => string)

export interface AccordionLabels {
  searchPlaceholder?: LabelValue
  searchAriaLabel?: LabelValue
  clearSearch?: LabelValue
  emptyTitle?: LabelValue
  emptyHint?: LabelValue
  matches?: LabelValue
  loadChildren?: LabelValue
  loadingChildren?: LabelValue
  selected?: LabelValue
  partiallySelected?: LabelValue
  expanded?: LabelValue
  collapsed?: LabelValue
  disabled?: LabelValue
  action?: LabelValue
  nestedItems?: LabelValue
  levelGroup?: LabelValue
  selectItem?: LabelValue
  deselectItem?: LabelValue
  externalLink?: LabelValue
  openLink?: LabelValue
  reorder?: LabelValue
  dropInside?: LabelValue
  dropBefore?: LabelValue
  dropAfter?: LabelValue
  dropMove?: LabelValue
  itemExpanded?: LabelValue
  itemCollapsed?: LabelValue
  itemSelected?: LabelValue
  itemDeselected?: LabelValue
  itemAdded?: LabelValue
  itemRemoved?: LabelValue
  itemUpdated?: LabelValue
  treeReplaced?: LabelValue
  itemMoved?: LabelValue
  itemMovedInside?: LabelValue
  itemMovedBefore?: LabelValue
  itemMovedAfter?: LabelValue
  itemPickedUp?: LabelValue
  itemGrabbed?: LabelValue
  itemDropped?: LabelValue
  moveCancelled?: LabelValue
  moveImpossible?: LabelValue
  alreadyTop?: LabelValue
  alreadyBottom?: LabelValue
  alreadyRoot?: LabelValue
  noPreviousSibling?: LabelValue
  movedAbove?: LabelValue
  movedBelow?: LabelValue
  nestedInside?: LabelValue
  movedOut?: LabelValue
  undoDone?: LabelValue
  redoDone?: LabelValue
  openUpdated?: LabelValue
  allExpanded?: LabelValue
  allCollapsed?: LabelValue
  selectionUpdated?: LabelValue
  allSelected?: LabelValue
  selectionCleared?: LabelValue
  itemLoaded?: LabelValue
  itemLoadFailed?: LabelValue
  actionDone?: LabelValue
  persistedCleared?: LabelValue
  syncedOtherTab?: LabelValue
  [key: string]: LabelValue | undefined
}

export type AccordionClassValue =
  | string
  | string[]
  | Record<string, boolean>
  | null
  | undefined

export interface AccordionClasses {
  root?: AccordionClassValue
  search?: AccordionClassValue
  searchIcon?: AccordionClassValue
  searchInput?: AccordionClassValue
  searchCount?: AccordionClassValue
  searchClear?: AccordionClassValue
  empty?: AccordionClassValue
  item?: AccordionClassValue
  header?: AccordionClassValue
  check?: AccordionClassValue
  dragHandle?: AccordionClassValue
  trigger?: AccordionClassValue
  indicator?: AccordionClassValue
  leaf?: AccordionClassValue
  slot?: AccordionClassValue
  icon?: AccordionClassValue
  avatar?: AccordionClassValue
  heading?: AccordionClassValue
  titleRow?: AccordionClassValue
  title?: AccordionClassValue
  subtitle?: AccordionClassValue
  status?: AccordionClassValue
  badge?: AccordionClassValue
  meta?: AccordionClassValue
  count?: AccordionClassValue
  actions?: AccordionClassValue
  action?: AccordionClassValue
  link?: AccordionClassValue
  panel?: AccordionClassValue
  panelInner?: AccordionClassValue
  loading?: AccordionClassValue
  loadButton?: AccordionClassValue
  dragGhost?: AccordionClassValue
  [key: string]: AccordionClassValue
}

export interface AccordionProps {
  items: AccordionItem[]
  level?: number
  /** Internal recursion flag; leave it alone in application code. */
  nested?: boolean
  allowMultipleOpen?: boolean
  openIds?: AccordionId[]
  autoId?: boolean
  ariaLabel?: string
  layout?: LayoutMode
  gridCols?: string
  fields?: AccordionFields
  adapter?: AccordionAdapter
  classes?: AccordionClasses
  labels?: AccordionLabels
  variant?: Variant
  size?: Size
  tone?: string
  indicator?: Indicator
  showConnectors?: boolean
  showCounts?: boolean
  showAvatars?: boolean
  searchable?: boolean
  query?: string
  searchPlaceholder?: string
  searchAriaLabel?: string
  searchFields?: string[]
  matchMode?: MatchMode
  expandOnSearch?: boolean
  highlightMatches?: boolean
  filterMethod?: ((item: AccordionItem, query: string) => boolean) | null
  emptyText?: string
  selectable?: boolean
  selectionMode?: SelectionMode
  selectedIds?: AccordionId[]
  cascadeSelection?: boolean
  dragEnabled?: boolean
  dragAutoExpand?: number
  dragInside?: boolean
  persistKey?: string
  historyLimit?: number
  loadChildren?:
    | ((item: AccordionItem) => AccordionItem[] | Promise<AccordionItem[]>)
    | null
  animation?: AnimationMode
  duration?: number
}

export interface TogglePayload {
  item: AccordionItem
  isOpen: boolean
  level: number
}

export interface SelectPayload {
  item: AccordionItem
  selected: boolean
  level: number
  ids: string[]
}

export interface ReorderPayload {
  item: AccordionItem
  targetId: string
  position: DropPosition
  mode: 'pointer' | 'keyboard' | 'api'
  items: AccordionItem[]
}

export interface DragStartPayload {
  item: AccordionItem
  level: number
  mode: 'pointer' | 'keyboard'
}

export interface DragEndPayload {
  item: AccordionItem
  targetId?: string | null
  position?: DropPosition | null
  moved: boolean
  mode: 'pointer' | 'keyboard'
  cancelled?: boolean
}

export interface ActionPayload {
  action: AccordionAction
  item: AccordionItem
  level: number
}

export interface SearchPayload {
  query: string
  matches: number
}

export interface LoadPayload {
  item: AccordionItem
  children: AccordionItem[]
}

export interface LoadErrorPayload {
  item: AccordionItem
  error: unknown
}

export interface HistoryState {
  canUndo: boolean
  canRedo: boolean
  undoCount: number
  redoCount: number
}

export interface AccordionStats {
  /** Total number of nodes in the tree. */
  count: number
  /** Deepest level, where a flat list is 1. */
  depth: number
}

export interface AccordionState {
  openIds: string[]
  selectedIds: string[]
  query: string
  canUndo: boolean
  canRedo: boolean
}

/** Methods available through a template ref. */
export interface AccordionExposed {
  open(id: AccordionId): boolean
  close(id: AccordionId): boolean
  toggle(id: AccordionId): boolean
  openPath(id: AccordionId): boolean
  setOpenIds(ids: AccordionId[]): void
  expandAll(): void
  collapseAll(): void
  getOpenIds(): string[]
  search(query: string): void
  setQuery(query: string): void
  clearQuery(): void
  select(ids: AccordionId[]): void
  setSelectedIds(ids: AccordionId[]): void
  selectAll(): void
  clearSelection(): void
  getSelectedIds(): string[]
  getTree(): AccordionItem[]
  getItem(id: AccordionId): AccordionItem | null
  addItem(item: AccordionItem, parentId?: AccordionId | null): AccordionItem | null
  removeItem(id: AccordionId): boolean
  updateItem(id: AccordionId, patch: Partial<AccordionItem>): boolean
  replaceItems(items: AccordionItem[]): void
  moveItem(
    id: AccordionId,
    targetId: AccordionId,
    position?: DropPosition
  ): boolean
  undo(): boolean
  redo(): boolean
  clearHistory(): void
  getStats(items?: AccordionItem[]): AccordionStats
  getState(): AccordionState
  focusItem(id: AccordionId): boolean
  scrollToItem(id: AccordionId, options?: ScrollIntoViewOptions): boolean
  clearPersistedState(): void
  resetLazyState(): void
  /** Reactive booleans exposed by Vue. */
  readonly canUndo: boolean
  readonly canRedo: boolean
}

export type MultilevelAccordionComponent = DefineComponent<AccordionProps> & {
  install(app: App, options?: { name?: string }): void
}

export declare const MultilevelAccordion: MultilevelAccordionComponent

export declare const MultilevelAccordionPlugin: Plugin

export declare function install(
  app: App,
  options?: { name?: string }
): void

export default MultilevelAccordion
