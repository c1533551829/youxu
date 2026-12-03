# 有序 Windows 在线客户端

**[下载最新版](https://github.com/c1533551829/youxu/releases/latest)** · **[历史版本](https://github.com/c1533551829/youxu/releases)** · **[更新日志](CHANGELOG.md)**

有序用于管理个人项目、计划和成果。Windows 客户端在独立窗口中打开官网，使用已有的线上账号、项目数据和附件。官网见 [rongdianman.xyz](https://rongdianman.xyz)。

## 功能

- 从开始菜单启动，在 Windows 窗口中登录或注册并使用线上项目工作台。
- 通过应用菜单、`F5` 或 `Ctrl+R` 刷新。连接失败时会显示中文说明和「重试」入口。
- 使用客户端自己的会话存储，登录有效期由网站决定。站外网页链接通过系统默认浏览器打开。

## 系统要求

- Windows 10 或 Windows 11，x64 架构。
- 必须联网，并且能够访问官网。项目管理功能依赖线上服务。

## 安装和卸载

1. 在「下载最新版」页面下载该版本的 `Rongdianman-v<版本号>-windows-x64-setup.exe` 和 `SHA256SUMS.txt`。首版安装包名为 `Rongdianman-v0.1.0-windows-x64-setup.exe`。
2. 在下载目录中运行以下命令，核对输出的 SHA-256 是否与 `SHA256SUMS.txt` 中同名文件的记录一致。

   ```powershell
   Get-FileHash -Algorithm SHA256 -LiteralPath '.\Rongdianman-v0.1.0-windows-x64-setup.exe'
   ```

3. 双击安装包。安装完成后，在开始菜单搜索「有序在线」并打开。
4. 卸载时，在 Windows「设置」的「应用」中找到「有序在线」，选择「卸载」。Windows 11 的应用列表通常位于「已安装的应用」，Windows 10 位于「应用和功能」。

安装包未签名，Windows 可能显示 SmartScreen 提示。请通过本仓库的 Release 页面获取文件，并在运行前核对 SHA-256。

## 从源码构建

在 Windows x64 上安装 Node.js 24 和 npm，从仓库根目录运行：

```powershell
Set-Location desktop
npm.cmd ci
npm.cmd test
npm.cmd run make
```

安装包和 `SHA256SUMS.txt` 位于 `desktop/out/make/squirrel.windows/x64/`。安装包文件名中的版本取自 `desktop/package.json`。

## 常见问题

**打不开官网或一直提示连接失败？** 先用浏览器打开官网，确认设备联网且官网可访问，再回到客户端点击「重试」。

**怎么登录或切换账号？** 使用官网的账号和密码登录。在网页内退出当前账号后即可切换。

**怎样升级？** 从「下载最新版」下载新版安装包并运行。客户端当前采用手动升级。

**用过早期本地测试版？** 「有序在线」有独立的安装和登录会话。首次打开时请用原线上账号登录，即可继续访问线上项目。

**GitHub 下载页显示 404？** 如果仓库为私有，请用有仓库访问权限的 GitHub 账号打开下载页。

## 反馈

提交问题时请附上客户端版本、Windows 版本、复现步骤和错误提示。 [提交反馈](https://github.com/c1533551829/youxu/issues)
