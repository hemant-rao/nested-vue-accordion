<template>
  <div id="main-app">
    <MultilevelAccordion type="submit" :items="yourDynamicData">
      Submit
    </MultilevelAccordion>
    <!-- <multilevel-accordion :items="yourDynamicData" /> -->
  </div>
</template>
<script>
import { MultilevelAccordion } from "multilevel-accordion";
// import MultilevelAccordion from "./components/MultilevelAccordion.vue";
export default {
  name: "app",
  components: {
    // NestedAccordion,
    // MultilevelAccordion,
    MultilevelAccordion: MultilevelAccordion,
  },
  data() {
    return {
      yourDynamicData: [
        {
          title: "List Item 111",
          content: "Content for List Item 1",
          children: [
            {
              title: "Child Item 1.1",
              content: "Content for Child Item 1.1",
              children: [
                {
                  title: "Grandchild Item 1.1.1",
                  content: "Content for Grandchild Item 1.1.1",
                },
                {
                  title: "Grandchild Item 1.1.2",
                  content: "Content for Grandchild Item 1.1.2",
                },
              ],
            },
            {
              title: "Child Item 1.2",
              content: "Content for Child Item 1.2",
              children: [
                {
                  title: "Grandchild Item 1.2.1",
                  content: "Content for Grandchild Item 1.2.1",
                  children: [
                    {
                      title: "Grandchild ItemBBBBBBBB 1.2.1",
                      content: "Content for Grandchild Item 1.2.1",
                    },
                    {
                      title: "Grandchild ItemCCCCCCCCC 1.2.1",
                      content: "Content for Grandchild Item 1.2.2",
                    },
                  ],
                },
                {
                  title: "Grandchild Item 1.2.1",
                  content: "Content for Grandchild Item 1.2.2",
                },
              ],
            },
            {
              title: "Child Item 1.3",
              content: "Content for Child Item 1.3",
              children: [
                {
                  title: "Grandchild Item 1.3.1",
                  content: "Content for Grandchild Item 1.3.1",
                },
                {
                  title: "Grandchild Item 1.3.2",
                  content: "Content for Grandchild Item 1.3.2",
                },
                // ... more nested children if needed
              ],
            },
          ],
        },
        // ... more list items with potential nested children
      ],
      isDisabled: false,
    };
  },
  methods: {
    handleClick() {
      console.log("Custom button clicked!");
    },
  },
};
</script>
<style>
@import url("@/assets/global.css");
</style>
