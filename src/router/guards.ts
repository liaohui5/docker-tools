import type { Router } from "vue-router";
import { log, progress } from "@/tools";

/**
 * 设置路由守卫
 * @param {VueRouter} router - vue-router 实例
 */
export function setupRouterGuards(router: Router) {
  setupProgressGuard(router);
  setupLoggerGuard(router);
}

/**
 * 开发阶段会输出 router 调试信息
 * @param {VueRouter} router - vue-router 实例
 */
export function setupLoggerGuard(router: Router) {
  router.beforeEach(() => {
    log("=> beforeEach:", router);
  });
  router.afterEach(() => {
    log("=> afterEach:", router);
  });
}

/**
 * 进度条路由首页(表示加载状态)
 * @param {VueRouter} router - vue-router 实例
 * @description
 * 1. 切换路由之前开启进度条
 * 2. 切换路由之后关闭进度条
 */
export function setupProgressGuard(router: Router) {
  router.beforeEach(() => {
    progress.start();
  });
  router.afterEach(() => {
    progress.done();
  });
}
