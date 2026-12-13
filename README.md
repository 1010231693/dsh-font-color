# dsh-font-color

**中文** | [English](README.en.md)

一个可以自定义会话文字颜色的插件。

[![npm version](https://img.shields.io/npm/v/dsh-font-color.svg)](https://www.npmjs.com/package/dsh-font-color)
[license](https://opensource.org/licenses/MIT)

## 用途

DSH 内置主题只能整体切换浅色 / 深色，无法单独调整局部颜色。本插件在「设置 → 通用 → 外观 · 自定义颜色」中提供逐元素配色自定义：

- 会话背景色（含不透明度滑杆）
- 工具调用标签、工具详情文字
- 回答的标题、链接、加粗颜色

每个颜色分别保存浅色、深色两套值；内置多套预设方案一键套用；修改即时生效、重启后保留（浏览器本地存储）。安装后默认启用，在你主动调整前不改变任何现有颜色。

| 设置面板 | 会话效果 |
| --- | --- |
| ![设置面板](assets/screenshot-settings.png) | ![会话效果](assets/screenshot-conversation.png) |

## 安装

```bash
dsh plugin --profile web add dsh-font-color
```

或在 DSH 的「插件」页搜索 `dsh-font-color` 安装。本地开发用 `plugin_manager` 的 `install_bundle` 指向包目录。

## 设置说明

打开「设置 → 通用」，找到「外观 · 自定义颜色」：

1. 顶部「预设方案」点一下整套应用（含浅、深两套值）。
2. 每个颜色项可单独微调：点色块用取色器，或在输入框键入 `#RRGGBB`。
3. 用「浅色 / 深色」开关分别编辑与预览两套值。
4. 「背景透明度」滑杆调整会话背景的不透明度（20–100%）。

## 更新

#### v0.2.2

- 支持用户保存自定义预设。

#### v0.1.0

- 首次发布：预设方案、6 项颜色自定义（浅 / 深双值）、背景透明度、实时预览、本地持久化。

## 开源协议

本项目基于 [MIT](LICENSE) 协议开源。

Copyright (c) 2026 1010231693