# AvatarKit 🎭

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Skill-green.svg)](https://openclaw.io)

> AI 伴侣形象系统 - 让你的 OpenClaw Agent 拥有专属外貌、声音和动态表达

[English](#english) | [中文](#中文)

---

## 中文

### ✨ 特性

- 🎭 **形象创建** - 上传照片/选择预设/描述生成 → 统一参考图
- 🖼️ **场景生成** - 根据对话自然生成 Agent 场景图片
- 🎙️ **语音合成** - TTS + 声音克隆
- 🧠 **角色记忆** - 记住用户喜好，自然融入对话

### 🌟 核心差异化：自然交互

AvatarKit **不使用命令式交互**！Agent 主动根据对话上下文决定是否发图/语音。

```
❌ 传统方式：
用户：/pic 在海边
Agent：[发图]

✅ AvatarKit 方式：
用户：在干嘛？
Agent：刚在海边散了会儿步，给你看看～ [附上海边照片]

用户：今天好累
Agent：辛苦啦，我在窗边泡了杯茶，要不要聊聊天？ [附上窗边照片]
```

### 📦 安装

#### 通过 OpenClaw 安装（推荐）

```bash
openclaw skill install https://github.com/rain1898/avatarkit/raw/main/SKILL.md
```

#### 手动安装

```bash
cd ~/.openclaw/workspace/skills
git clone https://github.com/rain1898/avatarkit.git
cd avatarkit
npm install
npm run build
```

### ⚙️ 配置

在 OpenClaw 配置中添加：

```json
{
  "skills": {
    "avatarkit": {
      "enabled": true,
      "config": {
        "apiKey": "your_api_key_here",
        "avatar": {
          "name": "小晴",
          "gender": "female",
          "style": "anime",
          "personality": "温柔、喜欢分享生活"
        },
        "voice": {
          "enabled": true,
          "voiceId": "preset_female_1"
        },
        "behavior": {
          "imageFrequency": 0.3,
          "voiceFrequency": 0.1,
          "maxDailyImages": 10,
          "maxDailyVoice": 5
        }
      }
    }
  }
}
```

### 🚀 使用

#### 自然对话

```typescript
import { AvatarKit } from 'openclaw-avatarkit';

const avatarkit = new AvatarKit({
  apiKey: 'your_api_key',
  avatar: {
    name: '小晴',
    gender: 'female',
    style: 'anime',
  },
});

// 自然对话 - Agent 自动决定是否发图/语音
const response = await avatarkit.chat('在干嘛？', 'user123');
console.log(response.text);   // "刚在海边散了会儿步，给你看看～"
console.log(response.image);  // 图片 URL（可能为 null）
console.log(response.voice);  // 语音 Buffer（可能为 null）
```

#### 手动控制

```typescript
// 生成特定场景
const imageUrl = await avatarkit.scene('在咖啡厅看书', 'calm');

// 语音合成
const voiceBuffer = await avatarkit.speak('你好呀！');

// 记忆用户偏好
await avatarkit.setPreference('favorite_color', '蓝色');
```

### 📁 项目结构

```
avatarkit/
├── src/
│   ├── index.ts      # 主入口
│   ├── natural.ts    # ⭐ 自然交互引擎（核心）
│   ├── avatar.ts     # 形象管理
│   ├── image.ts      # 图片生成
│   ├── voice.ts      # 语音合成
│   ├── memory.ts     # 角色记忆
│   ├── api.ts        # API 客户端
│   └── types.ts      # 类型定义
├── SKILL.md          # OpenClaw Skill 定义
├── package.json
└── tsconfig.json
```

### 🔧 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test
```

### 📝 命令列表

| 命令 | 用法 | 说明 |
|------|------|------|
| `/avatar` | `/avatar show` | 查看当前形象 |
| `/scene` | `/scene [描述]` | 生成场景图片 |
| `/voice` | `/voice speak [文字]` | 文字转语音 |
| `/quota` | `/quota` | 查看配额状态 |

---

## English

### ✨ Features

- 🎭 **Avatar Creation** - Upload photos / choose presets / describe to generate consistent reference images
- 🖼️ **Scene Generation** - Generate contextual scene images based on conversation
- 🎙️ **Voice Synthesis** - TTS + Voice Cloning
- 🧠 **Character Memory** - Remember user preferences and naturally integrate into conversations

### 🌟 Key Differentiator: Natural Interaction

AvatarKit **does NOT use command-based interactions**! The Agent proactively decides when to send images/voice based on conversation context.

```
❌ Traditional:
User: /pic at beach
Agent: [sends image]

✅ AvatarKit:
User: What are you doing?
Agent: Just took a walk by the beach, check it out~ [with photo]

User: So tired today
Agent: You worked hard~ I'm having tea by the window, want to chat? [with photo]
```

### 📦 Installation

```bash
openclaw skill install https://github.com/rain1898/avatarkit/raw/main/SKILL.md
```

### ⚙️ Configuration

See [Configuration](#中文) section above.

### 🛠️ Tech Stack

- TypeScript 5.3+
- Node.js 18+
- OpenClaw SDK
- FAL.ai (Image Generation)
- ElevenLabs (Voice Synthesis)

### 📄 License

MIT License - see [LICENSE](LICENSE) file

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📮 Contact

- Issues: [GitHub Issues](https://github.com/rain1898/avatarkit/issues)
- Email: support@avatarkit.com

---

Made with ❤️ by AvatarKit Team
