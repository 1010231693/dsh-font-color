# dsh-font-color

[中文](README.md) | **English**

A plugin for customizing conversation text colors.

[![npm version](https://img.shields.io/npm/v/dsh-font-color.svg)](https://www.npmjs.com/package/dsh-font-color)
[license](https://opensource.org/licenses/MIT)

## What it does

DSH's built-in theme only switches light/dark wholesale; it cannot tweak individual colors. This plugin adds per-element color customization under **Settings → General → Appearance · Custom colors**:

- Conversation background color (with an opacity slider)
- Tool-call label and tool detail text
- Answer heading, link, and bold colors

Each color keeps separate light and dark values; built-in preset schemes apply in one click; changes apply live and persist across restarts (browser local storage). Enabled by default; nothing changes until you adjust it.

| Settings panel | In conversation |
| --- | --- |
| ![Settings panel](assets/screenshot-settings.png) | ![In conversation](assets/screenshot-conversation.png) |

## Install

```bash
dsh plugin --profile web add dsh-font-color
```

Or search `dsh-font-color` on DSH's Plugins page. For local development, use `plugin_manager` `install_bundle` pointed at the package directory.

## Settings

Open **Settings → General**, find **Appearance · Custom colors**:

1. Click a preset scheme at the top to apply the whole scheme (light + dark values).
2. Fine-tune any color: click the swatch for the picker, or type `#RRGGBB` in the input.
3. Use the Light / Dark toggle to edit and preview each palette.
4. The Background opacity slider adjusts conversation-background opacity (20–100%).

## Changelog

#### v0.2.2

- You can now save custom presets.

#### v0.1.0

- Initial release: preset schemes, 6 color items (light/dark pairs), background opacity, live preview, local persistence.

## License

Released under the [MIT](LICENSE) license.

Copyright (c) 2026 1010231693