# Renderer.vue 说明

**定位**：右侧实时预览区域的入口。根据当前 schema 根节点列表递归渲染业务组件树。

**核心逻辑**
- 读取 store 的 `nodes`，用 `RenderNode` 组件递归渲染。
- 使用 `list = computed(() => nodes.value)` 保持响应式依赖，节点增删改会自动刷新预览。
- 当列表为空时显示“暂无组件”占位。

**渲染流程**
1. 遍历根节点列表，为每个节点生成一个 `RenderNode`。
2. `RenderNode` 内部根据 `type` 选择具体的 Element Plus 组件或原生标签，并继续递归 children。
3. 任何属性变更（由属性面板触发）都会通过 store 反映到预览。 

