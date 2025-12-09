<template>
  <div class="app-shell">
    <el-header height="56px">
      <h2>低代码页面设计器</h2>
    </el-header>
    <div class="app-main">
      <section class="panel">
        <component-palette />
      </section>
      <section class="panel">
        <div class="panel-title">
          <h3>画布</h3>
          <el-button size="small" @click="clear">清空</el-button>
        </div>
        <canvas-area />
      </section>
      <section class="panel">
        <props-panel />
        <el-divider />
        <h3>实时预览</h3>
        <renderer />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import CanvasArea from './components/Canvas.vue';
import ComponentPalette from './components/ComponentPalette.vue';
import PropsPanel from './components/PropsPanel.vue';
import Renderer from './components/Renderer.vue';
import { useSchemaStore } from './store/schema';

const store = useSchemaStore();
const clear = () => (store.nodes = []);
</script>

