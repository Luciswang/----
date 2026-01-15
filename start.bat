@echo off
chcp 65001 >nul
title 信用社区AI平台

echo ========================================
echo     信用社区AI赋能平台 - 启动脚本
echo ========================================
echo.

:: 检查 node_modules 是否存在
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
    echo [成功] 依赖安装完成！
    echo.
)

echo [启动] 正在启动开发服务器...
echo [访问] http://localhost:3000
echo.
echo 按 Ctrl+C 停止服务器
echo ========================================
echo.

call npm run dev
