#!/bin/bash

# 设置脚本在遇到错误时退出
set -e

echo "正在启动灵犀医保后端服务..."

# 检查并删除node_modules和package-lock.json以确保干净的环境
if [ -d "node_modules" ]; then
    echo "删除现有的node_modules..."
    rm -rf node_modules
fi

if [ -f "package-lock.json" ]; then
    echo "删除现有的package-lock.json..."
    rm -f package-lock.json
fi

# 强制安装依赖，确保即使有冲突也能继续
 echo "安装依赖包..."
 npm install --force

# 直接启动应用，跳过数据库依赖检查
echo "启动应用..."
node app.js