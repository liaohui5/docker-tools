# docker-tools

这是一个基于 `Vue 3` + `Vite` 的前端工具集,用于在 Docker Compose 与命令/配置间互相转换和编辑
项目整合了多个转换库(例如 `composeverter` / `composerize` / `decomposerize`),并提供汉化版本和可交互的编辑器与视图,方便生成、查看与转换 Compose 配置

## 特性

- Compose ↔ 命令转换: 使用 `composeverter`/`composerize`/`decomposerize` 实现互转。
- 可视化编辑器: 内建编辑器组件用于修改和预览配置。
- UI 组件库\*\*: 使用 `naive-ui` 提供一致的界面样式。

## 本地开发

- 安装依赖: `pnpm install`
- 启动开发服务: `pnpm run dev`
- 构建生产包: `pnpm run build`
- 预览构建结果: `pnpm run preview`

## 以 Docker 运行

- 使用 Dockerfile 构建镜像:

```bash
docker build -t docker-tools .
docker run -p 8080:8080 docker-tools
```

- 使用 `docker-compose` (若需要本地编排示例):

```bash
docker-compose up --build
```

## 感谢

- [composerize/decomposerize](https://github.com/composerize/decomposerize)
- [composerize/composerize](https://github.com/composerize/composerize)
- [outilslibre/composeverter](https://github.com/outilslibre/composeverter)

## 许可证

- 本项目使用 MIT 许可证,详见仓库根目录的 `LICENSE`。
