<template>
  <div class="nested-accordion" :class="['accordion-level-' + level]">
    <div
      v-for="(item, index) in items"
      :key="item.id || index"
      class="accordion-item"
    >
      <div class="accordion-header">
        <slot
          :item="item"
          :level="level"
          :isOpen="isItemOpen(item)"
          :toggle="() => toggleItem(item)"
        />
      </div>

      <div
        v-if="isItemOpen(item) && item.children && item.children.length"
        class="accordion-children"
      >
        <nested-vue-accordion
          :items="item.children"
          :level="level + 1"
          v-slot="slotProps"
        >
          <slot v-bind="slotProps" />
        </nested-vue-accordion>
      </div>
    </div>
  </div>
</template>

<script>
import { v4 as uuidv4 } from "uuid";

export default {
  name: "NestedVueAccordion",
  props: {
    items: {
      type: Array,
      required: true,
    },
    level: {
      type: Number,
      required: true,
    },
    // Option to control if multiple items can be open at the same level
    allowMultipleOpen: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      openItems: new Set(), // Using a Set for efficient tracking of open items
    };
  },
  methods: {
    ensureItemId(item) {
      if (!item.id) {
        item.id = uuidv4();
      }
      return item.id;
    },
    toggleItem(item) {
      const itemId = this.ensureItemId(item);
      if (this.openItems.has(itemId)) {
        this.openItems.delete(itemId); // Close the item
      } else {
        if (!this.allowMultipleOpen) {
          // Close other items at the same level
          const parentItemId = this.getParentItemId(item);
          this.openItems = new Set(
            [...this.openItems].filter((id) => {
              const openItem = this.findItemById(id, this.items);
              return (
                !openItem ||
                this.getParentItemId(openItem) !== parentItemId ||
                openItem.level !== this.level
              );
            })
          );
        }
        this.openItems.add(itemId); // Open the item
      }
    },
    isItemOpen(item) {
      return this.openItems.has(this.ensureItemId(item));
    },
    getParentItemId(item) {
      // This is a basic way to try and infer the parent.
      // For more complex scenarios, you might need to pass parent IDs in your data.
      const index = this.items.indexOf(item);
      if (this.level > 0 && index !== -1) {
        // We can't reliably get the *direct* parent ID without more info in the data.
        // This attempts to find another open item at the *previous* level.
        for (const openItemId of this.openItems) {
          const openItem = this.findItemById(
            openItemId,
            this.$parent.yourDynamicData
          ); // Adjust based on your App.vue data structure
          if (
            openItem &&
            openItem.children &&
            openItem.children.includes(item)
          ) {
            return openItemId;
          }
        }
      }
      return null;
    },
    findItemById(id, items) {
      for (const item of items) {
        if (item.id === id) {
          return item;
        }
        if (item.children) {
          const found = this.findItemById(id, item.children);
          if (found) {
            return found;
          }
        }
      }
      return null;
    },
  },
};
</script>

<style scoped>
.nested-accordion {
  /* Styles for the nested accordion container */
}

.accordion-item {
  /* Styles for each accordion item */
}

.accordion-header {
  /* Styles for the accordion header */
}

.accordion-children {
  /* Styles for the nested children container */
  padding-left: 15px; /* Indentation for child levels */
}
</style>
