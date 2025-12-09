# PropsPanel.vue 说明

**定位**：右侧属性面板。根据当前选中的节点类型，展示可编辑的属性表单，并实时写回 store。

**核心逻辑**
- 监听 `selectedNode`（store 选中态）。当选中节点变化时，把节点 `props` 合并到本地 `form`（reactive）。
- 按不同 `type` 渲染不同的表单项：
  - `title`：文本、层级 level。
  - `text`：文本内容。
  - `button`：文本、按钮类型。
  - `image`：图片地址、fit 模式。
  - `input`：占位符、默认值。
  - `container`：标题、阴影模式。
- `sync` 将 `form` 内容通过 `store.updateNodeProps` 写回节点。
- 未选中时显示提示。

**交互流程**
1. 用户在画布点击节点 -> store 选中态更新 -> 面板展示该节点可编辑字段。
2. 表单修改 -> 触发 `sync` -> store 更新 props -> 画布预览/渲染器即时反映。 

