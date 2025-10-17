# GitHub 网络连接故障排除指南

## 问题确认

经过测试，我们发现您的环境无法连接到 GitHub 服务器：

```
PING github.com (20.205.243.166): 56 data bytes
Request timeout for icmp_seq 0
Request timeout for icmp_seq 1
Request timeout for icmp_seq 2

--- github.com ping statistics ---
4 packets transmitted, 0 packets received, 100.0% packet loss
```

这表明存在严重的网络连接问题，导致无法推送代码到 GitHub。

## 可能的原因

1. **网络限制**：公司/机构网络可能阻止了对 GitHub 的访问
2. **防火墙设置**：本地防火墙可能拦截了连接
3. **代理配置问题**：之前的代理设置（127.0.0.1:7897）可能存在问题
4. **DNS 解析问题**：无法正确解析 GitHub 域名
5. **ISP 限制**：您的互联网服务提供商可能限制了对 GitHub 的访问

## 解决方案

### 1. 检查并重置网络设置

```bash
# 重置网络设置（macOS）
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder

# 尝试使用 Google DNS
networksetup -setdnsservers Wi-Fi 8.8.8.8 8.8.4.4
```

### 2. 检查并调整防火墙设置

```bash
# 临时关闭防火墙测试
# macOS:
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --setglobalstate off

# 测试后重新启用
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --setglobalstate on
```

### 3. 检查并清理代理设置

```bash
# 清理所有代理设置
export HTTPS_PROXY=""
export HTTP_PROXY=""
export ALL_PROXY=""
export NO_PROXY=""

# 清理 git 代理设置
git config --global --unset http.proxy
git config --global --unset https.proxy
git config --global --unset http.https://github.com.proxy
git config --global --unset https.https://github.com.proxy
```

### 4. 尝试使用 GitHub Desktop

GitHub Desktop 是一个图形界面工具，可能能够绕过一些网络限制：

1. 下载并安装 GitHub Desktop：https://desktop.github.com/
2. 克隆您的仓库
3. 将您的代码复制到克隆的仓库中
4. 提交并推送更改

### 5. 使用 HTTPS 替代 SSH（但先确保网络连接恢复）

```bash
# 设置 HTTPS 远程仓库
git remote remove origin
git remote add origin https://github.com/ErnestQHR/LingXiYiBao.git

# 配置凭据助手
git config --global credential.helper osxkeychain
```

### 6. 检查 SSH 配置（当网络恢复后）

当网络连接恢复后，您需要在系统终端（非项目内终端）创建 SSH 配置文件：

```bash
# 创建 SSH 配置文件
nano ~/.ssh/config

# 添加以下内容
Host github.com
  HostName github.com
  User git
  Port 22
  ProxyCommand nc %h %p
  ConnectTimeout 15

# 保存并设置权限
chmod 600 ~/.ssh/config
```

## 网络恢复后的验证步骤

1. 首先验证网络连接：
   ```bash
   ping -c 4 github.com
   ```

2. 然后测试 GitHub 连接：
   ```bash
   ssh -T git@github.com
   ```

3. 最后推送代码：
   ```bash
   git push -u origin main
   ```

## 替代方案

如果暂时无法解决网络问题，您可以：

1. **使用备用网络**：尝试使用手机热点或其他网络
2. **创建离线备份**：将代码打包保存，稍后在网络恢复后上传
3. **使用其他代码托管服务**：考虑临时使用国内代码托管平台（如 Gitee、Coding 等）

## 联系 IT 支持

如果您在公司或机构网络环境中，建议联系 IT 部门了解是否有特定的网络策略或代理设置要求。