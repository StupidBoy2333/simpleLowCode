<template>
  <component
    :is="resolvedComponent"
    v-bind="componentProps"
    v-on="componentListeners"
  >
    <template v-if="node.type === 'button'" #default>
      {{ node.props.text }}
    </template>
    <template v-else-if="node.type === 'title'" #default>
      {{ node.props.text }}
    </template>
    <template v-else-if="node.type === 'text'" #default>
      {{ node.props.text }}
    </template>
    <template v-else-if="node.type === 'container'" #default>
      <render-node
        v-for="child in node.children || []"
        :key="child.id"
        :node="child"
      />
    </template>
  </component>
</template>

<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import { ElButton, ElCard, ElImage, ElInput } from 'element-plus';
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

const resolvedComponent = computed(() => {
  switch (props.node.type) {
    case 'button':
      return ElButton;
    case 'input':
      return ElInput;
    case 'image':
      return ElImage;
    case 'container':
      return ElCard;
    case 'title':
      return `h${props.node.props.level || 3}`;
    case 'text':
      return 'div';
    default:
      return 'div';
  }
});

const componentProps = computed(() => {
  const base = { style: props.node.props.style || {} };
  switch (props.node.type) {
    case 'button':
      return { ...base, type: props.node.props.type };
    case 'input':
      return {
        ...base,
        modelValue: model.value,
        placeholder: props.node.props.placeholder,
        'onUpdate:modelValue': (val: string) => {
          model.value = val;
        }
      };
    case 'image':
      return { ...base, src: props.node.props.src, fit: props.node.props.fit };
    case 'container':
      return { ...base, header: props.node.props.header, shadow: props.node.props.shadow };
    case 'title':
      return base;
    case 'text':
      return base;
    default:
      return base;
  }
});

const componentListeners = computed(() => {
  const listeners: Record<string, any> = {};
  // 当前示例仅做 click 事件演示，可扩展其他事件类型
  listeners.click = () => runEvent('click');
  return listeners;
});
</script>

