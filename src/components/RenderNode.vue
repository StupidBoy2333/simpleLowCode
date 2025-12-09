<template>
  <div>
    <component v-if="node.type === 'title'" :is="`h${node.props.level || 3}`" :style="node.props.style">
      {{ node.props.text }}
    </component>

    <div v-else-if="node.type === 'text'" :style="node.props.style">{{ node.props.text }}</div>

    <el-button
      v-else-if="node.type === 'button'"
      :type="node.props.type"
      :style="node.props.style"
    >
      {{ node.props.text }}
    </el-button>

    <el-input
      v-else-if="node.type === 'input'"
      v-model="model"
      :placeholder="node.props.placeholder"
      :style="node.props.style"
    />

    <el-image
      v-else-if="node.type === 'image'"
      :src="node.props.src"
      :fit="node.props.fit"
      :style="node.props.style"
    />

    <el-card
      v-else-if="node.type === 'container'"
      :header="node.props.header"
      :shadow="node.props.shadow"
      :style="node.props.style"
    >
      <render-node
        v-for="child in node.children || []"
        :key="child.id"
        :node="child"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import type { LowcodeNode } from '../store/schema';

const props = defineProps<{
  node: LowcodeNode;
}>();

const model = ref('');
watchEffect(() => {
  model.value = props.node.props.modelValue || '';
});
</script>

