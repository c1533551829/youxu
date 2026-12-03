# 有序 Windows 桌面客户端

适用目标为 Windows 10 和 Windows 11 x64。启动后，独立窗口加载线上「有序」并使用同一套账号、服务与数据。安装包包含桌面壳及资源，网页内容由线上站点提供。

## 构建

在 Windows x64 上使用 Node.js 24 和 npm，从仓库根目录运行：

```powershell
Set-Location desktop
npm.cmd ci
npm.cmd test
npm.cmd run make
```

安装包生成在 `desktop/out/make/squirrel.windows/x64/`，文件名为 `YouXu-v<版本号>-windows-x64-setup.exe`，版本取自 `desktop/package.json`。同目录的 `SHA256SUMS.txt` 记录该文件的 SHA-256。双击安装，安装后从开始菜单打开「有序在线」。使用 `F5` 或 `Ctrl+R` 刷新。连接失败时可在中文提示页点击「重试」。本版未签名，Windows 可能显示 SmartScreen 提示。

## 站点与会话

浏览器实测，匿名访问最终进入 `https://rongdianman.xyz/login`。登录表单使用用户名或邮箱及密码。登录和注册提交到同一个 HTTPS 来源。客户端使用专用的持久会话分区，按站点 Cookie 的有效期保留会话。经过校验的站外 HTTP 和 HTTPS 链接由系统浏览器打开。应用窗口只加载生产站的 HTTPS 来源及自带的连接失败提示页。

## 需要账号的验收

1. 在客户端登录生产账号，确认首页、项目计划和成果提交均可打开，菜单栏「设置」可进入设置页。
2. 完全退出后重新打开客户端，核对站点会话是否仍有效。
3. 用测试项目分别上传和下载一个可识别的附件，核对内容。若验证项目 ZIP 导出，用客户端保存并打开导出包。

客户端通过 Squirrel.Windows 处理安装和卸载，版本通过 GitHub Releases 提供，升级时手动下载安装包。
