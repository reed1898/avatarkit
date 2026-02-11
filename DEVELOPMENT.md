# AvatarKit Skill 开发日志

## Phase 1: 项目框架搭建 (2026-02-11)

### 已完成工作

#### 1. 项目结构
```
avatarkit/
├── SKILL.md              # Skill 定义文件（OpenClaw 安装入口）
├── README.md             # 项目文档
├── package.json          # Node.js 项目配置
├── tsconfig.json         # TypeScript 配置
├── .gitignore            # Git 忽略规则
├── example.ts            # 使用示例
└── src/
    ├── index.ts          # 主入口，AvatarKit 类
    ├── SKILL.ts          # Skill manifest 定义
    ├── types.ts          # 类型定义
    ├── api.ts            # API 客户端
    ├── avatar.ts         # 形象管理
    ├── image.ts          # 图片生成
    ├── voice.ts          # 语音合成
    ├── memory.ts         # 角色记忆
    └── natural.ts        # 自然交互逻辑 ⭐核心
```

#### 2. 核心功能模块

| 模块 | 功能 | 状态 |
|------|------|------|
| `api.ts` | REST API 客户端，处理所有后端通信 | ✅ 完成 |
| `avatar.ts` | 形象创建、读取、更新、删除 | ✅ 完成 |
| `image.ts` | 图片生成、场景生成、智能场景推断 | ✅ 完成 |
| `voice.ts` | 语音合成、声音克隆、预设声音管理 | ✅ 完成 |
| `memory.ts` | 用户偏好记忆、对话上下文管理 | ✅ 完成 |
| `natural.ts` | **核心差异化功能** - 自然交互决策引擎 | ✅ 完成 |

#### 3. 自然交互设计（核心差异化）

**设计原则：**
- ❌ 不使用命令式交互（如 `/pic 在海边`）
- ✅ Agent 主动根据对话上下文决定是否发图/语音
- ✅ 图片是情感表达的一部分，不是功能调用
- ✅ 记住用户喜欢的场景和互动方式
- ✅ 语气自然，像朋友分享生活

**实现要点：**
1. **场景检测** - 根据用户消息自动推断场景（工作/休息/吃饭/户外/社交）
2. **情绪感知** - 检测用户情绪（开心/难过/累/兴奋）并调整回复
3. **决策引擎** - 多因素评分系统决定是否发送图片/语音
   - 对话参与度（分享/情感/提问）
   - 用户偏好记忆
   - 对话节奏（避免过度打扰）
   - 配额限制
4. **响应模板** - 自然的回复文本，融入场景描述

**示例交互：**
```
用户：在干嘛？
Agent：刚在海边散了会儿步，给你看看～ [图片]

用户：今天好累
Agent：辛苦啦，我在窗边泡了杯茶，要不要聊聊天？ [图片]

用户：开心！今天升职了
Agent：太棒了！我正在咖啡厅庆祝，和你一样开心～ [图片]
```

#### 4. SKILL.md 设计

完整的 OpenClaw Skill 定义文件，包括：
- Skill 元数据（名称、版本、作者、许可证）
- OpenClaw 集成配置（hooks、commands）
- 配置 Schema（avatar、voice、memory、behavior）
- API 端点定义
- 使用文档和示例

### 技术架构

```
用户(OpenClaw) 
    ↓
AvatarKit Skill (TypeScript)
    - AvatarKit 类：主入口
    - NaturalInteraction 类：自然交互决策
    - AvatarManager：形象管理
    - ImageManager：图片生成
    - VoiceManager：语音合成
    - MemoryManager：角色记忆
    ↓
AvatarKit API (REST)
    ↓
模型供应商 (FAL / ElevenLabs / etc.)
```

### 待办事项（Phase 2）

- [ ] 安装依赖并测试编译
- [ ] 添加单元测试
- [ ] 实现服务端 API 模拟（用于本地测试）
- [ ] 完善错误处理
- [ ] 添加日志系统
- [ ] 性能优化（图片缓存、并发控制）

### 关键决策点

1. **存储方案** - 当前使用内存存储，生产环境需要持久化存储（Redis/SQLite）
2. **图片生成** - 集成 FAL.ai API，需要异步轮询生成状态
3. **语音合成** - 集成 ElevenLabs API，支持声音克隆
4. **配额管理** - 简单的每日计数器，需要配合服务端配额验证

### 下一步计划

**Phase 2（第2周）:**
- 实现形象创建和存储（持久化）
- 集成 FAL 图片生成 API
- 完善自然交互逻辑
- 添加更多场景模板

---

## 开发笔记

### 代码规范
- TypeScript 严格模式
- 所有模块使用 ES Module 导出
- 异步 API 使用 async/await
- 错误处理使用 try-catch

### 设计模式
- **工厂模式** - `createAvatarKit()` 创建实例
- **单例模式** - 各 Manager 模块（每个 skill 实例内）
- **策略模式** - 场景生成策略、交互决策策略

### 性能考虑
- 图片 URL 缓存
- 语音缓存
- 记忆条目 LRU 清理
- API 请求去重
