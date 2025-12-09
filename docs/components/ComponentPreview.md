# ComponentPreview.vue 说明

**定位**：画布节点的“缩略预览”组件，展示节点的主要外观（非交互态），用于设计态列表中展示。

**核心逻辑**
- 根据 `node.type` 选择合适的 Element Plus 组件或原生标签：
  - `button` -> `ElButton`，渲染文本。
  - `image` -> `ElImage`，传递 `src` 与 `fit`。
  - `input` -> `ElInput`，仅显示输入框外观。
  - `container` -> `ElCard`，显示 header 文本。
  - `title` / `text` -> 用 `hN` 或 `div` 展示纯文本。
- 只负责展示，不修改数据；属性来自 `node.props`。

**用途**
- 在画布节点卡片与嵌套节点中快速感知组件外观，便于设计态布局确认。 

