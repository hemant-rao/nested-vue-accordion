<template>
  <div id="main-app">
    <div class="accordion-parent">
      <nested-vue-accordion
        :items="yourDynamicData"
        :level="0"
        v-slot="{ item, level, isOpen, toggle }"
      >
        <div
          class="accordion-item"
          :style="{
            backgroundColor:
              level === 0 ? '#ffffff' : level === 1 ? '#fcfcfc' : '#f8f8f8',
          }"
        >
          <div class="accordion-wrapper">
            <div
              class="accordion-header"
              :class="[isOpen ? 'isOpen' : 'isCollapsed']"
              @click="
                item.children && item.children.length > 0 ? toggle() : () => {}
              "
            >
              <span
                v-if="item.children && item.children.length > 0"
                class="toggle-icon"
              >
                <span class="toggle-icon">{{ isOpen ? "🔽" : "▶️" }}</span>
              </span>
              <span class="accordion-title">{{ item.title }}</span>
            </div>
          </div>
          <transition name="accordion-fade">
            <div v-if="isOpen" class="accordion-content">
              <img
                v-if="item.image"
                :src="item.image"
                class="accordion-img"
                alt="Image"
              />
              <a
                v-if="item.link"
                :href="item.link"
                target="_blank"
                class="accordion-link"
              >
                Visit Link
              </a>
              <slot v-if="$slots.default" :item="item" :level="level"></slot>
            </div>
          </transition>
        </div>
      </nested-vue-accordion>
    </div>
  </div>
</template>

<script>
import NestedVueAccordion from "./components/MultilevelAccordion.vue";

export default {
  name: "App",
  components: {
    NestedVueAccordion,
  },
  data() {
    return {
      yourDynamicData: [
        {
          title: "Parent A",
          link: "https://google.com",
          image:
            "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/external-link-512.png",
          children: [
            {
              title: "Child A1",
              link: "https://example.com/child-a1",
              image:
                "https://cdn0.iconfinder.com/data/icons/heroicons-ui/24/icon-desktop-512.png",
              children: [
                {
                  title: "Child A1.1",
                  link: "https://example.com/child-a1-1",
                  image:
                    "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/clock-512.png",
                  children: [
                    {
                      title: "Child A1.1.1",
                      link: "https://example.com/child-a1-1-1",
                      image:
                        "https://cdn2.iconfinder.com/data/icons/heroicons-ui/24/icon-chat-512.png",
                      children: [
                        {
                          title: "Child A1.1.1.1",
                          link: "https://example.com/child-a1-1-1-1",
                          image:
                            "https://cdn3.iconfinder.com/data/icons/heroicons-ui/24/icon-shield-check-512.png",
                          children: [],
                        },
                      ],
                    },
                    {
                      title: "Child A1.1.2",
                      link: "https://example.com/child-a1-1-2",
                      image:
                        "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/icon-cog-512.png",
                      children: [],
                    },
                  ],
                },
                { title: "Child A1.2" },
              ],
            },
            { title: "Child A2" },
          ],
        },
        {
          title: "Parent B",
          link: "https://google.com",
          image:
            "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/external-link-512.png",
          children: [
            {
              title: "Child B1",
              link: "https://example.com/child-b1",
              image:
                "https://cdn0.iconfinder.com/data/icons/heroicons-ui/24/icon-desktop-512.png",
              children: [
                {
                  title: "Child B1.1",
                  link: "https://example.com/child-b1-1",
                  image:
                    "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/clock-512.png",
                  children: [
                    {
                      title: "Child B1.1.1",
                      link: "https://example.com/child-b1-1-1",
                      image:
                        "https://cdn3.iconfinder.com/data/icons/heroicons-ui/24/icon-cloud-upload-512.png",
                      children: [
                        {
                          title: "Child B1.1.1.1",
                          link: "https://example.com/child-b1-1-1-1",
                          image:
                            "https://cdn4.iconfinder.com/data/icons/heroicons-ui/24/icon-key-512.png",
                          children: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            { title: "Child B2" },
            {
              title: "Child B3",
              link: "https://example.com/child-b3",
              image:
                "https://cdn2.iconfinder.com/data/icons/heroicons-ui/24/icon-chat-512.png",
              children: [
                {
                  title: "Child B3.1",
                  link: "https://example.com/child-b3-1",
                  image:
                    "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/icon-folder-open-512.png",
                  children: [],
                },
              ],
            },
          ],
        },
        {
          title: "Parent C",
          link: "https://google.com",
          image:
            "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/external-link-512.png",
          children: [
            {
              title: "Child C1",
              link: "https://example.com/child-c1",
              image:
                "https://cdn0.iconfinder.com/data/icons/heroicons-ui/24/icon-desktop-512.png",
              children: [],
            },
          ],
        },
        {
          title: "Parent D",
          link: "https://google.com",
          image:
            "https://cdn1.iconfinder.com/data/icons/heroicons-ui/24/external-link-512.png",
          children: [],
        },
      ],
    };
  },
};
</script>

<style scoped>
.accordion-parent {
  padding-left: 10px;
  margin-left: 10px;
}

.accordion-item {
  position: relative;
  margin: 0.4rem 0;
  border-left: 2px dashed #dcdcdc; /* Border for child/parent visual connection */
}

.accordion-wrapper {
  padding-left: 0; /* Padding is applied only to this wrapper */
}

.accordion-header {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  background: #fdfdfd;
  border: 1px solid #eee;
  cursor: pointer;
  transition: background 0.2s;
}

.accordion-header:hover {
  background: #f3f6fa;
}

.accordion-content {
  position: relative;
  margin-top: 0.5rem;
  padding: 0.6rem 1rem;
  background-color: #f9f9f9;
  border-radius: 6px;
}

.accordion-title {
  font-weight: 500;
  color: #444;
}

.toggle-icon {
  margin-right: 10px;
}
.accordion-img {
  width: 32px;
  height: 32px;
}

.accordion-fade-enter-active,
.accordion-fade-leave-active {
  transition: opacity 0.3s ease;
}

.accordion-fade-enter-from,
.accordion-fade-leave-to {
  opacity: 0;
}
</style>
