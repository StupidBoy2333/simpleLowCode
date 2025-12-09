# NestedChildren.vue 说明

**定位**：用于容器内的子节点区域，递归支持多层嵌套拖拽/选中/删除。

**核心逻辑**
- 接收 `parent` 节点，`draggable` 绑定 `parent.children`，group 同画布以支持互拖。
- 每个子节点复用与根画布相同的卡片结构：标题、删除、预览（`ComponentPreview`），若仍有 children 则再次渲染 `NestedChildren`。
- `onEnd` 用于触发 UI 更新；选中/删除调用 store 的 `selectNode`、`removeNode`。

**交互流程**
1. 子组件区域同样可放置来自 palette 或其他容器的节点。
2. 点击、删除、再拖动行为与根画布一致，保障嵌套容器体验统一。 

