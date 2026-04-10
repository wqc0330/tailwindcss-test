# Taro 项目配置 TailwindCSS 计划

## 项目概述
- **项目类型**: Taro 4.1.9 + React + Vite + TypeScript
- **目标平台**: 微信小程序 (weapp)
- **当前 CSS 方案**: Sass

## 正确方案
使用 **weapp-tailwindcss** 插件，它专门为小程序环境设计，支持 Taro、Vue、React 等框架。

## 配置步骤

### 1. 安装 TailwindCSS 依赖
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

### 2. 安装 weapp-tailwindcss 插件
```bash
npm install -D weapp-tailwindcss
```

### 3. 更新 package.json scripts
添加 postinstall 脚本：
```json
"scripts": {
  "postinstall": "weapp-tw patch"
}
```

### 4. 配置 PostCSS
创建 `postcss.config.js`：
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 5. 配置 TailwindCSS
更新 `tailwind.config.js`：
- `content` 数组指定要扫描的模板文件
- 禁用 `preflight`（小程序不需要）

### 6. 配置 Taro 插件
在 `config/index.ts` 中导入并注册 `UnifiedWebpackPluginV5`：
```ts
import { UnifiedWebpackPluginV5 } from 'weapp-tailwindcss/webpack'

mini: {
  webpackChain(chain) {
    chain.merge({
      plugin: {
        install: {
          plugin: UnifiedWebpackPluginV5,
          args: [{
            appType: 'taro',
            rem2rpx: true
          }]
        }
      }
    })
  }
}
```

### 7. 引入 TailwindCSS 样式
更新 `src/app.scss`：
```scss
@use 'tailwindcss/base' as *;
@use 'tailwindcss/components' as *;
@use 'tailwindcss/utilities' as *;
```

### 8. 验证配置
- 运行 `npm run dev:weapp` 测试
- 确认 TailwindCSS 类名正常工作

## 关键依赖
- `tailwindcss` - TailwindCSS 核心
- `weapp-tailwindcss` - 小程序适配插件
- `postcss` / `autoprefixer` - CSS 处理器

## 注意事项
- 项目使用 Vite 编译器 (compiler: 'vite')，需使用 webpack5 版本的插件
- `rem2rpx: true` 会将 rem 单位转换为 rpx（1rem = 32rpx）
- 必须添加 `postinstall: "weapp-tw patch"` 脚本
