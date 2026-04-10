Chrome 插件：复制选中文本 / Chrome Extension: Copy Selected Text
===============================================================================

一句话
-----------------------------------------------------------------------------
- 选中文本 → 右键“复制选中文本”或打开扩展弹窗点击“复制” → 文本已复制到剪贴板。

项目概述
-----------------------------------------------------------------------------
- 一键复制网页中选中的文字，支持右键菜单和弹窗按钮两种方式。
- 基于 WXT + React + TypeScript 构建，使用 bun 脚本管理。
- 已声明所需权限（activeTab、clipboardWrite、contextMenus）并匹配所有站点。

快速开始
-----------------------------------------------------------------------------
- 安装依赖
  - bun install
- 构建后使用
  - bun run build
  - 打开 Chrome → 扩展程序 → “加载已解压的扩展程序”
  - 选择 dist/chrome-mv3 目录
- 打包压缩
  - bun run zip

使用方法
-----------------------------------------------------------------------------
- 右键菜单复制
  - 在网页中选中要复制的文字
  - 右键点击“复制选中文本”
- 弹窗按钮复制
  - 点击浏览器工具栏中的扩展图标
  - 在弹窗中点击“复制”，下方会显示复制状态

功能与限制
-----------------------------------------------------------------------------
- 功能
  - 复制选中内容（支持普通页面与 input/textarea 中的选中内容）
  - 复制成功后在页面顶部显示短暂提示
  - 通过弹窗或右键菜单触发复制
- 限制
  - 浏览器受限页面（例如 chrome://*、Chrome Web Store、PDF 查看器等）不支持注入内容脚本，复制可能失败
  - 某些网站的剪贴板策略较严格，已内置回退方案，但仍可能在个别站点失败

脚本与技术栈
-----------------------------------------------------------------------------
- 脚本
  - bun run dev：启动开发模式
  - bun run build：构建生产版本
  - bun run zip：构建并打包 zip
  - bun run compile：仅进行 TypeScript 类型检查
- 技术栈
  - WXT 0.20、React 19、TypeScript、bun

关键文件
-----------------------------------------------------------------------------
- 内容脚本（复制实现与提示）：entrypoints/content.ts
- 背景脚本（右键菜单）：entrypoints/background.ts
- 弹窗界面（复制按钮与状态展示）：entrypoints/popup/App.tsx
- WXT 配置（权限与匹配范围）：wxt.config.ts


English
===============================================================================

Overview
-----------------------------------------------------------------------------
- Copy selected text on web pages with one click via context menu or popup.
- Built with WXT + React + TypeScript; scripts managed by bun.
- Required permissions are declared (activeTab, clipboardWrite, contextMenus) with host access to all sites.

Quick Start
-----------------------------------------------------------------------------
- Install dependencies
  - bun install
- Build
  - bun run build
  - Chrome → Extensions → Developer mode → “Load unpacked”
  - Load dist/chrome-mv3 as an unpacked extension
- Zip
  - bun run zip

Usage
-----------------------------------------------------------------------------
- Context menu
  - Select text on a page
  - Right-click “Copy Selected Text”
- Popup
  - Click the extension icon in the toolbar
  - Click “Copy”; status appears below the button

Features & Limitations
-----------------------------------------------------------------------------
- Features
  - Copies selection from pages and input/textarea
  - Lightweight toast on success
  - Trigger via popup or context menu
- Limitations
  - Restricted pages (e.g., chrome://*, Chrome Web Store, built-in PDF viewer) don’t allow content scripts
  - Strict clipboard policies on some sites may still block copying despite fallbacks
