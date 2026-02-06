<template>
  <Editor :input-default-value="defaultInputValue" :converter="conveter">
    <div class="w-1/12">
      <n-select v-model:value="selected" :options="options" />
    </div>
  </Editor>
</template>

<script lang="ts" setup>
import composeverter from "composeverter";
import Editor from "@/components/editor/index.vue";
import { ref } from "vue";

const defaultInputValue = `version: '3.3'
services:
    nginx:
        ports:
            - '80:80'
        volumes:
            - '/var/run/docker.sock:/tmp/docker.sock:ro'
        restart: always
        logging:
            options:
                max-size: 1g
        image: nginx`;

const options = [
  { label: "v* -> latest", value: "latest" },
  { label: "v1 -> v2", value: "v1->v2" },
  { label: "v1 -> v3", value: "v1->v3" },
  { label: "v2 -> v3", value: "v2->v3" },
  { label: "v3 -> v2", value: "v3->v2" },
];
const selected = ref<string>(options[0].value);

/**
 * 将 input 字符串从 composeverter 的某个版本迁代到另一个版本
 * @param {string} input 需要被迁代的 docker-compose 文件内容
 * @return {string} 迁代后的 docker-compose 文件内容
 * @throws {Error} 如果不知道对应的 converter
 */
function conveter(input: string) {
  const mapping = {
    "latest": composeverter.migrateToCommonSpec,
    "v1->v2": composeverter.migrateFromV1ToV2x,
    "v1->v3": [composeverter.migrateFromV1ToV2x, composeverter.migrateFromV2xToV3x],
    "v2->v3": composeverter.migrateFromV2xToV3x,
    "v3->v2": composeverter.migrateFromV3xToV2x,
  }

  let result = input;
  const converter = mapping[selected.value];

  if (!converter) {
    throw new Error(`Unknown converter: ${selected.value}`);
  }

  if (!Array.isArray(converter)) {
    return converter(result);
  }

  for (const c of converter) {
    result = c(result);
  }

  return result;
}
</script>
