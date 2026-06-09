# 构建阶段
FROM node:20-alpine AS builder

WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装依赖（使用 npm install 兼容无 lock 文件情况）
RUN npm install --registry=https://registry.npmmirror.com

# 复制源代码
COPY . .

# 构建应用
RUN npm run build

# 生产阶段 - 使用 nginx 提供静态文件服务
FROM nginx:alpine

# 构建参数：后端服务地址（默认值与原配置一致）
ARG BACKEND_URL=http://backend:8080

# 将构建参数转为环境变量，envsubst 需要从环境读取
ENV BACKEND_URL=${BACKEND_URL}

# 复制构建产物到 nginx 目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 nginx 配置模板
COPY nginx.conf /etc/nginx/conf.d/default.conf.template

# 容器启动时替换占位符再启动 nginx
# envsubst 是 alpine nginx 镜像自带工具，无需安装，显式指定只替换 BACKEND_URL，避免误替换 nginx 内置 $host/$remote_addr 等变量
CMD ["/bin/sh", "-c", "envsubst '$BACKEND_URL' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]

# 暴露端口
EXPOSE 80
