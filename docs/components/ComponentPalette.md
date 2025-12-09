# ComponentPalette.vue 说明

**定位**：左侧组件库。展示可拖拽的元组件列表，拖到画布时克隆为新的节点实例。

**核心逻辑**
- 依赖 `pinia` 的 schema store，读取 `palette` 元数据。
- 使用 `vuedraggable`，`group` 配置为 `{ name: 'components', pull: 'clone', put: false }`，只允许从列表克隆，不改变列表顺序。
- `clone` 回调调用 `store.createNode(type)`，为拖出的组件生成带默认属性的唯一节点。

**交互流程**
1. 左侧渲染 palette 项，每项显示 label 和 type 标签。
2. 拖拽到画布时，draggable 自动调用 `clone` 生成节点，交由画布接收。 

