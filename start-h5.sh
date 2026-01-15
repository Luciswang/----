#!/bin/bash

echo "========================================"
echo "   信用社区 H5移动端 启动脚本"
echo "========================================"
echo ""

# 切换到mobile-h5目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR/mobile-h5"

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "[提示] 首次运行，正在安装依赖..."
    echo ""
    npm install
    if [ $? -ne 0 ]; then
        echo "[错误] 依赖安装失败，请检查网络连接"
        exit 1
    fi
    echo ""
    echo "[成功] 依赖安装完成"
    echo ""
fi

echo "[启动] 正在启动H5移动端开发服务器..."
echo "[地址] http://localhost:3002"
echo ""
echo "按 Ctrl+C 可停止服务器"
echo "========================================"
echo ""

npm run dev
