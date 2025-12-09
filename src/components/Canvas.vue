<template>
  <div class="canvas">
    <draggable
      v-model="nodes"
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
            <draggable
              v-model="element.children"
              item-key="id"
              :group="{ name: 'components', pull: true, put: true }"
              ghost-class="ghost"
              @end="onEnd"
            >
              <template #item="{ element: child }">
                <div
                  class="canvas-node"
                  :class="{ active: child.id === selectedId }"
                  @click.stop="select(child.id)"
                >
                  <div class="node-header">
                    <strong>{{ child.label }}</strong>
                    <el-button link type="danger" size="small" @click.stop="remove(child.id)">删除</el-button>
                  </div>
                  <div class="node-body">
                    <component-preview :node="child" />
                  </div>
                  <div v-if="child.children" class="canvas-children">
                    <!-- support deeper nesting -->
                    <component :is="NestedChildren" :parent="child" />
                  </div>
                </div>
              </template>
            </draggable>
          </div>
        </div>
      </template>
    </draggable>
    <div v-if="!nodes.length" class="empty-hint">拖拽左侧组件到此区域</div>
  </div>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable';
import { storeToRefs } from 'pinia';
import ComponentPreview from './ComponentPreview.vue';
import { useSchemaStore } from '../store/schema';
import NestedChildren from './NestedChildren.vue';

const store = useSchemaStore();
const { nodes, selectedId } = storeToRefs(store);

const select = (id: string) => store.selectNode(id);
const remove = (id: string) => store.removeNode(id);

const onEnd = () => {
  // vuedraggable already mutated the list; ensure reactivity
  nodes.value = [...nodes.value];
};
</script>

<style scoped>
.node-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.node-body {
  font-size: 13px;
}
.empty-hint {
  color: #909399;
  text-align: center;
  padding: 30px 0;
}
.ghost {
  opacity: 0.3;
}
</style>

