import { defineClientConfig } from 'vuepress/client'

import UnderConstruction from "./comps/UnderConstruction.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("UnderConstruction", UnderConstruction);
  },
  setup() {},
  rootComponents: [],
})
