---
description: "SayUx 侧栏与首屏的鲨鱼鳍标志和字标。"
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-brand-official

[English](README.md) | 中文

## 概述

本包为 SayUx Web 外壳提供蓝灰色鲨鱼鳍图标和 SayUx 字标，并在所有客户端构建 profile 中填充侧栏、折叠栏与空白首页 Hero 的品牌席位。图标由 `src/client/assets/sayux-mark.svg` 渲染，是根据提供的鱼鳍参考图矢量化得到的：保留浅灰蓝底、蓝灰鳍面、深蓝描边与水波。包名和 slot id 保持与上游 DSH 插件组合兼容，只改变展示身份。

## 使用本包

Web bundle 已挂载本包，无需额外安装或开关。无论 `DSH_CLIENT_BUILD_PROFILE` 取值如何，`sidebar.brand.mark`、`sidebar.brand.name` 和 `conversation.hero.brand.mark` 都显示 SayUx 品牌。

本包有意不注册 `conversation.hero.frame`。上游鲸鱼背景实现及其帧图仍保留在源码树中以便同步上游，但 SayUx 浏览器入口不会加载它们。

显示标题来自客户端构建环境中的 `DSH_CLIENT_TITLE`。SayUx 构建注入 `SayUx`；下游品牌与上游同步规则见仓库根目录的 `sayux/README.md`。

## 模型体验

无。本包只贡献浏览器呈现，不发送任何模型提供方请求。

## 已知限制与延期工作

- 标记和字标属于内置图形，不是可配置的主题值。
- 不组合本包时，外壳仍显示上游的回退标记。
