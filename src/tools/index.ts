export * from "./color";
export * as notify from "./notify";
export * as progress from "./progress";

/**
 * 仅在开发环境下输出日志信息
 * @param {...*} args - 要打印的参数列表
 */
export function log(...args: Array<unknown>) {
  if (import.meta.env.DEV) {
    console.log(...args);
  }
}

/**
 * 将主题设置到 html 标签上方便 tailwindcss 选择器匹配
 * @param {"light" | "dark"} theme - 主题
 */
export function setHtmlTheme(theme: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", theme);
}
