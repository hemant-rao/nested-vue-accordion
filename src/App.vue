<template>
  <div class="demo-page">
    <!-- ============================================================
         Sticky navigation
         ============================================================ -->
    <div class="demo-nav-wrap">
      <nav class="demo-nav shell" aria-label="Demo navigation">
        <a class="brand" href="#top" @click.prevent="scrollTo('top')">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="2" />
              <rect x="14" y="3" width="7" height="7" rx="2" />
              <rect x="8.5" y="14" width="7" height="7" rx="2" />
              <path d="M6.5 10v2.5a2 2 0 0 0 2 2H10M17.5 10v2.5a2 2 0 0 1-2 2H14" />
            </svg>
          </span>
          <span class="brand-copy">
            <span class="brand-name">nested-vue-accordion</span>
            <span class="brand-sub">Drag & drop · Fuzzy search · Tree select</span>
          </span>
        </a>

        <div class="demo-nav-links">
          <a
            v-for="link in navLinks"
            :key="link.id"
            :href="`#${link.id}`"
            class="nav-link"
            :class="{ 'is-active': activeSection === link.id }"
            @click.prevent="scrollTo(link.id)"
          >
            {{ link.label }}
          </a>
          <button class="btn btn-primary btn-nav" @click="scrollTo('install')">
            Install
          </button>
        </div>
      </nav>
    </div>

    <div id="top" class="shell">
      <!-- ============================================================
           Hero
           ============================================================ -->
      <header class="hero">
        <div class="hero-copy">
          <span class="kicker">
            <span class="kicker-dot" aria-hidden="true"></span>
            Vue 3 · Drag & drop · Fuzzy search · Unlimited nesting
          </span>

          <h1>
            Nested navigation that
            <span class="gradient-text">finally makes sense.</span>
          </h1>

          <p class="hero-desc">
            A recursive accordion with real hierarchy, drag-and-drop
            reparenting, fuzzy search, tri-state selection, lazy children and
            undo/redo — all accessible, themeable and dependency-free.
          </p>

          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" @click="scrollTo('tree')">
              Explore the tree
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
              </svg>
            </button>
            <button class="btn btn-ghost btn-lg" @click="scrollTo('playground')">
              Open playground
            </button>
          </div>

          <div class="hero-badges" aria-label="Highlights">
            <span v-for="badge in heroBadges" :key="badge" class="hero-badge">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m3.5 8.2 2.7 2.7 6.3-6.3" />
              </svg>
              {{ badge }}
            </span>
          </div>
        </div>

        <div class="preview-shell">
          <div class="preview-card">
            <div class="preview-bar">
              <span class="preview-dots" aria-hidden="true">
                <span class="preview-dot"></span>
                <span class="preview-dot"></span>
                <span class="preview-dot"></span>
              </span>
              <span class="preview-url">docs.example.com/navigation</span>
              <span class="preview-live">Live</span>
            </div>

            <div class="preview-body">
              <MultilevelAccordion
                v-model:open-ids="heroOpenIds"
                :items="heroItems"
                aria-label="Live accordion preview"
              />
              <div class="preview-caption">
                <span>3 levels open · click any branch</span>
                <span>row layout</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- ============================================================
           Feature strip
           ============================================================ -->
      <div class="feature-strip">
        <article v-for="feature in features" :key="feature.title" class="feature-card">
          <span class="feature-icon" aria-hidden="true">
            <svg v-if="feature.icon === 'tree'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="6" rx="2" />
              <rect x="14" y="15" width="7" height="6" rx="2" />
              <rect x="3" y="15" width="7" height="6" rx="2" />
              <path d="M6.5 9v6M17.5 15v-3H6.5" />
            </svg>
            <svg v-else-if="feature.icon === 'grid'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="2" />
              <rect x="14" y="3" width="7" height="7" rx="2" />
              <rect x="3" y="14" width="7" height="7" rx="2" />
              <rect x="14" y="14" width="7" height="7" rx="2" />
            </svg>
            <svg v-else-if="feature.icon === 'keyboard'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2.5" y="5.5" width="19" height="13" rx="3" />
              <path d="M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M7 13h10" />
            </svg>
            <svg v-else-if="feature.icon === 'drag'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="6" r="1" fill="currentColor" stroke="none" />
              <circle cx="8" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="8" cy="18" r="1" fill="currentColor" stroke="none" />
              <circle cx="16" cy="6" r="1" fill="currentColor" stroke="none" />
              <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="16" cy="18" r="1" fill="currentColor" stroke="none" />
            </svg>
            <svg v-else-if="feature.icon === 'search'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5M8.2 10.8l1.8 1.8 3.8-4" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.8 2-1.8 0-1.5-1.7-1.8-1.7-3.2 0-1 .8-1.8 1.9-1.8H16a5 5 0 0 0 5-5C21 5.6 17 3 12 3Z" />
              <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
              <circle cx="10.5" cy="7" r="1" fill="currentColor" stroke="none" />
              <circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </article>
      </div>

      <!-- ============================================================
           01 — Tree hierarchy
           ============================================================ -->
      <section id="tree" class="section">
        <div class="section-head">
          <div class="section-head-copy">
            <span class="eyebrow">01 · Hierarchy</span>
            <h2>Parents, children and leaves are obvious</h2>
            <p class="section-desc">
              Root groups are cards. Each nested level gets its own accent,
              a connected rail and a horizontal elbow. Branches show child
              counts; leaves get a quiet dot.
            </p>
          </div>
          <div class="prop-chips">
            <span class="prop-chip">layout="row"</span>
            <span class="prop-chip">v-model:open-ids</span>
          </div>
        </div>

        <div class="demo-panel">
          <div class="panel-toolbar">
            <div class="toolbar-legend">
              <span class="legend-item">
                <span class="legend-branch" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 3.5 10.5 8 6 12.5" />
                  </svg>
                </span>
                Branch
              </span>
              <span class="legend-item">
                <span class="legend-dot" aria-hidden="true"></span>
                Leaf
              </span>
              <span class="legend-item">
                <span class="legend-count">3</span>
                Child count
              </span>
            </div>
            <div class="toolbar-actions">
              <span class="toolbar-stat">{{ treeStats.count }} items · {{ treeStats.depth }} levels</span>
              <button class="mini-btn" type="button" @click="resetTree">Reset demo</button>
            </div>
          </div>

          <div class="demo-canvas">
            <MultilevelAccordion
              v-model:open-ids="treeOpenIds"
              :items="treeItems"
              aria-label="Documentation tree"
            />
          </div>
        </div>
      </section>

      <!-- ============================================================
           02 — Multiple open
           ============================================================ -->
      <section id="multiple" class="section">
        <div class="section-head">
          <div class="section-head-copy">
            <span class="eyebrow">02 · Workspace</span>
            <h2>Many branches open at once</h2>
            <p class="section-desc">
              Enable <code>allow-multiple-open</code> for file explorers and
              navigation trees. Nested folders keep their own open state while
              the hierarchy stays perfectly aligned.
            </p>
          </div>
          <div class="prop-chips">
            <span class="prop-chip">allow-multiple-open</span>
            <span class="prop-chip">unlimited depth</span>
          </div>
        </div>

        <div class="demo-panel">
          <div class="panel-toolbar">
            <div class="toolbar-legend">
              <span class="legend-item">
                <span class="legend-dot legend-dot--green" aria-hidden="true"></span>
                {{ multipleOpenIds.length }} open ids in v-model
              </span>
            </div>
            <div class="toolbar-actions">
              <button class="mini-btn" type="button" @click="multipleOpenIds = []">
                Collapse all
              </button>
              <button class="mini-btn" type="button" @click="restoreMultiple">
                Restore demo
              </button>
            </div>
          </div>

          <div class="demo-canvas">
            <MultilevelAccordion
              v-model:open-ids="multipleOpenIds"
              :items="multipleItems"
              allow-multiple-open
              aria-label="Workspace file tree"
            />
          </div>
        </div>
      </section>

      <!-- ============================================================
           03 — Grid layout
           ============================================================ -->
      <section id="grid" class="section">
        <div class="section-head">
          <div class="section-head-copy">
            <span class="eyebrow">03 · Grid</span>
            <h2>A real responsive grid, not stretched rows</h2>
            <p class="section-desc">
              <code>layout="grid"</code> turns the current level into
              self-sizing cards with even gaps. Open cards span the full row
              so their nested tree has room, while nested levels stay in a
              readable row layout.
            </p>
          </div>
          <div class="prop-chips">
            <span class="prop-chip">layout="grid"</span>
            <span class="prop-chip">auto-fit columns</span>
          </div>
        </div>

        <div class="demo-panel">
          <div class="panel-toolbar">
            <div class="toolbar-legend">
              <span class="legend-item">Open a card to expand it across the row — resize the window to collapse the grid to one column.</span>
            </div>
            <div class="toolbar-actions">
              <button class="mini-btn" type="button" @click="gridOpenIds = []">
                Close cards
              </button>
              <button class="mini-btn" type="button" @click="gridOpenIds = ['grid-product']">
                Open product
              </button>
            </div>
          </div>

          <div class="demo-canvas demo-canvas--grid">
            <MultilevelAccordion
              v-model:open-ids="gridOpenIds"
              :items="gridItems"
              layout="grid"
              grid-cols="repeat(auto-fit, minmax(min(100%, 15.5rem), 1fr))"
              aria-label="Workspace grid"
            />
          </div>
        </div>
      </section>

      <!-- ============================================================
           04 — Playground (advanced feature lab)
           ============================================================ -->
      <section id="playground" class="section">
        <div class="section-head">
          <div class="section-head-copy">
            <span class="eyebrow">04 · Playground</span>
            <h2>Drag, search, select, undo — all in one tree</h2>
            <p class="section-desc">
              This is the full engine: pointer and keyboard drag &amp; drop,
              fuzzy search with highlights, cascading tri-state selection,
              lazy children, undo/redo, variants and live state. Every control
              below drives the public component API.
            </p>
          </div>
          <div class="prop-chips">
            <span class="prop-chip">drag-enabled</span>
            <span class="prop-chip">searchable</span>
            <span class="prop-chip">selectable</span>
            <span class="prop-chip">persist-key</span>
          </div>
        </div>

        <div class="demo-panel demo-panel--playground">
          <div class="panel-toolbar panel-toolbar--playground">
            <div class="playground-switches">
              <label class="control-field">
                <span>Variant</span>
                <select v-model="playgroundVariant" class="control-select">
                  <option value="default">Default</option>
                  <option value="minimal">Minimal</option>
                  <option value="bordered">Bordered</option>
                  <option value="glass">Glass</option>
                  <option value="unstyled">Unstyled</option>
                </select>
              </label>
              <label class="control-field">
                <span>Size</span>
                <select v-model="playgroundSize" class="control-select">
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                </select>
              </label>
              <label class="control-field">
                <span>Indicator</span>
                <select v-model="playgroundIndicator" class="control-select">
                  <option value="chevron">Chevron</option>
                  <option value="plus">Plus</option>
                </select>
              </label>
              <button
                class="toggle-chip"
                :class="{ 'is-on': playgroundConnectors }"
                type="button"
                :aria-pressed="playgroundConnectors"
                @click="playgroundConnectors = !playgroundConnectors"
              >
                Connectors
              </button>
              <button
                class="toggle-chip"
                :class="{ 'is-on': playgroundCounts }"
                type="button"
                :aria-pressed="playgroundCounts"
                @click="playgroundCounts = !playgroundCounts"
              >
                Counts
              </button>
            </div>

            <div class="toolbar-actions">
              <span class="toolbar-stat">
                {{ playgroundStats.count }} nodes · {{ playgroundStats.depth }} levels
              </span>
              <button class="mini-btn" type="button" :disabled="!playgroundCanUndo" @click="playgroundUndo">
                Undo
              </button>
              <button class="mini-btn" type="button" :disabled="!playgroundCanRedo" @click="playgroundRedo">
                Redo
              </button>
              <button class="mini-btn" type="button" @click="playgroundExpandAll">
                Expand all
              </button>
              <button class="mini-btn" type="button" @click="playgroundCollapseAll">
                Collapse
              </button>
              <button class="mini-btn mini-btn--solid" type="button" @click="addPlaygroundRoot">
                + Item
              </button>
              <button class="mini-btn" type="button" @click="addPlaygroundChild">
                + Child
              </button>
              <button class="mini-btn" type="button" @click="resetPlayground">
                Reset
              </button>
            </div>
          </div>

          <div class="playground-layout">
            <div class="demo-canvas demo-canvas--playground">
              <MultilevelAccordion
                ref="playgroundRef"
                v-model:items="playgroundItems"
                v-model:open-ids="playgroundOpenIds"
                v-model:selected-ids="playgroundSelectedIds"
                v-model:query="playgroundQuery"
                allow-multiple-open
                drag-enabled
                drag-inside
                selectable
                searchable
                cascade-selection
                persist-key="landing-playground"
                :variant="playgroundVariant"
                :size="playgroundSize"
                :indicator="playgroundIndicator"
                :show-connectors="playgroundConnectors"
                :show-counts="playgroundCounts"
                :load-children="loadPlaygroundChildren"
                aria-label="Interactive accordion playground"
                @reorder="onPlaygroundReorder"
                @select="onPlaygroundSelect"
                @action="onPlaygroundAction"
                @load="onPlaygroundLoad"
                @history-change="onPlaygroundHistory"
              />

              <p class="playground-hint">
                Drag the grip to reorder or drop into a row to nest. Focus a
                grip and press <kbd>Space</kbd>, then use arrow keys. Press
                <kbd>Ctrl</kbd> + <kbd>Z</kbd> anywhere to undo.
              </p>
            </div>

            <aside class="playground-inspector">
              <div class="inspector-head">
                <div>
                  <h3>Live engine state</h3>
                  <p>{{ playgroundOpenIds.length }} open · {{ playgroundSelectedIds.length }} selected</p>
                </div>
                <span class="inspector-led" :class="{ 'is-live': playgroundSelectedIds.length || playgroundOpenIds.length }" aria-hidden="true"></span>
              </div>

              <div class="inspector-block">
                <span class="inspector-label">Selected ids</span>
                <div v-if="playgroundSelectedIds.length" class="state-chips">
                  <button
                    v-for="id in playgroundSelectedIds"
                    :key="id"
                    class="state-chip"
                    type="button"
                    :aria-label="`Deselect ${id}`"
                    @click="removePlaygroundSelected(id)"
                  >
                    {{ id }}
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <p v-else class="state-empty">Tick a checkbox to build a selection set.</p>
              </div>

              <div class="inspector-block">
                <span class="inspector-label">Event stream</span>
                <ol v-if="playgroundLog.length" class="playground-log">
                  <li v-for="entry in playgroundLog" :key="entry.id">
                    <span class="playground-log-time">{{ entry.time }}</span>
                    <span>{{ entry.text }}</span>
                  </li>
                </ol>
                <p v-else class="state-empty">Drag, select, search or add an item to see events here.</p>
              </div>

              <div class="inspector-block">
                <span class="inspector-label">Bound state</span>
                <code class="state-code">openIds = {{ playgroundOpenIds.length }}
selectedIds = {{ playgroundSelectedIds.length }}
query = "{{ playgroundQuery }}"
undo = {{ playgroundCanUndo }} · redo = {{ playgroundCanRedo }}</code>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <!-- ============================================================
           05 — Controlled state
           ============================================================ -->
      <section id="controlled" class="section">
        <div class="section-head">
          <div class="section-head-copy">
            <span class="eyebrow">05 · Control</span>
            <h2>Drive the whole tree from outside</h2>
            <p class="section-desc">
              Every level shares one open-id set. Deep-link, restore state or
              open a nested branch programmatically with a single
              <code>v-model:open-ids</code>.
            </p>
          </div>
          <div class="prop-chips">
            <span class="prop-chip">v-model:open-ids</span>
            <span class="prop-chip">update:open-ids</span>
          </div>
        </div>

        <div class="demo-panel">
          <div class="controlled-layout">
            <div class="controlled-canvas">
              <MultilevelAccordion
                v-model:open-ids="controlledOpenIds"
                :items="controlledItems"
                aria-label="Controlled documentation tree"
              />
            </div>

            <aside class="inspector">
              <div class="inspector-head">
                <div>
                  <h3>State inspector</h3>
                  <p>Open IDs update live from both sides.</p>
                </div>
                <span class="inspector-led" :class="{ 'is-live': controlledOpenIds.length }" aria-hidden="true"></span>
              </div>

              <div class="inspector-actions">
                <button class="mini-btn mini-btn--solid" type="button" @click="openControlled(['ctrl-start', 'ctrl-install'])">
                  Open “Getting started”
                </button>
                <button class="mini-btn mini-btn--solid" type="button" @click="openControlled(['ctrl-api', 'ctrl-events'])">
                  Open “API reference”
                </button>
                <button class="mini-btn" type="button" @click="controlledOpenIds = []">
                  Collapse all
                </button>
              </div>

              <div class="inspector-block">
                <span class="inspector-label">Open IDs</span>
                <div v-if="controlledOpenIds.length" class="state-chips">
                  <button
                    v-for="id in controlledOpenIds"
                    :key="id"
                    class="state-chip"
                    type="button"
                    :aria-label="`Remove ${id}`"
                    @click="removeControlledId(id)"
                  >
                    {{ id }}
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <p v-else class="state-empty">No open items. Click a branch or use a shortcut above.</p>
              </div>

              <div class="inspector-block">
                <span class="inspector-label">Bound value</span>
                <code class="state-code">openIds = {{ controlledOpenIds.length ? JSON.stringify(controlledOpenIds) : '[]' }}</code>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <!-- ============================================================
           06 — Custom header slot
           ============================================================ -->
      <section id="custom" class="section">
        <div class="section-head">
          <div class="section-head-copy">
            <span class="eyebrow">06 · Custom header</span>
            <h2>Your content, our behaviour</h2>
            <p class="section-desc">
              The scoped slot replaces the header content — chevron, link,
              keyboard handling, animation and nesting stay intact. No custom
              click handlers required.
            </p>
          </div>
          <div class="prop-chips">
            <span class="prop-chip">#default slot</span>
            <span class="prop-chip">{ item, level, isOpen }</span>
          </div>
        </div>

        <div class="demo-panel">
          <div class="panel-toolbar">
            <div class="toolbar-legend">
              <span class="legend-item">Level chips, custom descriptions and state tags are all slot content.</span>
            </div>
            <div class="toolbar-actions">
              <span class="toolbar-stat">header content only</span>
            </div>
          </div>

          <div class="demo-canvas demo-canvas--custom">
            <MultilevelAccordion :items="customItems" aria-label="Custom header example">
              <template #default="{ item, level, isOpen, hasChildren }">
                <span class="custom-heading">
                  <span class="custom-title-row">
                    <span class="custom-title">{{ item.title }}</span>
                    <span class="custom-depth">L{{ level + 1 }}</span>
                    <span
                      v-if="isOpen"
                      class="custom-state"
                    >open</span>
                  </span>
                  <span v-if="item.description" class="custom-description">
                    {{ item.description }}
                  </span>
                </span>
                <span
                  class="custom-kind"
                  :class="{ 'custom-kind--group': hasChildren }"
                >
                  {{ hasChildren ? 'Group' : 'Leaf' }}
                </span>
              </template>
            </MultilevelAccordion>
          </div>
        </div>
      </section>

      <!-- ============================================================
           Install CTA
           ============================================================ -->
      <section id="install" class="section section--install">
        <div class="install-card">
          <div class="install-grid">
            <div class="install-copy">
              <span class="install-eyebrow">Get started</span>
              <h2>Drop it into any Vue 3 project.</h2>
              <p>
                One recursive component, zero runtime dependencies beyond Vue,
                and CSS variables for theming. Install it, pass your items, and
                every nested level is handled for you.
              </p>

              <div class="install-command">
                <code>npm install nested-vue-accordion</code>
                <button class="copy-btn" type="button" @click="copyCommand">
                  <svg v-if="!copied" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="7" y="7" width="9" height="9" rx="2" />
                    <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" />
                  </svg>
                  <svg v-else viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m4 10.5 4 4 8-8" />
                  </svg>
                  {{ copied ? 'Copied' : 'Copy' }}
                </button>
              </div>

              <div class="install-features">
                <span v-for="feature in installFeatures" :key="feature" class="install-feature">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m3.5 8.2 2.7 2.7 6.3-6.3" />
                  </svg>
                  {{ feature }}
                </span>
              </div>
            </div>

            <div class="install-code-card">
              <div class="code-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <pre class="install-code"><code><span class="code-keyword">import</span> MultilevelAccordion <span class="code-keyword">from</span> <span class="code-string">'nested-vue-accordion'</span>

<span class="code-comment">&lt;!-- parents and children share one open set --&gt;</span>
<span class="code-tag">&lt;MultilevelAccordion</span>
  <span class="code-attr">:items</span>=<span class="code-string">"items"</span>
  <span class="code-attr">v-model:open-ids</span>=<span class="code-string">"openIds"</span>
  <span class="code-attr">layout</span>=<span class="code-string">"row"</span>
<span class="code-tag">/&gt;</span></code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================================
           Footer
           ============================================================ -->
      <footer class="demo-footer">
        <div class="footer-brand">
          <span class="brand-mark brand-mark--small" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="2" />
              <rect x="14" y="3" width="7" height="7" rx="2" />
              <rect x="8.5" y="14" width="7" height="7" rx="2" />
              <path d="M6.5 10v2.5a2 2 0 0 0 2 2H10M17.5 10v2.5a2 2 0 0 1-2 2H14" />
            </svg>
          </span>
          <span>Built with Vue 3 · MIT licensed</span>
        </div>
        <div class="footer-links">
          <a href="#tree" @click.prevent="scrollTo('tree')">Examples</a>
          <a href="#install" @click.prevent="scrollTo('install')">Install</a>
          <a href="https://github.com/hemant-rao/nested-vue-accordion" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import MultilevelAccordion from './components/MultilevelAccordion.vue'

/* ------------------------------------------------------------------
 * Navigation
 * ------------------------------------------------------------------ */
const navLinks = [
  { id: 'tree', label: 'Tree' },
  { id: 'multiple', label: 'Multiple' },
  { id: 'grid', label: 'Grid' },
  { id: 'playground', label: 'Playground' },
  { id: 'controlled', label: 'Controlled' },
  { id: 'custom', label: 'Custom slot' },
]
const activeSection = ref('tree')
let sectionObserver = null

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return
  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) activeSection.value = visible.target.id
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: [0, 0.15, 0.4] }
  )
  navLinks.forEach(({ id }) => {
    const section = document.getElementById(id)
    if (section) sectionObserver.observe(section)
  })
})

onBeforeUnmount(() => {
  if (sectionObserver) sectionObserver.disconnect()
  clearTimeout(copyTimer)
})

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* ------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------ */
const heroOpenIds = ref(['hero-start', 'hero-compose'])

const heroItems = [
  {
    id: 'hero-start',
    title: 'Getting started',
    description: 'Install and render your first tree',
    badge: 'Start here',
    children: [
      {
        id: 'hero-install',
        title: 'Installation',
        description: 'npm, CDN or local component',
      },
      {
        id: 'hero-compose',
        title: 'Composing nested items',
        description: 'Parents, children and leaves',
        children: [
          { id: 'hero-data', title: 'Item data structure' },
          { id: 'hero-state', title: 'Open-state control' },
          { id: 'hero-slots', title: 'Custom header slots' },
        ],
      },
    ],
  },
  {
    id: 'hero-layouts',
    title: 'Layouts & theming',
    description: 'Row, grid and design tokens',
    children: [
      { id: 'hero-row', title: 'Row layout' },
      { id: 'hero-grid', title: 'Responsive grid' },
    ],
  },
  {
    id: 'hero-a11y',
    title: 'Accessibility',
    description: 'Keyboard and screen-reader ready',
    children: [
      { id: 'hero-keys', title: 'Keyboard map' },
      { id: 'hero-aria', title: 'ARIA wiring' },
    ],
  },
]

const heroBadges = [
  'Drag & drop',
  'Fuzzy search',
  'Tri-state select',
  'Lazy children',
  'Undo / redo',
  'Unlimited depth',
]

const features = [
  {
    icon: 'drag',
    title: 'Drag, drop, reparent',
    description: 'Pointer, touch and keyboard moves. Drop into a row to create nesting, with full undo.',
  },
  {
    icon: 'search',
    title: 'Search + tri-state select',
    description: 'Fuzzy match highlighting, auto-expanded paths and cascading tree checkboxes.',
  },
  {
    icon: 'tree',
    title: 'Unlimited nesting',
    description: 'Any depth, lazy-loaded children, connector rails and depth-based accents.',
  },
  {
    icon: 'grid',
    title: 'Real grid layout',
    description: 'Auto-fit cards with even gaps; open cards span the row so nested trees stay readable.',
  },
  {
    icon: 'keyboard',
    title: 'Accessible by design',
    description: 'ARIA wiring, roving focus, Home/End, live announcements and keyboard reordering.',
  },
  {
    icon: 'palette',
    title: 'Theme it end to end',
    description: 'Variants, sizes, tones, field mapping, scoped slots and a deep imperative API.',
  },
]

/* ------------------------------------------------------------------
 * 01 — Documentation tree
 * ------------------------------------------------------------------ */
const initialTreeOpenIds = ['tree-start', 'tree-structure']
const treeOpenIds = ref([...initialTreeOpenIds])

const treeItems = [
  {
    id: 'tree-start',
    title: 'Getting started',
    description: 'Install the component and render your first nested tree',
    badge: 'Popular',
    children: [
      {
        id: 'tree-install',
        title: 'Installation',
        description: 'npm, CDN, or local component',
        link: 'https://vuejs.org/guide/quick-start.html',
      },
      {
        id: 'tree-structure',
        title: 'Project structure',
        description: 'Where each part of the demo lives',
        children: [
          { id: 'tree-main', title: 'src/main.js', description: 'Application entry point' },
          { id: 'tree-components', title: 'src/components/', description: 'Recursive accordion component' },
          { id: 'tree-assets', title: 'src/assets/', description: 'Global CSS and design tokens' },
        ],
      },
      {
        id: 'tree-quick',
        title: 'Quick start',
        description: 'Pass items and you are done',
        link: 'https://vuejs.org/guide/introduction.html',
      },
    ],
  },
  {
    id: 'tree-concepts',
    title: 'Core concepts',
    description: 'Recursion, open state, and controlled mode',
    children: [
      {
        id: 'tree-recursion',
        title: 'Recursive rendering',
        description: 'One component renders every level',
        children: [
          { id: 'tree-parent', title: 'Parent & child items' },
          { id: 'tree-depth', title: 'Unlimited nesting depth' },
        ],
      },
      { id: 'tree-state', title: 'Open-state model', description: 'Single shared set across all levels' },
      { id: 'tree-controlled', title: 'Controlled v-model', description: 'Open any branch from outside' },
    ],
  },
  {
    id: 'tree-guides',
    title: 'Guides',
    description: 'Theming, keyboard support, and layouts',
    children: [
      { id: 'tree-theme', title: 'Theming with CSS variables' },
      { id: 'tree-keys', title: 'Keyboard navigation' },
      { id: 'tree-grid', title: 'Row and grid layouts' },
    ],
  },
  {
    id: 'tree-api',
    title: 'API reference',
    description: 'Props, events, and scoped slots',
    children: [
      { id: 'tree-props', title: 'Props' },
      { id: 'tree-events', title: 'Events' },
      { id: 'tree-slots', title: 'Scoped slots' },
    ],
  },
]

function resetTree() {
  treeOpenIds.value = [...initialTreeOpenIds]
}

const treeStats = measureTree(treeItems)

/* ------------------------------------------------------------------
 * 02 — Multiple open
 * ------------------------------------------------------------------ */
const initialMultipleOpenIds = ['folder-design', 'folder-foundations', 'folder-marketing']
const multipleOpenIds = ref([...initialMultipleOpenIds])

const multipleItems = [
  {
    id: 'folder-design',
    title: 'Design system',
    description: 'Tokens, foundations, and shared UI',
    children: [
      {
        id: 'folder-foundations',
        title: 'Foundations',
        description: 'The primitives everything builds on',
        children: [
          { id: 'file-colors', title: 'colors.json', description: '12.4 KB' },
          { id: 'file-type', title: 'typography.css', description: '8.1 KB' },
          { id: 'file-spacing', title: 'spacing.scss', description: '3.6 KB' },
        ],
      },
      {
        id: 'folder-components',
        title: 'Components',
        description: 'Reusable interface pieces',
        children: [
          { id: 'file-buttons', title: 'buttons.md' },
          { id: 'file-inputs', title: 'inputs.md' },
          { id: 'file-accordion', title: 'accordion.md', badge: 'Open' },
        ],
      },
      { id: 'file-changelog', title: 'CHANGELOG.md', description: 'Updated 2 days ago' },
    ],
  },
  {
    id: 'folder-marketing',
    title: 'Marketing site',
    description: 'Landing pages and campaigns',
    children: [
      {
        id: 'folder-pages',
        title: 'Pages',
        description: 'Static routes',
        children: [
          { id: 'file-home', title: 'home.vue' },
          { id: 'file-pricing', title: 'pricing.vue' },
        ],
      },
      { id: 'file-seo', title: 'seo.ts', description: 'Shared metadata helpers' },
    ],
  },
  {
    id: 'folder-mobile',
    title: 'Mobile app',
    description: 'iOS and Android clients',
    children: [
      { id: 'file-app-shell', title: 'app-shell.tsx' },
      { id: 'file-navigation', title: 'navigation.ts' },
      { id: 'file-release', title: 'release.txt', description: 'v2.4.0' },
    ],
  },
]

function restoreMultiple() {
  multipleOpenIds.value = [...initialMultipleOpenIds]
}

/* ------------------------------------------------------------------
 * 03 — Grid
 * ------------------------------------------------------------------ */
const gridOpenIds = ref(['grid-product'])

const gridItems = [
  {
    id: 'grid-product',
    title: 'Product',
    description: 'Roadmap, feedback, and release notes',
    children: [
      { id: 'grid-roadmap', title: 'Roadmap', description: 'Next 90 days' },
      { id: 'grid-feedback', title: 'Customer feedback', description: '14 new notes' },
      { id: 'grid-releases', title: 'Release notes', description: 'v2.4 is live', badge: 'New' },
    ],
  },
  {
    id: 'grid-engineering',
    title: 'Engineering',
    description: 'Architecture and deployment runbooks',
    children: [
      { id: 'grid-architecture', title: 'Architecture' },
      { id: 'grid-deployments', title: 'Deployments' },
      { id: 'grid-runbooks', title: 'Runbooks' },
    ],
  },
  {
    id: 'grid-design',
    title: 'Design',
    description: 'Tokens, components, and accessibility',
    children: [
      { id: 'grid-tokens', title: 'Design tokens' },
      { id: 'grid-components', title: 'Component library' },
      { id: 'grid-a11y', title: 'Accessibility checklist' },
    ],
  },
  {
    id: 'grid-operations',
    title: 'Operations',
    description: 'On-call, incidents, and postmortems',
    children: [
      { id: 'grid-oncall', title: 'On-call schedule' },
      { id: 'grid-incidents', title: 'Incident log' },
      { id: 'grid-postmortems', title: 'Postmortems' },
    ],
  },
]

/* ------------------------------------------------------------------
 * 04 — Advanced playground
 * ------------------------------------------------------------------ */
function createPlaygroundItems() {
  return [
    {
      id: 'pg-product',
      title: 'Product workspace',
      description: 'Roadmap, research and releases',
      icon: '📦',
      badge: 'Core',
      status: 'success',
      meta: '12 items',
      actions: [{ id: 'star', label: 'Star product', icon: '★' }],
      children: [
        {
          id: 'pg-roadmap',
          title: 'Roadmap',
          description: 'Now, next and later',
          icon: '🗺️',
          children: [
            {
              id: 'pg-q3',
              title: 'Q3 — Mobile launch',
              description: 'Ship the new mobile experience',
              status: 'warning',
              meta: 'On track',
              children: [
                { id: 'pg-push', title: 'Push notifications', description: 'Delivery and preferences' },
                { id: 'pg-offline', title: 'Offline mode', description: 'Cache and sync' },
              ],
            },
            { id: 'pg-q4', title: 'Q4 — Collaboration' },
          ],
        },
        {
          id: 'pg-research',
          title: 'Research notes',
          description: '12 interviews synthesised',
          icon: '🔬',
          status: 'info',
          meta: '12',
          children: [
            {
              id: 'pg-insight-a',
              title: 'Onboarding friction',
              actions: [{ id: 'delete', label: 'Delete insight', icon: '🗑', danger: true }],
            },
            { id: 'pg-insight-b', title: 'Search expectations' },
          ],
        },
        {
          id: 'pg-lazy',
          title: 'API payload',
          description: 'Children are fetched on first expand',
          icon: '☁️',
          meta: 'lazy',
          lazy: true,
          childCount: 3,
        },
      ],
    },
    {
      id: 'pg-team',
      title: 'Team space',
      description: 'People, permissions and reviews',
      icon: '👥',
      status: 'success',
      children: [
        {
          id: 'pg-designers',
          title: 'Designers',
          description: '4 people',
          children: [
            { id: 'pg-ava', title: 'Ava Chen', description: 'Design systems' },
            { id: 'pg-noah', title: 'Noah Patel', description: 'Product design' },
          ],
        },
        { id: 'pg-engineers', title: 'Engineers', description: '9 people' },
      ],
    },
    {
      id: 'pg-archive',
      title: 'Archive',
      description: 'Read-only, drag locked',
      icon: '🗄️',
      locked: true,
      children: [
        { id: 'pg-2025', title: '2025 releases' },
        { id: 'pg-2024', title: '2024 releases' },
      ],
    },
  ]
}

const initialPlaygroundOpenIds = ['pg-product', 'pg-roadmap']
const initialPlaygroundSelectedIds = ['pg-q3']

const playgroundRef = ref(null)
const playgroundItems = ref(createPlaygroundItems())
const playgroundOpenIds = ref([...initialPlaygroundOpenIds])
const playgroundSelectedIds = ref([...initialPlaygroundSelectedIds])
const playgroundQuery = ref('')
const playgroundVariant = ref('default')
const playgroundSize = ref('md')
const playgroundIndicator = ref('chevron')
const playgroundConnectors = ref(true)
const playgroundCounts = ref(true)
const playgroundCanUndo = ref(false)
const playgroundCanRedo = ref(false)
const playgroundLog = ref([])
let playgroundLogId = 0
let playgroundCounter = 0

const playgroundStats = computed(() => measureTree(playgroundItems.value))

function pushPlaygroundLog(text) {
  playgroundLogId += 1
  const time = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  playgroundLog.value = [
    { id: playgroundLogId, text, time },
    ...playgroundLog.value,
  ].slice(0, 6)
}

function onPlaygroundHistory(state) {
  playgroundCanUndo.value = state.canUndo
  playgroundCanRedo.value = state.canRedo
}

function onPlaygroundReorder({ item, targetId, position, mode }) {
  const target = findItem(playgroundItems.value, targetId)
  const targetTitle = target ? target.title : targetId
  const where =
    position === 'inside'
      ? `inside ${targetTitle}`
      : `${position} ${targetTitle}`
  pushPlaygroundLog(
    `${mode === 'keyboard' ? 'Keyboard: moved' : 'Moved'} ${item.title} ${where}`
  )
}

function onPlaygroundSelect({ item, selected }) {
  pushPlaygroundLog(`${selected ? 'Selected' : 'Deselected'} ${item.title}`)
}

function onPlaygroundAction({ action, item }) {
  if (action.id === 'delete') {
    playgroundRef.value?.removeItem(item.id)
    pushPlaygroundLog(`Deleted ${item.title} — try Undo`)
    return
  }
  pushPlaygroundLog(`${action.label || action.id} → ${item.title}`)
}

function onPlaygroundLoad({ item, children }) {
  pushPlaygroundLog(`Loaded ${children.length} children for ${item.title}`)
}

function loadPlaygroundChildren(item) {
  pushPlaygroundLog(`GET /api/${item.id}/children…`)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'pg-api-projects', title: 'GET /projects', description: '200 OK', meta: '18 ms', status: 'success' },
        { id: 'pg-api-teams', title: 'GET /teams', description: '200 OK', meta: '24 ms', status: 'success' },
        { id: 'pg-api-audit', title: 'GET /audit-log', description: '403 Forbidden', meta: '9 ms', status: 'danger' },
      ])
    }, 950)
  })
}

function playgroundUndo() {
  playgroundRef.value?.undo()
}

function playgroundRedo() {
  playgroundRef.value?.redo()
}

function playgroundExpandAll() {
  playgroundRef.value?.expandAll()
  pushPlaygroundLog('Expanded every branch')
}

function playgroundCollapseAll() {
  playgroundRef.value?.collapseAll()
  pushPlaygroundLog('Collapsed every branch')
}

function addPlaygroundRoot() {
  playgroundCounter += 1
  const created = playgroundRef.value?.addItem({
    id: `pg-new-${Date.now()}`,
    title: `New workspace ${playgroundCounter}`,
    description: 'Added at runtime through addItem()',
    icon: '✨',
    badge: 'New',
    status: 'info',
    actions: [{ id: 'delete', label: 'Delete item', icon: '🗑', danger: true }],
  })
  if (created) pushPlaygroundLog(`Added root item “${created.title}”`)
}

function addPlaygroundChild() {
  const parentId =
    playgroundSelectedIds.value[0] ||
    playgroundOpenIds.value[0] ||
    'pg-product'
  playgroundCounter += 1
  const child = {
    id: `pg-child-${Date.now()}`,
    title: `Child ${playgroundCounter}`,
    description: 'Added under the current selection',
    icon: '🧩',
    actions: [{ id: 'delete', label: 'Delete child', icon: '🗑', danger: true }],
  }
  const created = playgroundRef.value?.addItem(child, parentId)
  if (created) pushPlaygroundLog(`Added “${created.title}” under ${parentId}`)
}

function removePlaygroundSelected(id) {
  playgroundSelectedIds.value = playgroundSelectedIds.value.filter(
    (value) => value !== id
  )
  pushPlaygroundLog(`Removed ${id} from selection`)
}

function resetPlayground() {
  playgroundItems.value = createPlaygroundItems()
  playgroundOpenIds.value = [...initialPlaygroundOpenIds]
  playgroundSelectedIds.value = [...initialPlaygroundSelectedIds]
  playgroundQuery.value = ''
  playgroundRef.value?.resetLazyState()
  playgroundRef.value?.clearHistory()
  playgroundCanUndo.value = false
  playgroundCanRedo.value = false
  playgroundLog.value = []
  playgroundCounter = 0
  pushPlaygroundLog('Playground reset')
}

pushPlaygroundLog('Playground ready — drag a grip or tick a checkbox')


/* ------------------------------------------------------------------
 * 05 — Controlled state
 * ------------------------------------------------------------------ */
const controlledOpenIds = ref(['ctrl-api'])

const controlledItems = [
  {
    id: 'ctrl-start',
    title: 'Getting started',
    description: 'Install and configure the component',
    children: [
      { id: 'ctrl-install', title: 'Installation' },
      { id: 'ctrl-quick', title: 'Quick start' },
    ],
  },
  {
    id: 'ctrl-api',
    title: 'API reference',
    description: 'Everything exposed by the component',
    children: [
      { id: 'ctrl-props', title: 'Props' },
      { id: 'ctrl-events', title: 'Events' },
      { id: 'ctrl-slots', title: 'Slots' },
    ],
  },
  {
    id: 'ctrl-guides',
    title: 'Guides',
    description: 'Patterns for real applications',
    children: [
      { id: 'ctrl-theme', title: 'Theming' },
      { id: 'ctrl-a11y', title: 'Accessibility' },
    ],
  },
]

function openControlled(ids) {
  controlledOpenIds.value = [...ids]
}

function removeControlledId(id) {
  const item = findItem(controlledItems, id)
  const remove = new Set([id])
  if (item) collectIds(item, remove)
  controlledOpenIds.value = controlledOpenIds.value.filter((openId) => !remove.has(openId))
}

/* ------------------------------------------------------------------
 * 05 — Custom header content
 * ------------------------------------------------------------------ */
const customItems = [
  {
    id: 'custom-workspace',
    title: 'Workspace',
    description: 'Team spaces, saved views and permissions',
    children: [
      { id: 'custom-members', title: 'Members', description: '18 people, 3 pending invites' },
      {
        id: 'custom-views',
        title: 'Saved views',
        description: 'Reusable filters for every team',
        children: [
          { id: 'custom-view-engineering', title: 'Engineering triage' },
          { id: 'custom-view-design', title: 'Design review queue' },
        ],
      },
    ],
  },
  {
    id: 'custom-integrations',
    title: 'Integrations',
    description: 'Connect the tools your team already uses',
    children: [
      { id: 'custom-slack', title: 'Slack', description: 'Notifications and commands' },
      { id: 'custom-github', title: 'GitHub', description: 'Issues and pull requests' },
    ],
  },
]

/* ------------------------------------------------------------------
 * Install copy
 * ------------------------------------------------------------------ */
const copied = ref(false)
let copyTimer = null

const installFeatures = [
  'Drag & drop, fuzzy search and tree selection',
  'Lazy children, undo/redo and state persistence',
  'Variants, field mapping, slots and zero runtime deps',
]

async function copyCommand() {
  const command = 'npm install nested-vue-accordion'
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(command)
    } else {
      fallbackCopy(command)
    }
  } catch {
    fallbackCopy(command)
  }

  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1800)
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  textarea.remove()
}

/* ------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------ */
function measureTree(items, depth = 1) {
  let count = 0
  let maxDepth = depth
  for (const item of items) {
    count += 1
    if (Array.isArray(item.children) && item.children.length) {
      const child = measureTree(item.children, depth + 1)
      count += child.count
      maxDepth = Math.max(maxDepth, child.depth)
    }
  }
  return { count, depth: maxDepth }
}

function findItem(items, id) {
  for (const item of items) {
    if (String(item.id) === String(id)) return item
    if (Array.isArray(item.children)) {
      const found = findItem(item.children, id)
      if (found) return found
    }
  }
  return null
}

function collectIds(item, result) {
  if (!Array.isArray(item.children)) return
  for (const child of item.children) {
    result.add(String(child.id))
    collectIds(child, result)
  }
}
</script>

<style scoped>
/* ==========================================================================
   Demo page theme
   ========================================================================== */
.demo-page {
  --demo-text: #0f172a;
  --demo-muted: #5b6b82;
  --demo-soft: #f7f9fc;
  --demo-line: #e3e9f2;
  --demo-blue: #2563eb;
  --demo-indigo: #4f46e5;
  --demo-teal: #0f9488;
  --demo-radius: 20px;
  --demo-shadow: 0 24px 50px -35px rgb(15 23 42 / 0.35);
  min-height: 100vh;
  overflow-x: clip;
  background:
    radial-gradient(900px 520px at 88% -8%, rgb(37 99 235 / 0.11), transparent 62%),
    radial-gradient(720px 420px at -8% 8%, rgb(79 70 229 / 0.09), transparent 60%),
    #f6f8fc;
  color: var(--demo-text);
}

.shell {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* ==========================================================================
   Navigation
   ========================================================================== */
.demo-nav-wrap {
  position: sticky;
  z-index: 50;
  top: 0;
  border-bottom: 1px solid rgb(227 233 242 / 0.85);
  background: rgb(246 248 252 / 0.82);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.demo-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding-top: 0.8rem;
  padding-bottom: 0.8rem;
}

.brand {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.7rem;
  color: inherit;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.72rem;
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  box-shadow: 0 10px 20px -12px rgb(37 99 235 / 0.9);
  color: #ffffff;
}

.brand-mark svg {
  width: 1.18rem;
  height: 1.18rem;
}

.brand-mark--small {
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 0.58rem;
}

.brand-mark--small svg {
  width: 0.98rem;
  height: 0.98rem;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.brand-name {
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.brand-sub {
  margin-top: 0.1rem;
  color: var(--demo-muted);
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0;
}

.demo-nav-links {
  display: flex;
  align-items: center;
  gap: 0.12rem;
  min-width: 0;
}

.nav-link {
  padding: 0.44rem 0.7rem;
  border-radius: 999px;
  color: var(--demo-muted);
  font-size: 0.8rem;
  font-weight: 550;
  text-decoration: none;
  transition: background-color 160ms ease, color 160ms ease;
  white-space: nowrap;
}

.nav-link:hover {
  background: rgb(37 99 235 / 0.06);
  color: var(--demo-text);
}

.nav-link.is-active {
  background: rgb(37 99 235 / 0.09);
  color: var(--demo-blue);
}

/* ==========================================================================
   Buttons
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1;
  padding: 0.65rem 1rem;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease,
    background-color 160ms ease, border-color 160ms ease, color 160ms ease;
}

.btn svg {
  width: 1rem;
  height: 1rem;
}

.btn:focus-visible {
  outline: 3px solid rgb(37 99 235 / 0.25);
  outline-offset: 2px;
}

.btn-primary {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  box-shadow: 0 12px 24px -14px rgb(37 99 235 / 0.95);
  color: #ffffff;
}

.btn-primary:hover {
  box-shadow: 0 16px 30px -14px rgb(37 99 235 / 0.95);
  transform: translateY(-1px);
}

.btn-ghost {
  border-color: var(--demo-line);
  background: rgb(255 255 255 / 0.78);
  color: var(--demo-text);
}

.btn-ghost:hover {
  border-color: #cbd5e1;
  background: #ffffff;
  transform: translateY(-1px);
}

.btn-lg {
  padding: 0.82rem 1.18rem;
  font-size: 0.88rem;
}

.btn-nav {
  margin-left: 0.35rem;
  padding: 0.52rem 0.92rem;
  font-size: 0.8rem;
}

/* ==========================================================================
   Hero
   ========================================================================== */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 3.5rem;
  align-items: center;
  padding: 4.5rem 0 3rem;
}

.kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.38rem 0.72rem;
  border: 1px solid rgb(37 99 235 / 0.18);
  border-radius: 999px;
  background: rgb(37 99 235 / 0.06);
  color: #1d4ed8;
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.01em;
}

.kicker-dot {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 999px;
  background: #2563eb;
  box-shadow: 0 0 0 4px rgb(37 99 235 / 0.12);
}

.hero h1 {
  margin: 1.1rem 0 1.05rem;
  font-size: clamp(2.3rem, 4.6vw, 3.7rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.04;
}

.gradient-text {
  background: linear-gradient(120deg, #2563eb 5%, #4f46e5 55%, #0f9488 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.hero-desc {
  max-width: 35rem;
  margin: 0 0 1.6rem;
  color: var(--demo-muted);
  font-size: 1.04rem;
  line-height: 1.68;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-bottom: 1.35rem;
}

.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.34rem;
  padding: 0.36rem 0.62rem;
  border: 1px solid var(--demo-line);
  border-radius: 999px;
  background: rgb(255 255 255 / 0.72);
  color: var(--demo-muted);
  font-size: 0.71rem;
  font-weight: 600;
}

.hero-badge svg {
  width: 0.8rem;
  height: 0.8rem;
  color: var(--demo-teal);
}

/* --------------------------------------------------------------------------
   Hero preview
   -------------------------------------------------------------------------- */
.preview-shell {
  position: relative;
}

.preview-shell::before {
  content: '';
  position: absolute;
  inset: 12% -8% -12% 8%;
  border-radius: 50%;
  background: linear-gradient(135deg, rgb(37 99 235 / 0.17), rgb(15 148 136 / 0.09));
  filter: blur(42px);
}

.preview-card {
  position: relative;
  z-index: 1;
  overflow: hidden;
  border: 1px solid rgb(227 233 242 / 0.92);
  border-radius: 24px;
  background: rgb(255 255 255 / 0.84);
  box-shadow: 0 30px 60px -32px rgb(15 23 42 / 0.38),
    inset 0 1px 0 rgb(255 255 255 / 0.85);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.preview-bar {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.72rem 0.95rem;
  border-bottom: 1px solid var(--demo-line);
  background: rgb(247 249 252 / 0.82);
}

.preview-dots {
  display: flex;
  flex: 0 0 auto;
  gap: 0.32rem;
}

.preview-dot {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 999px;
  background: #dbe3ee;
}

.preview-dot:nth-child(1) {
  background: #fca5a5;
}
.preview-dot:nth-child(2) {
  background: #fcd34d;
}
.preview-dot:nth-child(3) {
  background: #86efac;
}

.preview-url {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  padding: 0.32rem 0.62rem;
  border: 1px solid var(--demo-line);
  border-radius: 999px;
  background: #ffffff;
  color: var(--demo-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.64rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-live {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  color: var(--demo-teal);
  font-size: 0.63rem;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.preview-live::before {
  content: '';
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 999px;
  background: #10b981;
  box-shadow: 0 0 0 3px rgb(16 185 129 / 0.15);
}

.preview-body {
  --mva-gap: 0.48rem;
  --mva-radius: 14px;
  --mva-shadow-card: 0 1px 2px rgb(15 23 42 / 0.03);
  --mva-shadow-open: 0 10px 24px -22px rgb(37 99 235 / 0.5);
  padding: 0.95rem 1rem 1.05rem;
}

.preview-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.85rem;
  padding-top: 0.8rem;
  border-top: 1px dashed var(--demo-line);
  color: var(--demo-muted);
  font-size: 0.67rem;
  font-weight: 500;
}

/* ==========================================================================
   Feature strip
   ========================================================================== */
.feature-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
  padding-top: 1rem;
}

.feature-card {
  padding: 1rem;
  border: 1px solid var(--demo-line);
  border-radius: 16px;
  background: rgb(255 255 255 / 0.66);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.feature-icon {
  display: grid;
  place-items: center;
  width: 2.15rem;
  height: 2.15rem;
  margin-bottom: 0.65rem;
  border-radius: 0.68rem;
  background: rgb(37 99 235 / 0.08);
  color: var(--demo-blue);
}

.feature-icon svg {
  width: 1.2rem;
  height: 1.2rem;
}

.feature-card h3 {
  margin: 0 0 0.22rem;
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.feature-card p {
  margin: 0;
  color: var(--demo-muted);
  font-size: 0.75rem;
  line-height: 1.52;
}

/* ==========================================================================
   Sections
   ========================================================================== */
.section {
  padding-top: 4.25rem;
  scroll-margin-top: 6.5rem;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 1.35rem;
}

.section-head-copy {
  max-width: 44rem;
}

.eyebrow {
  display: inline-block;
  color: var(--demo-blue);
  font-size: 0.7rem;
  font-weight: 750;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.section h2 {
  margin: 0.48rem 0 0.5rem;
  font-size: clamp(1.5rem, 2.7vw, 2.05rem);
  font-weight: 780;
  letter-spacing: -0.032em;
  line-height: 1.14;
}

.section-desc {
  max-width: 49rem;
  margin: 0;
  color: var(--demo-muted);
  font-size: 0.92rem;
  line-height: 1.62;
}

.section-desc code {
  padding: 0.12em 0.34em;
  border-radius: 5px;
  background: rgb(37 99 235 / 0.08);
  color: #1e40af;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.84em;
}

.prop-chips {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.4rem;
}

.prop-chip {
  padding: 0.3rem 0.56rem;
  border: 1px solid rgb(37 99 235 / 0.15);
  border-radius: 999px;
  background: rgb(37 99 235 / 0.07);
  color: #1e40af;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.66rem;
  white-space: nowrap;
}

/* ==========================================================================
   Demo panels
   ========================================================================== */
.demo-panel {
  overflow: hidden;
  border: 1px solid var(--demo-line);
  border-radius: var(--demo-radius);
  background: rgb(255 255 255 / 0.8);
  box-shadow: var(--demo-shadow);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.panel-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.72rem 1.05rem;
  border-bottom: 1px solid var(--demo-line);
  background: rgb(247 249 252 / 0.72);
}

.toolbar-legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  color: var(--demo-muted);
  font-size: 0.71rem;
  font-weight: 500;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
}

.legend-branch {
  display: grid;
  place-items: center;
  width: 1.05rem;
  height: 1.05rem;
  border-radius: 999px;
  background: rgb(37 99 235 / 0.1);
  color: var(--demo-blue);
}

.legend-branch svg {
  width: 0.62rem;
  height: 0.62rem;
}

.legend-dot {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 999px;
  background: #94a3b8;
  box-shadow: 0 0 0 3px rgb(148 163 184 / 0.15);
}

.legend-dot--green {
  background: #10b981;
  box-shadow: 0 0 0 3px rgb(16 185 129 / 0.14);
}

.legend-count {
  display: inline-grid;
  place-items: center;
  min-width: 1.15rem;
  height: 1.15rem;
  padding: 0 0.28rem;
  border-radius: 999px;
  background: rgb(37 99 235 / 0.09);
  color: var(--demo-blue);
  font-size: 0.6rem;
  font-weight: 700;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.toolbar-stat {
  padding: 0.28rem 0.58rem;
  border: 1px solid var(--demo-line);
  border-radius: 999px;
  background: #ffffff;
  color: var(--demo-muted);
  font-size: 0.66rem;
  font-weight: 600;
  white-space: nowrap;
}

.mini-btn {
  padding: 0.36rem 0.62rem;
  border: 1px solid var(--demo-line);
  border-radius: 8px;
  background: #ffffff;
  color: var(--demo-muted);
  font-family: inherit;
  font-size: 0.69rem;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease,
    background-color 160ms ease;
}

.mini-btn:hover {
  border-color: #bfdbfe;
  background: #eff6ff;
  color: #1d4ed8;
}

.mini-btn:focus-visible {
  outline: 2px solid rgb(37 99 235 / 0.3);
  outline-offset: 2px;
}

.mini-btn--solid {
  border-color: rgb(37 99 235 / 0.18);
  background: rgb(37 99 235 / 0.08);
  color: #1d4ed8;
}

.demo-canvas {
  padding: 1.45rem;
  background: linear-gradient(180deg, rgb(247 249 252 / 0.9), rgb(255 255 255 / 0.42));
}

.demo-canvas--grid {
  background-color: #f8fafc;
  background-image: linear-gradient(rgb(37 99 235 / 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgb(37 99 235 / 0.035) 1px, transparent 1px);
  background-size: 26px 26px;
}

.demo-canvas--custom {
  background:
    radial-gradient(600px 200px at 12% 0%, rgb(79 70 229 / 0.06), transparent 70%),
    linear-gradient(180deg, rgb(247 249 252 / 0.9), rgb(255 255 255 / 0.42));
}

/* ==========================================================================
   Playground
   ========================================================================== */
.panel-toolbar--playground {
  align-items: flex-end;
  flex-wrap: wrap;
}

.playground-switches {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.control-field {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  color: var(--demo-muted);
  font-size: 0.58rem;
  font-weight: 750;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.control-select {
  height: 2rem;
  padding: 0 0.45rem;
  border: 1px solid var(--demo-line);
  border-radius: 7px;
  background: #ffffff;
  color: var(--demo-text);
  font-family: inherit;
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;
}

.control-select:focus-visible {
  outline: 2px solid rgb(37 99 235 / 0.3);
  outline-offset: 1px;
}

.toggle-chip {
  height: 2rem;
  padding: 0 0.6rem;
  border: 1px solid var(--demo-line);
  border-radius: 7px;
  background: #ffffff;
  color: var(--demo-muted);
  font-family: inherit;
  font-size: 0.66rem;
  font-weight: 650;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease,
    background-color 160ms ease;
}

.toggle-chip.is-on {
  border-color: #bfdbfe;
  background: #eff6ff;
  color: #1d4ed8;
}

.toggle-chip:focus-visible {
  outline: 2px solid rgb(37 99 235 / 0.3);
  outline-offset: 1px;
}

.mini-btn:disabled {
  cursor: not-allowed;
  opacity: 0.42;
}

.mini-btn:disabled:hover {
  border-color: var(--demo-line);
  background: #ffffff;
  color: var(--demo-muted);
}

.playground-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(17.5rem, 0.52fr);
  min-width: 0;
}

.demo-canvas--playground {
  min-width: 0;
  background:
    radial-gradient(620px 240px at 8% 0%, rgb(37 99 235 / 0.07), transparent 72%),
    linear-gradient(180deg, rgb(247 249 252 / 0.9), rgb(255 255 255 / 0.5));
}

.playground-hint {
  margin: 1rem 0 0;
  color: var(--demo-muted);
  font-size: 0.7rem;
  line-height: 1.6;
}

.playground-hint kbd {
  padding: 0.08em 0.3em;
  border: 1px solid var(--demo-line);
  border-bottom-width: 2px;
  border-radius: 4px;
  background: #ffffff;
  color: var(--demo-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.85em;
}

.playground-inspector {
  min-width: 0;
  padding: 1.15rem 1.05rem 1.25rem;
  border-left: 1px solid var(--demo-line);
  background: #ffffff;
}

.playground-inspector .state-code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.playground-log {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  max-height: 13.5rem;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}

.playground-log li {
  display: flex;
  gap: 0.45rem;
  padding: 0.42rem 0.52rem;
  border: 1px solid var(--demo-line);
  border-radius: 8px;
  background: #f8fafc;
  color: var(--demo-muted);
  font-size: 0.68rem;
  line-height: 1.42;
}

.playground-log-time {
  flex: 0 0 auto;
  color: #94a3b8;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.6rem;
}

/* ==========================================================================
   Controlled state
   ========================================================================== */
.controlled-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(17rem, 0.65fr);
  gap: 1.2rem;
  padding: 1.35rem;
}

.controlled-canvas {
  min-width: 0;
}

.inspector {
  position: sticky;
  top: 6.5rem;
  align-self: start;
  padding: 1rem;
  border: 1px solid var(--demo-line);
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 16px 36px -30px rgb(15 23 42 / 0.4);
}

.inspector-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.85rem;
}

.inspector-head h3 {
  margin: 0 0 0.18rem;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.inspector-head p {
  margin: 0;
  color: var(--demo-muted);
  font-size: 0.71rem;
  line-height: 1.45;
}

.inspector-led {
  flex: 0 0 auto;
  width: 0.52rem;
  height: 0.52rem;
  margin-top: 0.2rem;
  border-radius: 999px;
  background: #cbd5e1;
  transition: background-color 180ms ease, box-shadow 180ms ease;
}

.inspector-led.is-live {
  background: #10b981;
  box-shadow: 0 0 0 4px rgb(16 185 129 / 0.14);
}

.inspector-actions {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 0.95rem;
}

.inspector-actions .mini-btn {
  width: 100%;
  padding: 0.48rem 0.62rem;
  text-align: left;
}

.inspector-block + .inspector-block {
  margin-top: 0.9rem;
}

.inspector-label {
  display: block;
  margin-bottom: 0.4rem;
  color: var(--demo-muted);
  font-size: 0.63rem;
  font-weight: 750;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.state-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.32rem;
}

.state-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.26rem 0.48rem;
  border: 1px solid #bfdbfe;
  border-radius: 6px;
  background: #eff6ff;
  color: #1d4ed8;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.65rem;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease;
}

.state-chip:hover {
  border-color: #93c5fd;
  background: #dbeafe;
}

.state-chip span {
  color: #64748b;
  font-size: 0.75rem;
  line-height: 1;
}

.state-empty {
  margin: 0;
  color: var(--demo-muted);
  font-size: 0.7rem;
  line-height: 1.5;
}

.state-code {
  display: block;
  overflow-x: auto;
  padding: 0.68rem 0.72rem;
  border-radius: 10px;
  background: #0f172a;
  color: #bfdbfe;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.64rem;
  line-height: 1.55;
  white-space: nowrap;
}

/* ==========================================================================
   Custom header content
   ========================================================================== */
.custom-heading {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  gap: 0.1rem;
}

.custom-title-row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
}

.custom-title {
  overflow: hidden;
  color: var(--demo-text);
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: -0.012em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.custom-depth {
  flex: 0 0 auto;
  padding: 0.08rem 0.3rem;
  border-radius: 4px;
  background: #eef2ff;
  color: #4338ca;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.58rem;
  font-weight: 600;
}

.custom-state {
  flex: 0 0 auto;
  padding: 0.08rem 0.36rem;
  border-radius: 999px;
  background: rgb(16 185 129 / 0.1);
  color: #047857;
  font-size: 0.57rem;
  font-weight: 750;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.custom-description {
  overflow: hidden;
  color: var(--demo-muted);
  font-size: 0.7rem;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.custom-kind {
  flex: 0 0 auto;
  padding: 0.16rem 0.4rem;
  border-radius: 999px;
  background: #f1f5f9;
  color: #64748b;
  font-size: 0.56rem;
  font-weight: 750;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.custom-kind--group {
  background: rgb(37 99 235 / 0.08);
  color: #1d4ed8;
}

/* ==========================================================================
   Install CTA
   ========================================================================== */
.section--install {
  padding-top: 4.5rem;
}

.install-card {
  position: relative;
  overflow: hidden;
  padding: 2.4rem;
  border-radius: 28px;
  background:
    radial-gradient(620px 300px at 88% -5%, rgb(79 70 229 / 0.5), transparent 65%),
    radial-gradient(480px 260px at 0% 105%, rgb(15 148 136 / 0.28), transparent 65%),
    linear-gradient(135deg, #0f172a, #172554 70%, #1e1b4b);
  box-shadow: 0 30px 60px -40px #1e3a8a;
  color: #ffffff;
}

.install-card::after {
  content: '';
  position: absolute;
  top: -7rem;
  right: -4rem;
  width: 18rem;
  height: 18rem;
  border: 1px solid rgb(255 255 255 / 0.08);
  border-radius: 50%;
  box-shadow: 0 0 0 3rem rgb(255 255 255 / 0.025),
    0 0 0 6rem rgb(255 255 255 / 0.02);
  pointer-events: none;
}

.install-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 2.2rem;
  align-items: center;
}

.install-grid > * {
  min-width: 0;
}

.install-eyebrow {
  display: inline-block;
  margin-bottom: 0.5rem;
  color: #93c5fd;
  font-size: 0.7rem;
  font-weight: 750;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.install-copy h2 {
  margin: 0 0 0.65rem;
  color: #ffffff;
  font-size: clamp(1.7rem, 3vw, 2.35rem);
  font-weight: 780;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.install-copy > p {
  max-width: 34rem;
  margin: 0;
  color: rgb(226 232 240 / 0.72);
  font-size: 0.9rem;
  line-height: 1.65;
}

.install-command {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
  margin-top: 1.25rem;
  padding: 0.55rem 0.6rem 0.55rem 0.9rem;
  border: 1px solid rgb(148 163 184 / 0.22);
  border-radius: 14px;
  background: rgb(2 6 23 / 0.52);
  backdrop-filter: blur(6px);
}

.install-command code {
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  color: #dbeafe;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.82rem;
  white-space: nowrap;
}

.copy-btn {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.35rem;
  padding: 0.46rem 0.68rem;
  border: 0;
  border-radius: 9px;
  background: #ffffff;
  color: #0f172a;
  font-family: inherit;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}

.copy-btn:hover {
  background: #dbeafe;
  transform: translateY(-1px);
}

.copy-btn:focus-visible {
  outline: 3px solid rgb(147 197 253 / 0.5);
  outline-offset: 2px;
}

.copy-btn svg {
  width: 0.9rem;
  height: 0.9rem;
}

.install-features {
  display: grid;
  gap: 0.5rem;
  margin-top: 1.15rem;
}

.install-feature {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: rgb(226 232 240 / 0.78);
  font-size: 0.77rem;
}

.install-feature svg {
  flex: 0 0 auto;
  width: 0.9rem;
  height: 0.9rem;
  color: #34d399;
}

.install-code-card {
  position: relative;
  min-width: 0;
  padding: 0.9rem 1rem 1rem;
  border: 1px solid rgb(148 163 184 / 0.22);
  border-radius: 18px;
  background: rgb(2 6 23 / 0.55);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.05);
  backdrop-filter: blur(8px);
}

.code-dots {
  display: flex;
  gap: 0.32rem;
  margin-bottom: 0.72rem;
}

.code-dots span {
  width: 0.46rem;
  height: 0.46rem;
  border-radius: 999px;
  background: rgb(148 163 184 / 0.28);
}

.install-code {
  margin: 0;
  max-width: 100%;
  overflow-x: auto;
  color: #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.72rem;
  line-height: 1.7;
}

.install-code code {
  background: none;
  padding: 0;
  color: inherit;
  font-size: inherit;
}

.code-keyword {
  color: #c4b5fd;
}
.code-string {
  color: #86efac;
}
.code-comment {
  color: #64748b;
}
.code-tag {
  color: #93c5fd;
}
.code-attr {
  color: #fbbf24;
}

/* ==========================================================================
   Footer
   ========================================================================== */
.demo-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: 3.5rem;
  padding: 2rem 0 2.4rem;
  border-top: 1px solid var(--demo-line);
  color: var(--demo-muted);
  font-size: 0.75rem;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-links a {
  color: var(--demo-muted);
  font-weight: 600;
  text-decoration: none;
  transition: color 160ms ease;
}

.footer-links a:hover {
  color: var(--demo-blue);
}

/* ==========================================================================
   Responsive
   ========================================================================== */
@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 2.4rem;
    padding-top: 3.5rem;
  }

  .hero-copy {
    max-width: 44rem;
  }

  .preview-shell {
    max-width: 680px;
  }

  .feature-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .controlled-layout {
    grid-template-columns: 1fr;
  }

  .inspector {
    position: static;
  }

  .inspector-actions {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .inspector-actions .mini-btn {
    width: auto;
  }

  .playground-layout {
    grid-template-columns: 1fr;
  }

  .playground-inspector {
    border-top: 1px solid var(--demo-line);
    border-left: 0;
  }

  .playground-log {
    max-height: 11rem;
  }
}

@media (max-width: 880px) {
  .demo-nav {
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .demo-nav-links {
    width: 100%;
    overflow-x: auto;
    padding-bottom: 0.15rem;
    scrollbar-width: none;
  }

  .demo-nav-links::-webkit-scrollbar {
    display: none;
  }

  .brand-sub {
    display: none;
  }

  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.8rem;
  }

  .prop-chips {
    justify-content: flex-start;
  }

  .install-grid {
    grid-template-columns: 1fr;
  }

  .panel-toolbar--playground {
    align-items: flex-start;
    flex-direction: column;
  }

  .panel-toolbar--playground .toolbar-actions {
    justify-content: flex-start;
    width: 100%;
  }

  .playground-switches {
    width: 100%;
  }
}

@media (max-width: 640px) {
  .shell {
    padding: 0 1rem;
  }

  .hero {
    padding-top: 2.75rem;
    padding-bottom: 2.25rem;
  }

  .hero h1 {
    font-size: clamp(2rem, 10vw, 2.65rem);
  }

  .hero-desc {
    font-size: 0.94rem;
  }

  .feature-strip {
    grid-template-columns: 1fr;
  }

  .demo-canvas {
    padding: 1rem;
  }

  .panel-toolbar {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.6rem;
  }

  .toolbar-actions {
    width: 100%;
  }

  .controlled-layout {
    padding: 1rem;
  }

  .playground-switches {
    gap: 0.4rem;
  }

  .control-field {
    flex: 1 1 6.5rem;
    min-width: 0;
  }

  .control-select {
    width: 100%;
  }

  .toggle-chip {
    flex: 1 1 auto;
  }

  .playground-inspector {
    padding: 1rem;
  }

  .playground-log {
    max-height: 9.5rem;
  }

  .install-card {
    padding: 1.5rem;
    border-radius: 22px;
  }

  .install-command {
    align-items: flex-start;
    flex-direction: column;
  }

  .copy-btn {
    align-self: flex-end;
  }

  .demo-footer {
    align-items: flex-start;
    flex-direction: column;
  }

  .preview-caption {
    font-size: 0.62rem;
  }

  .preview-url {
    display: none;
  }
}
</style>
