# GitHub Pull Requests 插件使用指南

## 介绍

本文档提供了在VSCode中使用GitHub Pull Requests插件的详细指南，帮助你在项目中更高效地管理代码审查和协作。

## VSCode GitHub Pull Requests 插件安装

### 方法一：通过VSCode插件市场安装

1. 打开VSCode
2. 点击左侧边栏的扩展图标（方块形状）
3. 在搜索框中输入 `GitHub Pull Requests and Issues`
4. 点击安装按钮

### 方法二：通过命令行安装

```bash
code --install-extension GitHub.vscode-pull-request-github
```

## 配置GitHub身份验证

安装完成后，需要进行GitHub身份验证：

1. 点击VSCode左下角的账户图标
2. 选择"Sign in to GitHub..."
3. 按照提示完成身份验证流程

## 使用Pull Request功能

### 查看Pull Requests

1. 安装并认证成功后，左侧边栏会出现GitHub Pull Requests图标
2. 点击该图标查看所有Pull Requests

### 创建新的Pull Request

1. 在本地创建并切换到新分支
2. 进行代码修改并提交
3. 推送到远程仓库
4. 在VSCode的GitHub Pull Requests面板中，点击"Create Pull Request"
5. 填写PR标题和描述
6. 选择目标分支（通常是main）
7. 点击"Create"

### 审查Pull Request

1. 在PR列表中选择一个PR
2. 可以在文件视图中查看代码变更
3. 可以在特定行添加评论
4. 可以批准或请求修改PR

## 网络问题解决建议

由于当前环境遇到GitHub连接问题，建议：

1. **确保网络连接正常**
   - 检查网络连接状态
   - 尝试更换网络环境

2. **使用SSH协议替代HTTPS**
   ```bash
   # 移除现有远程仓库
   git remote remove origin
   
   # 添加SSH远程仓库
   git remote add origin git@github.com:ErnestQHR/LingXiYiBao.git
   ```

3. **配置Git代理**
   ```bash
   git config --global http.proxy http://proxy.example.com:port
   git config --global https.proxy https://proxy.example.com:port
   ```

## 注意事项

- 确保网络能够正常访问GitHub
- 使用前请先完成身份验证
- 对于大型项目，可能需要更多时间同步PR信息
- 定期更新插件以获取最新功能和修复