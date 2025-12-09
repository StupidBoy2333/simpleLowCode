<template>
  <div>
    <h3>组件库</h3>
    <p class="text-muted">拖拽到画布即可生成实例</p>
    <draggable
      :list="palette"
      :clone="clone"
      item-key="type"
      :sort="false"
      :group="{ name: 'components', pull: 'clone', put: false }"
    >
      <template #item="{ element }">
        <div class="palette-item">
          <span>{{ element.label }}</span>
          <el-tag size="small" type="info">{{ element.type }}</el-tag>
        </div>
      </template>
    </draggable>
  </div>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable';
import { storeToRefs } from 'pinia';
import { useSchemaStore, type ComponentType, type LowcodeNode } from '../store/schema';

const store = useSchemaStore();
const { palette } = storeToRefs(store);

const clone = (item: { type: ComponentType }): LowcodeNode => {
  return store.createNode(item.type);
};
</script>

<style scoped>
.text-muted {
  color: #909399;
  font-size: 12px;
  margin: 0 0 10px;
}
</style>

