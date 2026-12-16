---
AIGC:
    Label: "1"
    ContentProducer: 001191440300708461136T1XGW3
    ProduceID: 993507f1cac354a3c9d3bbc01f784519_528266aff99011f181d1525400cd780f
    ReservedCode1: NTt5IvuvrSHeVBu+M+hsQFzetFRCN3Tx+WtsyNcNaq8HoFLkJ7XG/4UNO2be3Yb7FcBHHOUFN/C6j14RxZgcO2OMgZC/yQwSI2+WzduEFX5tMqTkIZ46hQ1K5MfhiMHZ9yD0ReEbzKdOVmnO2a+SCwe/ZddFzT6IkdPVZDmw8GpRsqH069EL1x9g1+4=
    ContentPropagator: 001191440300708461136T1XGW3
    PropagateID: 993507f1cac354a3c9d3bbc01f784519_528266aff99011f181d1525400cd780f
    ReservedCode2: NTt5IvuvrSHeVBu+M+hsQFzetFRCN3Tx+WtsyNcNaq8HoFLkJ7XG/4UNO2be3Yb7FcBHHOUFN/C6j14RxZgcO2OMgZC/yQwSI2+WzduEFX5tMqTkIZ46hQ1K5MfhiMHZ9yD0ReEbzKdOVmnO2a+SCwe/ZddFzT6IkdPVZDmw8GpRsqH069EL1x9g1+4=
---

# Computer Networking 期末刷题器（Kurose & Ross · Top-Down 7e）

全英文题库 + 中文对照 + 错题本 + 学习统计 + 术语表 + AI 追问，纯静态离线可用。

## 一、怎么打开

**方式 A（最简单）**：双击本目录下的 `index.html`，用 Chrome / Edge 打开即可。

**方式 B（推荐，AI 功能更稳）**：在本目录打开 PowerShell，执行

```powershell
python -m http.server 8899
```

然后浏览器访问 <http://127.0.0.1:8899/index.html>。

> 用 `file://` 直接打开时所有刷题、统计、错题本功能都正常；但如果 AI 接口的服务商限制来源，建议改用本地服务方式打开。

## 二、文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 页面主体（含全部 CSS） |
| `app.js` | 应用逻辑：答题、判定、错题本、统计、术语、AI 调用 |
| `questions_ch1.js` … `questions_ch7.js` | 第 1–7 章题库，每章 30 题 |
| `questions_ch8.js`、`questions_ch9.js` | 第 8、9 章题库，每章 20 题 |
| `glossary.js` | 术语表，393 条（英文术语 + 中文译名 + 课件原文定义） |

题库总量 **250 题**：单选 150、多选 59、判断 41；难度 1/2/3 分别为 60/135/55。

## 三、功能

- **刷题**：章节筛选（全部 / Ch1–Ch9）、范围筛选（全部 / 未做过 / 易错 / 收藏）、随机顺序、中文对照开关（默认开）。
- **答题判定**：单选与判断点选项立即判定；多选需点「提交答案」。判定后显示 `Correct / Partially correct / Wrong`、正确答案、双语解析（EXPLANATION）与考点提示（考点为中文，术语保留英文）。
- **记忆功能**：每题作答次数、对错次数、上次作答选项、最后作答时间全部存在浏览器 localStorage；刷新或关闭浏览器不丢。
- **错题本**：做错的题自动收录，可「开始重做错题」「导出错题(txt)」「移出错题本」「清空」。
- **统计**：总量/已做/累计作答/总正确率/错题数/收藏数；按章掌握度表；按题型与难度的正确率；最近 14 天做题量柱状图（按本地日期归档）。
- **术语表**：393 条，可按章节过滤，支持中英文关键词搜索（如 `TCP`、`拥塞`、`路由器`）。题干中的术语会自动高亮，鼠标悬停显示英文定义。
- **AI 问答**：内置 OpenAI 兼容协议的对话面板，支持流式输出；可选择「附带当前题目」，让 AI 拿到题干、正确选项与解析后再作答。快捷按钮：解释当前题 / 其他选项为什么错 / 这章考试高频点 / 复制提问模板。
- **设置**：AI 的 Base URL、API Key、Model、温度；学习记录导出 / 导入（JSON）；清空全部记录。

## 四、快捷键

| 键 | 作用 |
|---|---|
| `A`–`E` | 选择对应选项 |
| `Enter` | 提交答案 / 下一题 |
| `←` `→` | 上一题 / 下一题 |
| `K` | 收藏当前题 |

## 五、AI 接口怎么配

进入「设置 → AI 接口」，填三项后保存：

| 字段 | 示例 |
|---|---|
| Base URL | `https://api.openai.com/v1`（末尾可带或不带 `/chat/completions`） |
| API Key | `sk-...` |
| Model | `gpt-4o-mini` |

- Key 只保存在本机 localStorage，不上传到任何第三方。
- 填完点「测试连接」验证；接口不可用时可点「复制提问模板」，把题干和解析一起粘到任意 AI 网页里提问。
- 若浏览器报 CORS 错误，说明该服务商不允许网页直连，改用本地服务打开页面或换支持 CORS 的接口地址。

## 六、注意

- 学习数据存在**当前浏览器**里，换浏览器、换设备、清缓存都会丢，建议每天在「设置 → 导出学习记录」备份一次。
- 题库为复习用模拟题，按课件各章小节组织，术语拼写与课件一致；最终以老师课件与教材原题为准确来源。
*（内容由AI生成，仅供参考）*
