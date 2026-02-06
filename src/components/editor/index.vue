<template>
  <div class="flex h-full min-h-150 py-4">
    <div class="px-1 w-5/10">
      <n-input v-model:value="input" class="w-full h-full" type="textarea" placeholder="请输入需要转换的内容" />
    </div>

    <slot></slot>

    <div class="px-1 w-5/10">
      <n-input v-model:value="output" class="w-full h-full" type="textarea" placeholder="转换后的结果" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";

const props = defineProps<{
  inputDefaultValue: string;
  converter: (input: string) => string;
}>();

const input = ref<string>(props.inputDefaultValue);
const output = computed<string>(() => {
  return props.converter(input.value);
});
</script>
