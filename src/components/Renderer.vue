<template>
  <div class="renderer">
    <render-node v-for="node in list" :key="node.id" :node="node" />
    <div v-if="!list.length" class="empty">暂无组件</div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useSchemaStore } from '../store/schema';
import RenderNode from './RenderNode.vue';

const store = useSchemaStore();
const { nodes } = storeToRefs(store);
const list = computed(() => nodes.value);
</script>

<style scoped>
.renderer {
  min-height: 300px;
}
.empty {
  color: #909399;
}
</style>

