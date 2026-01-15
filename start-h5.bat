@echo off
chcp 65001 >nul
title 信用社区 H5移动端

echo ========================================
echo    信用社区 H5移动端 启动脚本
echo ========================================
echo.

cd /d "%~dp0mobile-h5"

:: 检查是否已安装依赖
if not exist "node_modules" (
    echo [提示] 首次运行，正在安装依赖...
    echo.
    call npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败，请检查网络连接
        pause
        exit /b 1
    )
    echo.
    echo [成功] 依赖安装完成
    echo.
)

echo [启动] 正在启动H5移动端开发服务器...
echo [地址] http://localhost:3002
echo.
echo 按 Ctrl+C 可停止服务器
echo ========================================
echo.

call npm run dev
