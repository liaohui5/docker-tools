<template>
  <n-card title="注意" size="small">
    <div>本项目只是对已有的项目做了汉化和整合, 请支持原作者</div>
    <ul class="flex">
      <li v-for="item of projects" class="w-1/3">
        <span>{{ item.name }}</span>
        <span class="mx-1">{{ item.desc }}</span>
        <a class="mx-1 text-info" :href="item.url" target="_blank">在线体验</a>
        <a class="mx-1 text-info" :href="item.github" target="_blank">源码仓库</a>
      </li>
    </ul>
  </n-card>
</template>

<script lang="ts" setup>
const projects = [
  {
    name: "decomposerize",
    desc: "配置转命令",
    url: "https://www.decomposerize.com/",
    github: "https://github.com/composerize/decomposerize",
  },
  {
    name: "composerize",
    desc: "命令转配置",
    url: "https://www.composerize.com/",
    github: "https://github.com/composerize/composerize",
  },
  {
    name: "composeverter",
    desc: "配置版本转换",
    url: "https://www.composeverter.com/",
    github: "https://github.com/outilslibre/composeverter",
  },
];
</script>
