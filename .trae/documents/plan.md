# TailwindCSS Demo 页面测试计划

## 任务目标
创建一个 Demo 页面，全面测试 TailwindCSS 在微信小程序中是否正常工作。

## 页面功能需求
1. 展示常用 TailwindCSS 类名效果
2. 测试布局类 (flex, grid)
3. 测试间距类 (margin, padding)
4. 测试颜色类 (text, background)
5. 测试字体类 (size, weight)
6. 测试 rem → rpx 转换是否正确
7. 测试响应式类（小程序端会忽略）
8. 测试任意值语法 (如 `text-[50px]`)

## 实现步骤

### 1. 创建 Demo 页面文件
- 创建 `src/pages/demo/index.tsx` - 页面组件
- 创建 `src/pages/demo/index.config.ts` - 页面配置
- 创建 `src/pages/demo/index.scss` - 页面样式（可选）

### 2. 在 app.config.ts 中注册页面
在 `src/app.config.ts` 的 `pages` 数组中添加新页面路径

### 3. 实现 Demo 页面 UI
在 `index.tsx` 中编写测试用例，包括：
- 标题区域
- 颜色测试区块
- 布局测试区块
- 字体测试区块
- 间距测试区块
- 自定义任意值测试

### 4. 运行验证
- 执行 `npm run dev:weapp` 启动开发服务器
- 在微信开发者工具中打开项目
- 确认 TailwindCSS 类名正确渲染
- 验证 rem → rpx 转换正确

## 预期输出文件
- `src/pages/demo/index.tsx`
- `src/pages/demo/index.config.ts`
- 修改: `src/app.config.ts`
