# 低代码页面调用后端接口数据的技术方案（示例）

目标：在低代码平台生成的页面中配置接口，自动拉取后端数据并展示到组件（文本、列表、表单默认值等）。

## 能力拆解
1) **数据源配置**：在编辑态为页面/组件配置数据源（URL、方法、请求头、参数、mock 开关）。  
2) **生命周期触发**：渲染引擎在页面加载或显式触发时调用数据源。  
3) **状态存储与绑定**：将返回数据存入全局/局部 state，组件 props 支持从 state 读取。  
4) **错误与加载态**：loading、error 显示，重试逻辑。  
5) **安全与跨域**：支持 BASE_URL 环境变量、可选代理，敏感头字段白名单。

## 具体实现步骤（基于现有代码的最小改动思路）
1. **引入请求工具**  
   - 安装 `axios`（或使用 `fetch` 封装），新增 `src/utils/request.ts` 统一基础配置（baseURL、timeout、拦截器）。  
   - 在 Vite 配置 `VITE_API_BASE`，运行时通过 `import.meta.env` 读取。

2. **扩展 schema 支持数据源描述**  
   - 在 `LowcodeNode` 增加可选 `dataSource` 字段，例如：
     ```ts
     interface DataSource {
       url: string;
       method?: 'GET' | 'POST';
       params?: Record<string, any>;
       headers?: Record<string, string>;
       mapToProps?: Record<string, string>; // 响应路径 -> 目标 prop
       autoRun?: boolean; // 渲染时自动执行
     }
     ```
   - 属性面板新增数据源配置区域（URL、方法、映射）。

3. **渲染引擎执行数据源**  
   - 在 `RenderNode`（或其上层）使用 `onMounted/ watchEffect`：若 `node.dataSource?.autoRun`，调用请求。  
   - 请求完成后，将数据写入：
     - 组件级：`node.props`（通过 store action `updateNodeProps`）。  
     - 或全局：`dataStore`（Pinia），键为 `node.id` 或自定义 key。
   - `mapToProps`：支持用 lodash.get 路径从响应中提取数据，写入目标 prop（如 `text`、`options`、`src` 等）。

4. **数据绑定能力**  
   - 允许组件 props 接受「表达式/引用」，如 `{{state.user.name}}` 或 `{{datasource.card.data.title}}`。  
   - 解析流程：渲染前对 props 进行一次解析，将模板字符串替换为 store 中的实际值（可写一个 `resolveBindings(props, ctx)` 辅助函数）。

5. **加载/错误状态**  
   - 在 `RenderNode` 为支持数据源的组件增加 `loading`、`error` 本地状态。  
   - 渲染时根据状态展示 `ElSkeleton` 或 `ElAlert`，并提供重试按钮（重新触发数据源请求）。

6. **示例：标题组件拉取接口显示**  
   - 数据源配置：`GET /api/title`，`mapToProps: { text: 'data.title' }`，`autoRun: true`。  
   - 渲染时自动请求，拿到 `res.data.title` 后写入 `node.props.text`，标题即时更新。

7. **跨域与安全**  
   - 开发态：Vite `server.proxy` 指向后端，避免 CORS。  
   - 生产态：通过 Nginx 反向代理或后端网关，避免在前端暴露敏感头；校验只允许白名单自定义头。

## 最小代码改动建议
- 新增：`src/utils/request.ts`（axios 实例），`src/store/data.ts`（全局数据存储，可选）。  
- 修改：`store/schema.ts`（节点接口加 `dataSource`），`PropsPanel`（增加数据源配置 UI），`RenderNode`（执行数据源、mapToProps、loading/error 处理），`Renderer`（传递全局数据上下文）。  
- 配置：`.env.development` / `.env.production` 设置 `VITE_API_BASE`，`vite.config.ts` 配置代理。

## 注意
- 若涉及鉴权，需在请求拦截器中附带 token，并处理 401 跳转登录。  
- 谨慎执行自动拉取，避免频繁请求；可增加防抖/缓存选项。  
- 对列表/表单等复杂组件，建议在 mapToProps 中约定字段结构，或在数据源层支持自定义 transform 函数。 

