const path = require('node:path');
const { createHash } = require('node:crypto');
const { createReadStream } = require('node:fs');
const { writeFile } = require('node:fs/promises');
const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseVersion, FuseV1Options } = require('@electron/fuses');
const { version } = require('./package.json');

const icon = path.join(__dirname, 'assets', 'youxu.ico');
const executableName = 'YouXu';
const installerName = `${executableName}-v${version}-windows-x64-setup.exe`;
const runtimeFiles = new Set([
  '',
  '/assets',
  '/assets/youxu.ico',
  '/main.cjs',
  '/menu.cjs',
  '/navigation.cjs',
  '/node_modules',
  '/offline.html',
  '/package.json',
  '/preload.cjs',
]);
const runtimeDependency = /^\/node_modules\/electron-squirrel-startup(?:\/(?!test(?:\/|$)|appveyor\.yml$)[^./][^/]*)*$/;

module.exports = {
  packagerConfig: {
    asar: true,
    download: { cacheRoot: path.join(__dirname, '.electron-cache') },
    executableName,
    icon,
    win32metadata: { CompanyName: '有序' },
    ignore: (file) => !runtimeFiles.has(file) && !runtimeDependency.test(file),
  },
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: executableName,
        exe: `${executableName}.exe`,
        setupExe: installerName,
        setupIcon: icon,
        noMsi: true,
      },
    },
  ],
  hooks: {
    postMake: async (_config, results) => {
      for (const { artifacts } of results) {
        const installer = artifacts.find((file) => path.basename(file) === installerName);
        if (!installer) continue;

        const digest = createHash('sha256');
        for await (const chunk of createReadStream(installer)) digest.update(chunk);
        const checksum = path.join(path.dirname(installer), 'SHA256SUMS.txt');
        await writeFile(checksum, `${digest.digest('hex')}  ${installerName}\n`, 'utf8');
        artifacts.push(checksum);
      }
      return results;
    },
  },
  plugins: [
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};
