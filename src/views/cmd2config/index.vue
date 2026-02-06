<template>
  <Editor :input-default-value="defaultInputValue" :converter="composerize" />
</template>

<script lang="ts" setup>
import composerize from "composerize";
import Editor from "@/components/editor/index.vue";
const defaultInputValue = `docker run -p 80:80 -v /var/run/docker.sock:/tmp/docker.sock:ro --restart always --log-opt max-size=1g nginx`;
</script>
