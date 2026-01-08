#!/bin/bash

# 推送所有分支到 GitHub 的腳本

echo "開始推送所有分支到 GitHub..."

# 推送 main 分支
echo "推送 main 分支..."
git push -u origin main

# 推送其他分支
echo "推送 oauth-concepts 分支..."
git push -u origin oauth-concepts

echo "推送 environment-setup 分支..."
git push -u origin environment-setup

echo ""
echo "✅ 所有分支推送完成！"
echo ""
echo "查看 GitHub repository:"
echo "https://github.com/min-entropy-project/Pro-Stack-Code"
