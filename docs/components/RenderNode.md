# RenderNode.vue 说明

**定位**：递归渲染单个节点的组件，决定最终运行态 UI。被 `Renderer` 和容器节点内部复用。

**核心逻辑**
- 接收单个 `node`，根据 `type` 分支渲染：
  - `title`：`h{level}` 标签显示文本。
  - `text`：`div` 文本。
  - `button`：`ElButton`，使用 `type` 与文本。
  - `input`：`ElInput`，`v-model` 临时值（来自 props.modelValue），仅本地展示。
  - `image`：`ElImage`，传 `src` 与 `fit`。
  - `container`：`ElCard`，header/shadow 来自 props，并递归子节点 `RenderNode`。
- 使用 `watchEffect` 同步输入框模型值，保证属性变化时视图更新。

**数据流**
- 所有展示数据来源于 store 中的 `node.props`，组件本身不修改 store（除输入框的本地 v-model）。 

