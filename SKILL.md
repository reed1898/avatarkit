# AvatarKit - AI 伴侣形象系统

**Version:** 0.1.0  
**Author:** AvatarKit Team  
**License:** MIT  
**Homepage:** https://avatarkit.com

---

## 简介

AvatarKit 是 OpenClaw 生态内的 AI 伴侣形象系统，让你的 Agent 拥有统一的外貌、声音和动态表达。

### 核心特性

- 🎭 **形象创建** - 上传照片/选择预设/描述生成 → 生成统一参考图
- 🖼️ **场景生成** - 根据自然语言描述生成 Agent 场景图片
- 🎙️ **语音合成** - TTS + 声音克隆
- 🧠 **角色记忆** - 记住用户喜好，自然融入对话

### 自然交互设计

AvatarKit 不使用命令式交互！图片和语音是情感表达的一部分，Agent 主动根据对话上下文决定是否发送。

```
❌ 错误示例：
用户：/pic 在海边
Agent：[发图]

✅ 正确示例：
用户：在干嘛？
Agent：刚在海边散了会儿步，给你看看～ [附上海边照片]

用户：今天好累
Agent：辛苦啦，我在窗边泡了杯茶，要不要聊聊天？ [附上窗边照片]
```

---

## 安装

### 通过 OpenClaw 安装

```bash
openclaw skill install https://avatarkit.com/skill.md
```

### 手动安装

1. 克隆仓库
```bash
cd ~/.openclaw/workspace/skills
git clone https://github.com/avatarkit/avatarkit-skill.git avatarkit
```

2. 安装依赖
```bash
cd avatarkit
npm install
```

3. 编译
```bash
npm run build
```

---

## 配置

在 OpenClaw 配置文件中添加：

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
        "memory": {
          "enabled": true,
          "contextWindow": 10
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

### 配置项说明

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `apiKey` | string | - | **必需** AvatarKit API Key |
| `avatar.name` | string | "小晴" | Agent 名字 |
| `avatar.gender` | string | "female" | 性别: male/female/neutral |
| `avatar.style` | string | "anime" | 风格: anime/realistic/3d/pixel |
| `avatar.personality` | string | "温柔、喜欢分享生活" | 性格描述 |
| `voice.enabled` | boolean | true | 是否启用语音 |
| `voice.voiceId` | string | "preset_female_1" | 声音ID |
| `behavior.imageFrequency` | number | 0.3 | 发图概率 (0-1) |
| `behavior.voiceFrequency` | number | 0.1 | 发语音概率 (0-1) |

---

## 使用

### 自然对话

AvatarKit 会自动处理消息，无需命令：

```typescript
const avatarkit = new AvatarKit(config);

// 自然对话 - Agent 可能回复文字、图片或语音
const response = await avatarkit.chat('在干嘛？', 'user123');
console.log(response.text);  // "刚在海边散了会儿步，给你看看～"
console.log(response.image); // 图片URL
console.log(response.voice); // 语音Buffer
```

### 命令

AvatarKit 注册以下命令：

| 命令 | 用法 | 说明 |
|------|------|------|
| `/avatar` | `/avatar [show]` | 管理形象 |
| `/scene` | `/scene [description]` | 生成场景图片 |
| `/voice` | `/voice [speak\|list]` | 语音相关 |
| `/quota` | `/quota` | 查看配额 |

### SDK API

```typescript
import { AvatarKit } from 'openclaw-avatarkit';

const avatarkit = new AvatarKit({
  apiKey: 'your_api_key',
});

// 创建形象
await avatarkit.createAvatar({
  name: '小晴',
  gender: 'female',
  style: 'anime',
  personality: '温柔、喜欢分享生活',
});

// 自然对话
const response = await avatarkit.chat('你好！');

// 生成场景
const imageUrl = await avatarkit.scene('在咖啡厅看书');

// 语音合成
const voiceBuffer = await avatarkit.speak('你好呀！');

// 记忆用户偏好
await avatarkit.setPreference('favorite_color', '蓝色');
const prefs = await avatarkit.getPreferences();
```

---

## 技术架构

```
用户(OpenClaw)
    ↓
AvatarKit Skill (TypeScript)
    ↓
AvatarKit API (REST)
    ↓
模型供应商 (FAL / ElevenLabs / etc.)
```

### 模块结构

```
avatarkit/
├── api.ts      # API 客户端
├── avatar.ts   # 形象管理
├── image.ts    # 图片生成
├── voice.ts    # 语音合成
├── memory.ts   # 角色记忆
├── natural.ts  # 自然交互逻辑 ← 核心
└── index.ts    # 主入口
```

---

## API 端点

AvatarKit 服务端 API（需要 API Key）：

### 形象 API
- `POST /v1/avatar/create` - 创建形象
- `GET /v1/avatar/{id}` - 获取形象
- `PUT /v1/avatar/{id}` - 更新形象
- `DELETE /v1/avatar/{id}` - 删除形象

### 图片 API
- `POST /v1/image/generate` - 生成图片
- `POST /v1/image/scene` - 生成场景
- `GET /v1/image/{id}/status` - 查询状态

### 语音 API
- `POST /v1/voice/synthesize` - 语音合成
- `POST /v1/voice/clone` - 声音克隆
- `GET /v1/voice/list` - 列出声音

### 配额 API
- `GET /v1/quota` - 获取配额
- `GET /v1/quota/usage` - 获取使用情况

---

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test

# 代码检查
npm run lint
```

---

## 定价

| 等级 | 月费 | 图片生成 | 语音合成 | 声音克隆 |
|------|------|----------|----------|----------|
| Free | ¥0 | 50/月 | 20/月 | 0 |
| Pro | ¥29 | 500/月 | 200/月 | 3 |
| Enterprise | 定制 | 无限 | 无限 | 无限 |

---

## 支持与反馈

- 文档：https://docs.avatarkit.com
- 问题反馈：https://github.com/avatarkit/avatarkit-skill/issues
- 联系：support@avatarkit.com

---

## 开源协议

MIT License
