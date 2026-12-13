import { defineUserConfig, Plugin } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  locales: {
    "/": {
      lang: "zh-CN",
      title: "ClassFabric 文档",
      description: "ClassFabric 的文档",
    },
    "/en-us/": {
      lang: "en-US",
      title: "ClassFabric Documentation",
      description: "documentation of ClassFabric",
    },
  },
  theme
  // 和 PWA 一起启用
  // shouldPrefetch: false,
});
