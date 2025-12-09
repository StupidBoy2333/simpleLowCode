# Canvas.vue 说明

**定位**：中间画布区域。承载根级节点拖拽排序，点击选中、删除节点，并展示子树。

**核心逻辑**
- 读取 store 的 `nodes` 与 `selectedId`，使用 `vuedraggable` 接受来自组件库或其他容器的拖拽。
- `group` 配置 `{ name: 'components', pull: true, put: true }`，支持放置与再拖动。
- `onEnd` 事件在拖拽结束后对 `nodes` 进行浅拷贝，触发 Vue 响应式更新。
- 节点卡片展示标题、预览（`ComponentPreview`），并提供删除按钮。
- 若节点可含子节点，使用 `NestedChildren` 递归渲染子树，保持拖拽能力。

**交互流程**
1. 从组件库拖入 -> draggable 克隆/插入节点。
2. 点击节点 -> `store.selectNode` 更新选中态。
3. 点击删除 -> `store.removeNode` 从树中移除。
4. 子节点通过嵌套 draggable 保持同样操作体验。 

