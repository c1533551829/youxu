const RELEASES_LATEST_URL = 'https://github.com/c1533551829/youxu/releases/latest';

function buildMenuTemplate({ refresh, openSettings, openReleases }) {
  return [
    {
      label: '应用',
      submenu: [
        { label: '刷新', accelerator: 'Ctrl+R', click: (_item, window) => refresh(window) },
        { role: 'quit', label: '退出' },
      ],
    },
    {
      label: '编辑',
      submenu: [
        { role: 'undo', label: '撤销' },
        { role: 'redo', label: '重做' },
        { type: 'separator' },
        { role: 'cut', label: '剪切' },
        { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' },
        { role: 'selectAll', label: '全选' },
      ],
    },
    {
      label: '设置',
      submenu: [
        { label: '打开设置', accelerator: 'Ctrl+,', click: (_item, window) => openSettings(window) },
        { type: 'separator' },
        { label: '检查更新（GitHub Releases）', click: () => openReleases() },
      ],
    },
  ];
}

module.exports = { RELEASES_LATEST_URL, buildMenuTemplate };
