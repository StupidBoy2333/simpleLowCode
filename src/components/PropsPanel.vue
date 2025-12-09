<template>
  <div>
    <h3>属性面板</h3>
    <div v-if="!selectedNode" class="empty">请选择画布中的组件</div>
    <el-form v-else label-width="96px" size="small">
      <el-form-item label="ID">
        <el-input v-model="selectedNode.id" disabled />
      </el-form-item>
      <el-form-item label="类型">
        <el-tag>{{ selectedNode.type }}</el-tag>
      </el-form-item>

      <template v-if="selectedNode.type === 'title'">
        <el-form-item label="标题文本">
          <el-input v-model="form.text" @change="sync" />
        </el-form-item>
        <el-form-item label="层级">
          <el-input-number v-model="form.level" :min="1" :max="6" @change="sync" />
        </el-form-item>
      </template>

      <template v-else-if="selectedNode.type === 'text'">
        <el-form-item label="文本">
          <el-input type="textarea" v-model="form.text" @change="sync" />
        </el-form-item>
      </template>

      <template v-else-if="selectedNode.type === 'button'">
        <el-form-item label="文本">
          <el-input v-model="form.text" @change="sync" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="form.type" @change="sync">
            <el-option label="主要" value="primary" />
            <el-option label="成功" value="success" />
            <el-option label="信息" value="info" />
            <el-option label="警告" value="warning" />
            <el-option label="危险" value="danger" />
          </el-select>
        </el-form-item>
      </template>

      <template v-else-if="selectedNode.type === 'image'">
        <el-form-item label="图片地址">
          <el-input v-model="form.src" @change="sync" />
        </el-form-item>
        <el-form-item label="填充模式">
          <el-select v-model="form.fit" @change="sync">
            <el-option v-for="fit in fits" :key="fit" :label="fit" :value="fit" />
          </el-select>
        </el-form-item>
      </template>

      <template v-else-if="selectedNode.type === 'input'">
        <el-form-item label="占位符">
          <el-input v-model="form.placeholder" @change="sync" />
        </el-form-item>
        <el-form-item label="默认值">
          <el-input v-model="form.modelValue" @change="sync" />
        </el-form-item>
      </template>

      <template v-else-if="selectedNode.type === 'container'">
        <el-form-item label="标题">
          <el-input v-model="form.header" @change="sync" />
        </el-form-item>
        <el-form-item label="阴影">
          <el-select v-model="form.shadow" @change="sync">
            <el-option label="从不" value="never" />
            <el-option label="悬停" value="hover" />
            <el-option label="总是" value="always" />
          </el-select>
        </el-form-item>
      </template>

      <el-divider />
      <h4>事件</h4>
      <el-form-item label="点击事件">
        <el-input
          type="textarea"
          rows="4"
          v-model="form.events.click"
          placeholder="示例：alert('clicked'); 或 console.log(ctx.node)"
          @change="sync"
        />
        <p class="tip">运行时在点击组件时执行，ctx = { node }。</p>
      </el-form-item>

      <el-divider />
      <h4>通用样式</h4>
      <el-form-item label="颜色">
        <div class="style-row">
          <el-color-picker v-model="form.style.color" @change="sync" />
          <el-input v-model="form.style.color" style="flex:1" @change="sync" />
        </div>
      </el-form-item>
      <el-form-item label="字体大小">
        <el-input v-model="form.style.fontSize" placeholder="如 16px" @change="sync" />
      </el-form-item>
      <el-form-item label="字体粗细">
        <el-input v-model="form.style.fontWeight" placeholder="normal / 600" @change="sync" />
      </el-form-item>
      <el-form-item label="外边距">
        <el-input v-model="form.style.margin" placeholder="如 8px 0" @change="sync" />
      </el-form-item>
      <el-form-item label="内边距">
        <el-input v-model="form.style.padding" placeholder="如 8px" @change="sync" />
      </el-form-item>
      <el-form-item label="宽度">
        <el-input v-model="form.style.width" placeholder="如 100%" @change="sync" />
      </el-form-item>
      <el-form-item label="高度">
        <el-input v-model="form.style.height" placeholder="如 200px" @change="sync" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useSchemaStore } from '../store/schema';

const store = useSchemaStore();
const { selectedNode } = storeToRefs(store);

const form = reactive<Record<string, any>>({ style: {}, events: {} });
const fits = ['fill', 'contain', 'cover', 'none', 'scale-down'];

watch(
  selectedNode,
  (val) => {
    if (val) {
      // reset form to avoid残留
      Object.keys(form).forEach((k) => delete (form as any)[k]);
      const next = {
        ...val.props,
        style: { ...(val.props.style || {}) },
        events: { ...(val.props.events || {}) }
      };
      Object.assign(form, next);
      if (!form.style) form.style = {};
      if (!form.events) form.events = {};
    }
  },
  { immediate: true }
);

const sync = () => {
  if (selectedNode.value) {
    store.updateNodeProps(selectedNode.value.id, {
      ...form,
      style: { ...(form.style || {}) },
      events: { ...(form.events || {}) }
    });
  }
};
</script>

<style scoped>
.empty {
  color: #909399;
  font-size: 13px;
}
.style-row {
  display: flex;
  gap: 8px;
  align-items: center;
}
.tip {
  color: #909399;
  font-size: 12px;
  margin: 4px 0 0;
}
</style>

