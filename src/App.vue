<template>
  <div id="main-app">
    <NestedVueAccordion type="submit" :items="yourDynamicData">
      Submit
    </NestedVueAccordion>
    <!-- <nested-vue-accordion :items="yourDynamicData" /> -->
  </div>
</template>
<script>
import { NestedVueAccordion } from "nested-vue-accordion";
// import MultilevelAccordion from "./components/MultilevelAccordion.vue";
export default {
  name: "app",
  components: {
    // NestedAccordion,
    // MultilevelAccordion,
    NestedVueAccordion: NestedVueAccordion,
  },
  data() {
    return {
      yourDynamicData: [
        {
          title: "Category A",
          children: [
            {
              title: "Subcategory 1",
              children: [
                {
                  title: "Item 1",
                },
                {
                  title: "Item 2",
                },
              ],
            },
            {
              title: "Subcategory 2",
              children: [
                {
                  title: "Item 3",
                },
                {
                  title: "Item 4",
                },
              ],
            },
          ],
        },
        {
          title: "Category B",
          children: [
            {
              title: "Subcategory 3",
              children: [
                {
                  title: "Item 5",
                },
                {
                  title: "Item 6",
                },
              ],
            },
            {
              title: "Subcategory 4",
              children: [
                {
                  title: "Item 7",
                },
                {
                  title: "Item 8",
                },
              ],
            },
          ],
        },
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
