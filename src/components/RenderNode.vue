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
      @click="runEvent('click')"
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
      @click="runEvent('click')"
    />

    <el-card
      v-else-if="node.type === 'container'"
      :header="node.props.header"
      :shadow="node.props.shadow"
      :style="node.props.style"
      @click="runEvent('click')"
    >
      <render-node
        v-for="child in node.children || []"
        :key="child.id"
        :node="child"
      />
    </el-card>

    <div v-else @click="runEvent('click')"></div>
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

const runEvent = (eventName: 'click') => {
  const handler = props.node.props?.events?.[eventName];
  if (!handler) return;
  try {
    // 提供简单上下文，避免随意访问全局
    const fn = new Function('ctx', handler);
    fn({ node: props.node });
  } catch (err) {
    console.error('事件执行失败', err);
  }
};
</script>

