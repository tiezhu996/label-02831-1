# 宠物管理系统

## How to Run

### Docker 运行
```bash
docker-compose up -d --build
```

### 开发环境运行
```bash
cd frontend-admin
npm install
npm run dev
```
访问地址：http://localhost:8081

### 运行测试
```bash
cd frontend-admin
npm install
npm run test:run    # 运行所有测试
npm run coverage    # 运行测试并生成覆盖率报告
```

## Services

| 服务名称 | 端口 | 说明 |
|---------|------|------|
| frontend-admin | 8081 | 宠物管理系统前端 |

## 测试账号

| 用户名 | 密码 |
|--------|------|
| admin | 123456 |
| user | 123456 |

## 题目内容

使用Vue.js框架开发一个完整的宠物管理系统前端应用，该系统应包含以下核心功能模块： 

1. 用户模块：实现用户注册、登录、个人信息查看与编辑功能，包含用户认证状态管理 
2. 宠物信息管理模块：实现宠物信息的添加、查询、修改和删除(CRUD)操作，支持宠物信息的列表展示和详情查看 

技术要求： 
- 使用Vue.js作为前端框架，结合Vue Router进行路由管理 
- 采用Axios库发送HTTP请求与后端Spring MVC服务进行数据交互 
- 前端API请求的URL路径暂时保留为空置状态，待后端接口确定后补充 
- 实现响应式布局，确保在不同设备上有良好的显示效果 
- 添加适当的表单验证、错误处理和用户反馈机制 
- 采用组件化开发方式，提高代码复用性和可维护性 

开发步骤： 
1. 搭建Vue项目基础架构，配置必要的开发依赖 
2. 设计并实现用户模块相关页面和组件 
3. 设计并实现宠物信息管理模块相关页面和组件 
4. 实现Axios请求封装，统一处理API调用 
5. 添加状态管理机制，维护用户登录状态和全局数据 
6. 进行页面美化和交互体验优化 
7. 完成单元测试和集成测试，确保功能稳定性 

交付物： 
- 完整的前端源代码，包含所有页面、组件和配置文件 
- 详细的代码注释和开发文档 
- 可运行的开发环境配置说明

---

## 项目介绍

本项目是一个基于 Vue 3 + Vite + Element Plus 构建的宠物管理系统前端应用，提供完整的用户管理和宠物信息管理功能。

### 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 下一代前端构建工具
- **Element Plus** - Vue 3 组件库
- **Vue Router** - 官方路由管理器
- **Pinia** - Vue 状态管理库
- **Axios** - HTTP 请求库
- **SCSS** - CSS 预处理器

### 功能特性

- 🔐 用户注册、登录、退出
- 👤 个人信息查看与编辑
- 🐾 宠物信息 CRUD 操作
- 📱 响应式布局设计
- 🎨 统一的 UI 设计风格
- ✅ 完善的表单验证
- 💬 友好的交互反馈

### 本地数据存储说明

本项目采用 **localStorage** 进行数据持久化存储，无需后端服务即可运行完整功能，预留Axios功能，上线替换为真实api数据。

**存储的数据：**
- `token` - 用户登录令牌
- `userInfo` - 用户信息（用户名、邮箱、手机号等）
- `registeredUser` - 注册用户信息
- `petList` - 宠物列表数据

**数据初始化：**
- 首次访问时会自动初始化 8 条模拟宠物数据
- 所有增删改查操作都会同步更新 localStorage
- 刷新页面后数据保持不变

**清除数据：**
- 退出登录会清除 `token` 和 `userInfo`
- 如需重置宠物数据，可在浏览器开发者工具中执行：`localStorage.removeItem('petList')`

### 项目结构

```
├── README.md                        # 项目说明文档
├── .gitignore                       # Git 忽略配置
├── docker-compose.yml               # Docker Compose 配置
└── frontend-admin/                  # 前端项目目录
    ├── public/                      # 静态资源
    ├── src/
    │   ├── api/                     # API 接口封装
    │   ├── assets/                  # 资源文件
    │   ├── components/              # 公共组件
    │   ├── layouts/                 # 布局组件
    │   ├── router/                  # 路由配置
    │   ├── stores/                  # Pinia 状态管理
    │   ├── utils/                   # 工具函数
    │   ├── views/                   # 页面组件
    │   │   ├── pet/                 # 宠物模块
    │   │   ├── user/                # 用户模块
    │   │   ├── Dashboard.vue        # 首页仪表盘
    │   │   └── NotFound.vue         # 404 页面
    │   ├── App.vue                  # 根组件
    │   └── main.js                  # 应用入口
    ├── tests/                       # 测试文件
    │   ├── unit/                    # 单元测试
    │   └── integration/             # 集成测试
    ├── .gitignore                   # Git 忽略配置
    ├── Dockerfile                   # Docker 构建文件
    ├── index.html                   # HTML 入口
    ├── nginx.conf                   # Nginx 配置
    ├── package.json                 # 项目依赖
    ├── vite.config.js               # Vite 配置
    └── vitest.config.js             # Vitest 测试配置
```
---

## 开发环境配置说明

### 系统要求

- Node.js >= 18.0.0
- npm >= 9.0.0 或 yarn >= 1.22.0
- Docker >= 20.0.0（可选，用于容器化部署）

### 环境搭建步骤

1. **安装 Node.js**
   - 推荐使用 [nvm](https://github.com/nvm-sh/nvm) 管理 Node 版本
   - 或从 [Node.js 官网](https://nodejs.org/) 下载安装

2. **克隆项目**
   ```bash
   git clone <repository-url>
   cd pet-management-system
   ```

3. **安装依赖**
   ```bash
   cd frontend-admin
   npm install
   ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

5. **访问应用**
   - 打开浏览器访问 http://localhost:8081

### 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（端口 8081） |
| `npm run build` | 构建生产版本 |
| `npm run test:run` | 运行测试（单次执行） |
| `npm run coverage` | 运行测试并生成覆盖率报告 |

### IDE 推荐配置

推荐使用 VS Code 并安装以下插件：
- Vue - Official（Vue 语言支持）
- ESLint（代码检查）
- Prettier（代码格式化）
- SCSS IntelliSense（SCSS 支持）

---

## API 接口说明

当前项目使用 localStorage 模拟后端数据，API 接口已预留，待后端服务就绪后可快速对接。

### 接口基础路径

```javascript
baseURL: '/api'  // 在 src/utils/request.js 中配置
```

### 用户接口 (src/api/user.js)

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /user/login | 用户登录 |
| POST | /user/register | 用户注册 |
| GET | /user/profile | 获取用户信息 |
| PUT | /user/profile | 更新用户信息 |

### 宠物接口 (src/api/pet.js)

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /pets | 获取宠物列表（支持分页、搜索） |
| GET | /pets/:id | 获取宠物详情 |
| POST | /pets | 添加宠物 |
| PUT | /pets/:id | 更新宠物信息 |
| DELETE | /pets/:id | 删除宠物 |

---

## 测试说明

项目使用 Vitest 作为测试框架，包含单元测试和集成测试。

### 测试文件结构

```
tests/
├── unit/                    # 单元测试
│   └── stores/
│       ├── pet.spec.js      # 宠物 Store 测试
│       └── user.spec.js     # 用户 Store 测试
└── integration/             # 集成测试
    └── login-flow.spec.js   # 登录流程测试
```

### 测试覆盖范围

**单元测试：**
- 用户状态管理（登录、注册、退出、信息更新）
- 宠物状态管理（CRUD 操作、分页、搜索、筛选）
- localStorage 数据持久化

**集成测试：**
- 登录页面渲染
- 记住密码功能
- 注册跳转参数传递
