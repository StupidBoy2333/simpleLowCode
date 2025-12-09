<template>
  <div>
    <component
      :is="previewComponent"
      v-bind="node.props"
      style="width: 100%"
    >
      <template v-if="node.type === 'button'">{{ node.props.text }}</template>
      <template v-else-if="node.type === 'input'"></template>
    </component>
    <template v-if="node.type === 'title'">
      <component :is="`h${node.props.level || 3}`" :style="node.props.style">{{ node.props.text }}</component>
    </template>
    <template v-else-if="node.type === 'text'">
      <div :style="node.props.style">{{ node.props.text }}</div>
    </template>
    <template v-else-if="node.type === 'container'">
      <div class="container-preview" :style="node.props.style">{{ node.props.header }}</div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ElButton, ElImage, ElInput, ElCard } from 'element-plus';
import type { LowcodeNode } from '../store/schema';

const props = defineProps<{
  node: LowcodeNode;
}>();

const previewComponent = computed(() => {
  switch (props.node.type) {
    case 'button':
      return ElButton;
    case 'image':
      return ElImage;
    case 'input':
      return ElInput;
    case 'container':
      return ElCard;
    default:
      return 'div';
  }
});
</script>

<style scoped>
.container-preview {
  color: #606266;
}
</style>

