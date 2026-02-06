import type { RouteRecordRaw } from "vue-router";
import Cmd2config from "@/views/cmd2config/index.vue";
import Config2cmd from "@/views/config2cmd/index.vue";
import Composeverter from "@/views/composeverter/index.vue";

export enum RouteNames {
  CMD2CONFIG = "cmd2config",
  CONFIG2CMD = "config2cmd",
  COMPOSEVERTER = "composeverter",
}

export const routes: RouteRecordRaw[] = [
  {
    path: `/${RouteNames.CMD2CONFIG}`,
    name: RouteNames.CMD2CONFIG,
    component: Cmd2config,
    meta: {
      title: "命令转配置",
    },
  },
  {
    path: `/${RouteNames.CONFIG2CMD}`,
    name: RouteNames.CONFIG2CMD,
    component: Config2cmd,
    meta: {
      title: "配置转命令",
    },
  },
  {
    path: `/${RouteNames.COMPOSEVERTER}`,
    name: RouteNames.COMPOSEVERTER,
    component: Composeverter,
    meta: {
      title: "版本兼容转换",
    },
  },
  {
    // 默认路由: 如果没匹配到就重定向到 Cmd2config
    path: "/:pathMatch(.*)*",
    redirect: { name: RouteNames.CMD2CONFIG },
  },
];
