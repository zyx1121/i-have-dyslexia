<!-- 翻译自 README.md @ docs/readme-template-v2。只翻 "For AI agents" 以上的章节，英文版更新时一起改。 -->

<div align="center">

<h1>i-have-dyslexia</h1>

<p><strong>让 coding agent 的回复对阅读障碍读者易于扫读，而不只是更短的文字墙。</strong></p>

[![Claude Code](https://img.shields.io/badge/Claude%20Code-plugin-d97757?style=flat-square)](https://docs.anthropic.com/en/docs/claude-code/plugins)
[![Codex](https://img.shields.io/badge/Codex-plugin-000000?style=flat-square)](https://github.com/openai/codex)
[![Agent Skills](https://img.shields.io/badge/agent-skills-4B5563?style=flat-square)](skills/i-have-dyslexia/SKILL.md)
[![License](https://img.shields.io/github/license/zyx1121/i-have-dyslexia?style=flat-square)](LICENSE)

[English](README.md) | [繁體中文](README.zh-TW.md) | **简体中文**

</div>

<table>
<tr>
<td width="50%">

### 之前

> 看了你的测试失败，这里有几件事同时在发生。`src/config.ts` 里的 `parseConfig` 没有处理 YAML 文件缺少 `port` 字段的情况，所以 server 会尝试绑定到 `undefined`，这就是为什么集成测试会以 ECONNREFUSED 失败、而单元测试仍然通过，因为单元测试完全 mock 掉配置加载器、从来不碰真正的文件。你需要加一个默认值，然后重跑整个测试套件确认一切都修好了。

</td>
<td width="50%">

### 之后

> **原因：**`src/config.ts:31`(缺少 `port` 时 `parseConfig` 返回 `undefined`)。
>
> - 单元测试通过。它们 mock 掉配置加载器。
> - 集成测试失败。它们读真正的文件。
>
> **修法：**
>
> 1. 打开 `src/config.ts:31`
> 2. 加默认值：`port: raw.port ?? 3000`
> 3. 运行 `npm test`
>
> 下一步：如果还有失败，贴上输出。

</td>
</tr>
</table>

密集的文字很难解读。长行每次换行都会让读者跟丢，每次回复布局都不同，就得每次重新适应。这个 skill 把这些成本从你身上移到 agent 身上。上面的例子两栏是同样的事实。它是 [i-have-adhd](https://github.com/ayghri/i-have-adhd) 的姊妹项目：那个让 agent 不把答案埋起来，这个让文字容易解读。

## 功能

- **固定骨架**：每次回复第一行是答案，最后一行是下一步。
- **短行**：每个条目一句话，英文每句不超过 15 个词，中文 30 个字。
- **没有文字墙**：段落最多 2 句，列表最多 5 项。
- **粗体锚点**：只读粗体字也能抓到重点。
- **默认关闭**：调用 skill 之前什么都不会变。

## 快速开始

| 宿主 | 安装 | 开启 |
|------|---------|---------|
| Claude Code | `claude plugin marketplace add zyx1121/i-have-dyslexia`，再 `claude plugin install i-have-dyslexia@i-have-dyslexia` | `/i-have-dyslexia` |
| Codex | `codex plugin marketplace add zyx1121/i-have-dyslexia --ref main`，再 `codex plugin add i-have-dyslexia@i-have-dyslexia` | `$i-have-dyslexia` |
| Gemini CLI | `gemini extensions install https://github.com/zyx1121/i-have-dyslexia` | `/i-have-dyslexia` |
| Antigravity | `agy plugin install https://github.com/zyx1121/i-have-dyslexia` | 说「Use the i-have-dyslexia skill」 |
| Cursor、OpenCode、Amp、Pi、Muse Code | `npx skills add zyx1121/i-have-dyslexia -g` | `/i-have-dyslexia` |

下一条回复就会套用这个布局。各宿主的更新、卸载与常驻设置，请看 [INSTALL.md](INSTALL.md)。

### 云端 agent

云端 agent 跑在自己的机器上，要把 skill 装在那台机器。把下面这段提示词贴给它（英文原文即可）：

```text
Install the agent skill at https://github.com/zyx1121/i-have-dyslexia on this machine.
1. Run: npx -y skills add zyx1121/i-have-dyslexia -g -y
2. If npx is missing, run: git clone --depth 1 https://github.com/zyx1121/i-have-dyslexia /tmp/i-have-dyslexia
   then copy /tmp/i-have-dyslexia/skills/i-have-dyslexia to ~/.agents/skills/i-have-dyslexia
3. Read ~/.agents/skills/i-have-dyslexia/SKILL.md and follow its rules in every reply until I say "stop dyslexia mode".
4. Reply with the path you installed to, using the new layout.
```

## 使用方式

18 条规则来自阅读障碍如何改变阅读。完整内容在 [SKILL.md](skills/i-have-dyslexia/SKILL.md)。

内容：

1. 只回答被问的。
2. 先讲结论，再讲一个理由。
3. 同一个东西只用一个名字。
4. 术语第一次出现就解释。

版面：

5. 每次回复用同一个骨架。
6. 每个条目一句话。
7. 英文句子不超过 15 个词，中文不超过 30 个字。
8. 段落最多 2 句，列表最多 5 项。
9. 粗体标出锚点：数字、文件名、结论。
10. 区块之间空一行。
11. 不用斜体，不用全大写。
12. 用阿拉伯数字，不用中文数字。
13. 每行先放关键词。

句子(15 到 18 取自 ASD-STE100)：

14. 用平易的字词。
15. 用主动语态。
16. 用动词，不用名词化(写「分析」，不写「进行分析」)。
17. 指令以动词开头。
18. 名词最多连续 3 个。

说「stop dyslexia mode」即可关闭。

## 配置

`SKILL.md` 设了 `disable-model-invocation: true`，所以 agent 不会自己启动这个 skill。想一直开着，把 [INSTALL.md](INSTALL.md) 里的片段加进你的 agent 指令。想改规则，fork 这个 repo、编辑 `skills/i-have-dyslexia/SKILL.md`，再安装你的 fork。

## 限制

- 只改回复的布局，不改事实或长度上限。
- 不读 agent skill 的宿主需要用常驻片段。

## 其他

给 AI agent 的结构化信息与开发说明在[英文版](README.md#for-ai-agents)。

## 许可证

[MIT](LICENSE)
