# ChatGPT Safari 导出工具

无需插件，一键把当前 ChatGPT 对话导出为 Markdown。

> 大多数 ChatGPT 导出工具更偏向 Chrome / Chromium。  
> 这个项目专门为 Safari 用户准备：不装扩展，不折腾配置，点一下就能导出。

## 项目定位

如果你平时在 macOS 上用 Safari 打开 ChatGPT，通常会遇到这几个问题：

- 很多导出工具只支持 Chrome 或 Chromium
- Safari 扩展安装和维护更麻烦
- 为了导出一份聊天记录，不值得专门装一个插件

这个项目就是为了解决这个问题：

- 专为 Safari 场景设计
- 不依赖任何浏览器扩展
- 不需要打包、签名或安装
- 完全本地执行
- 直接导出 Markdown

## 功能特点

- 一键导出当前 ChatGPT 对话
- 支持 Safari 书签脚本方式使用
- 无需插件
- 导出格式为 Markdown
- 本地执行，更简单也更安全
- 零配置，复制就能用

## 文件说明

- `bookmarklet.js`：可读性更好的脚本源码
- `README.md`：安装和使用说明
- `LICENSE`：MIT 许可证

## 工作原理

脚本会读取当前页面已经加载出来的 ChatGPT 对话内容，提取用户和助手消息，并自动下载为 `.md` 文件。

导出的内容包括：

- 对话标题
- 用户消息
- 助手消息
- 带日期的文件名

示例文件名：

```text
ChatGPT_问候与帮助_2026-03-29.md
```

## 快速开始

### 方法一：Safari 书签脚本

这是最推荐的用法。

#### 1. 创建书签

在 Safari 中：

- 按 `Command + D`
- 名称填写为 `导出 ChatGPT`

#### 2. 修改书签 URL

把书签的网址替换成下面这段：

```javascript
javascript:(()=>{const main=document.querySelector("main");if(!main){alert("没有找到对话内容。");return}const title=(document.title||"chat").replace(/[\\/:*?"<>|]/g,"-").slice(0,80);const messages=[...main.querySelectorAll("div[data-message-author-role]")];const content=messages.map(el=>{const role=el.getAttribute("data-message-author-role");const text=el.innerText.trim();return `**${role==="user"?"用户":"助手"}：**\n${text}`}).join("\n\n");const now=new Date();const pad=n=>String(n).padStart(2,"0");const filename=`ChatGPT_${title}_${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}.md`;const md=`# ${title}\n\n${content}`;const blob=new Blob([md],{type:"text/markdown;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)})();
```

#### 3. 使用方法

- 打开 ChatGPT 对话页面
- 点击刚才保存的书签
- 自动下载 Markdown 文件

### 方法二：控制台运行

如果你暂时不想创建书签，也可以直接执行脚本：

1. 在 Safari 中打开 ChatGPT
2. 按 `Option + Command + I`
3. 打开 Console
4. 粘贴 `bookmarklet.js` 内容
5. 回车执行

## 导出示例

```md
# 问候与帮助

**用户：**
你好

**助手：**
你好！😊 有什么我可以帮你的吗？
```

## 为什么不是插件

和 Safari 插件方案相比，这个项目更轻：

- 不需要开发扩展
- 不需要安装插件
- 不需要签名、打包或维护扩展兼容性
- 更适合个人快速使用和直接分享

## 兼容性

- 已在 macOS Safari 场景下设计和验证
- 依赖当前 ChatGPT 页面结构，后续如有改版可能需要更新选择器

## 注意事项

- 只会导出当前页面已经加载出来的内容
- 如果对话很长，请先滚动，让历史消息加载完整
- 因为脚本提取的是页面可见文本，所以代码块、表格、公式等富文本内容可能无法完全保留原格式
- 如果 ChatGPT 页面结构以后发生变化，脚本可能需要同步调整
- 这个工具有意保持简单，只解决“快速导出”这一件事

## 安全性

所有操作都在本地浏览器中完成。

- 不上传任何数据
- 不依赖第三方服务
- 不需要额外权限
- 不需要安装扩展

## 项目理念

Safari 不应该是二等公民。

导出一份聊天记录，本来就应该足够简单。

## 许可证

MIT
