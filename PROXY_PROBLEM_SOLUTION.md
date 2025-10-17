# 代理问题解决方案指南

## 问题分析

我们发现GitHub连接被本地代理（127.0.0.1:7897）中断，导致无法推送代码。错误信息显示：

```
Connection closed by 127.0.0.1 port 7897
fatal: Could not read from remote repository.
```

## 解决方案

### 方案一：创建SSH配置文件（需要手动操作）

1. **打开终端**（不是项目内的终端，是系统终端）
2. **创建或编辑SSH配置文件**：
   ```bash
   nano ~/.ssh/config
   ```
3. **添加以下内容**：
   ```
   # GitHub SSH配置 - 绕过代理直接连接
   Host github.com
     HostName github.com
     User git
     Port 22
     # 绕过代理直接连接
     ProxyCommand nc %h %p
     # 如果有SSH密钥，请取消注释并指定路径
     # IdentityFile ~/.ssh/id_rsa
     # 禁用代理
     ProxyJump none
     # 设置连接超时
     ConnectTimeout 15
   ```
4. **保存并退出**（按Ctrl+O，然后Ctrl+X）
5. **设置文件权限**：
   ```bash
   chmod 600 ~/.ssh/config
   ```

### 方案二：临时禁用代理

在推送代码前执行以下命令临时禁用代理：

```bash
# 临时禁用代理环境变量
export HTTPS_PROXY=""
export HTTP_PROXY=""
export ALL_PROXY=""

# 然后尝试推送
git push -u origin main
```

### 方案三：配置Git直接使用SSH代理设置

```bash
# 配置Git使用直接连接而非系统代理
git config --global http.https://github.com.proxy ""
git config --global https.https://github.com.proxy ""
```

### 方案四：使用HTTPS协议并提供凭证

如果SSH仍然有问题，可以尝试使用HTTPS协议：

```bash
# 移除SSH远程仓库
git remote remove origin

# 添加HTTPS远程仓库
git remote add origin https://github.com/ErnestQHR/LingXiYiBao.git

# 使用凭据助手缓存GitHub凭证
git config --global credential.helper osxkeychain

# 推送代码
git push -u origin main
```

## 验证SSH连接

配置完成后，可以测试SSH连接：

```bash
ssh -T git@github.com
```

成功连接应该看到类似：
`Hi username! You've successfully authenticated, but GitHub does not provide shell access.`

## 注意事项

1. 如果使用公司网络，可能需要联系IT部门了解是否有特定的代理设置要求
2. 确保SSH密钥已正确配置在GitHub账户中（如使用SSH协议）
3. 完成推送后，可以恢复原始代理设置以正常浏览网页