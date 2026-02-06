<template>
  <n-button quaternary circle size="small" @click="store.switchAppTheme">
    <template #icon>
      <Icon>
        <Moon v-if="store.isDarkTheme" />
        <Sun v-else />
      </Icon>
    </template>
  </n-button>
</template>

<script setup lang="ts">
import { Icon } from "@vicons/utils";
import { Sun, Moon } from "@vicons/carbon";
import { useTheme } from "@/store/theme";
const store = useTheme();
</script>
