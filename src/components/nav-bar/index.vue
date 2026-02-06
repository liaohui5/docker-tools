<template>
  <header class="w-full h-[50px] items-center flex py-2 px-4">
    <div>
      <!-- logo -->
      <img src="/vite.svg" />
    </div>

    <ul tag="ul" class="navs flex-1 inline-flex items-center justify-start">
      <template v-for="item in routes">
        <li class="px-4">
          <router-link class="hover:cursor-pointer" :to="item">{{ item.meta?.title }}</router-link>
        </li>
      </template>
    </ul>

    <div class="inline-flex items-center">
      <theme-switcher />
    </div>
  </header>
</template>

<script setup lang="ts">
import ThemeSwitcher from "./theme-switcher.vue";
import { routes } from "@/router";
</script>

<style scoped>
.router-link-active {
  color: var(--color-info);
}
</style>
