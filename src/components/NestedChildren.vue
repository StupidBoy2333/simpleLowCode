<template>
  <draggable
    v-model="parent.children"
    item-key="id"
    :group="{ name: 'components', pull: true, put: true }"
    ghost-class="ghost"
    @end="onEnd"
  >
    <template #item="{ element }">
      <div
        class="canvas-node"
        :class="{ active: element.id === selectedId }"
        @click.stop="select(element.id)"
      >
        <div class="node-header">
          <strong>{{ element.label }}</strong>
          <el-button link type="danger" size="small" @click.stop="remove(element.id)">删除</el-button>
        </div>
        <div class="node-body">
          <component-preview :node="element" />
        </div>
        <div v-if="element.children" class="canvas-children">
          <component :is="NestedChildren" :parent="element" />
        </div>
      </div>
    </template>
  </draggable>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable';
import { storeToRefs } from 'pinia';
import ComponentPreview from './ComponentPreview.vue';
import { useSchemaStore, type LowcodeNode } from '../store/schema';
import NestedChildren from './NestedChildren.vue';

defineProps<{
  parent: LowcodeNode;
}>();

const store = useSchemaStore();
const { selectedId } = storeToRefs(store);

const select = (id: string) => store.selectNode(id);
const remove = (id: string) => store.removeNode(id);
const onEnd = () => {
  // force update
};
</script>

<style scoped>
.canvas-node {
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  padding: 8px;
  margin-bottom: 8px;
  background: #fff;
  cursor: pointer;
}
.canvas-node.active {
  border-color: #409eff;
  box-shadow: 0 0 0 1px rgba(64, 158, 255, 0.35);
}
.node-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.canvas-children {
  border: 1px dashed #ebeef5;
  border-radius: 6px;
  padding: 8px;
  margin-top: 8px;
  background: #f9fafc;
}
.node-body {
  font-size: 13px;
}
.ghost {
  opacity: 0.3;
}
</style>

