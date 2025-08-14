# 项目开发规则

- 本项目基于 Vue3 进行开发。
- 后端采用 Spring Boot，使用 Session 进行会话管理。
- 前端组件库选用 Element Plus。
- 进行代码提示和生成时，优先选择中文。
- 代码注释需清楚明了，便于理解和维护。

# user-center-front-element_ui

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### 多环境配置与使用

1. 在项目根目录创建环境文件（建议不提交到版本库，`.gitignore` 已忽略 `.env*`）：

```bash
.env.development
.env.staging
.env.production
```

2. 每个文件填写变量（示例）：

```bash
# .env.development
VITE_APP_ENV=development
VITE_API_BASE=/api
VITE_PROXY_TARGET=http://localhost:8080
```

```bash
# .env.staging
VITE_APP_ENV=staging
VITE_API_BASE=/api
VITE_PROXY_TARGET=https://your-staging-backend.example.com
```

```bash
# .env.production
VITE_APP_ENV=production
# 生产构建一般走网关或同域反代，保持 /api 即可，或换成完整地址
VITE_API_BASE=/api
# 生产环境通常由服务器/Nginx 反向代理处理，此变量仅在本地预览或需要本地代理时使用
VITE_PROXY_TARGET=https://your-prod-backend.example.com
```

3. 命令支持：

```sh
# 本地开发（development，默认）
npm run dev

# 本地以 staging 环境变量运行
npm run dev:staging

# 本地以 production 环境变量运行
npm run dev:prod

# 构建不同环境产物
npm run build            # 默认 production
npm run build:staging    # 使用 staging 环境变量构建
npm run build:prod       # 使用 production 环境变量构建
```

说明：

- 代码中通过 `import.meta.env.VITE_API_BASE` 作为请求前缀；
- 开发服务器代理目标通过环境变量 `VITE_PROXY_TARGET` 配置（见 `vite.config.js`）。

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
