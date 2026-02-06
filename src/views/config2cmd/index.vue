<template>
  <Editor :input-default-value="defaultInputValue" :converter="decomposerize" />
</template>

<script lang="ts" setup>
import decomposerize from "decomposerize";
import Editor from "@/components/editor/index.vue";
const defaultInputValue = `---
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
</script>
