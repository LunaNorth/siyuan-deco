---
name: siyuan-deco-styling
description: 用「轻饰笔记(siyuan-deco)」给思源笔记的块套样式或清除样式。用户要求美化排版、把重点做成卡片、注意事项做成便签、引用用引述样式、给原生 Callout / 表格 / 分割线 / 页签换皮肤、批量套样式或清掉样式时使用。
---

# 轻饰笔记（siyuan-deco）块样式

轻饰笔记是**声明式**插件：样式就是块上的几个自定义属性，谁写都生效。
你不需要调用插件自身的接口 —— 用思源内置 MCP 的 `file` / `sql` / `attr` 工具就能完成全部操作。

| 属性 | 含义 |
|---|---|
| `custom-deco-style` | 样式中文名（必须） |
| `custom-deco-card-icon` | 图标 |
| `custom-deco-card-title` | 标题 |
| `custom-deco-card-date` | 时间戳（只有「碎碎念」那个样式用） |

> 📌 **皮肤类样式只写 `custom-deco-style`**：原生 Callout、表格、分割线、页签的皮肤自带外观，
> 不要给它们写图标和标题（写了也不会用上）。

## 第一步：读样式清单

插件每次启动、以及用户改动自定义样式之后，都会导出：

```
data/storage/petal/siyuan-deco/ai-styles.json
```

用 `file` 工具的 read action 读它（路径相对工作区）。每条样式带这些字段：

| 字段 | 含义 |
|---|---|
| `name` | 样式中文名 —— **写进 `custom-deco-style` 的就是它** |
| `blockType` | `quote` / `callout` / `table` / `divider` / `tab` / `block` / `any` |
| `group` | `[一级, 二级]`，一级是「引述块 / Callout 块 / 普通块 / 表格 / 分割线 / 页签 / 自定义样式」 |
| `icon` / `defaultTitle` | 默认图标与标题 |
| `writesIcon` / `writesTitle` | 为 true 时通常要一并写入图标和标题 |
| `kind` | `builtin` 内置 / `custom` 用户自建 |

清单顶部的 `blockTypeHint` 写明了每种 `blockType` 对应的 **SQL 类型码**与适用块，
`notes` 里是与写入相关的硬性注意事项 —— 读清单时顺手看这两块，别只看 `styles`。

**样式名必须来自这份清单，不要自己编。** 清单很大（当前两百多条），先按 `group` 或 `blockType` 筛，别整份读进来。

## 第二步：找到要改的块

用 `sql` 工具（只读）按标题定位文档，再列它的块：

```sql
SELECT id, hpath FROM blocks WHERE type='d' AND (content LIKE '%关键词%' OR hpath LIKE '%关键词%') ORDER BY updated DESC LIMIT 5;

SELECT id, type, subtype, content
FROM blocks
WHERE root_id='<文档ID>' AND type<>'d'
ORDER BY sort, id;
```

`blocks.type` 是**短类型码**（不是 `NodeXxx` 全名）：

| 代码 | 块类型 |
|---|---|
| `p` | 段落 |
| `h` | 标题（`subtype` 为 h1~h6） |
| `b` | 引述块 |
| `l` / `i` | 列表 / 列表项（`subtype` 为 o / u / t） |
| `c` | 代码块 |
| `t` | 表格 |
| `tb` | 分割线 |
| `callout` | 原生 Callout（`subtype` 为 NOTE / TIP / IMPORTANT / WARNING / CAUTION） |
| `tabs` | 原生页签块（思源 3.8+） |
| `query_embed` | 嵌入块 |
| `sb` | 超级块 |
| `av` | 数据库 |
| `d` | 文档本身 |

## 第三步：读当前样式

用 `attr` 工具的 `batch-get`，块 ID 用逗号连起来：

```
{ "action": "batch-get", "ids": "<块ID1>,<块ID2>" }
```

看 `custom-deco-style` 就知道这块现在套了什么。

> 📌 **别用 SQL 的 `attributes` 表判断当前样式** —— 它有写入延迟，刚改过的块查出来可能是空的。
> 读样式一律用 `attr` 工具。

## 第四步：写样式

用 `attr` 工具的 `set`：

```
{ "action": "set", "id": "<块ID>",
  "attrs": { "custom-deco-style": "创意卡片",
             "custom-deco-card-icon": "✨",
             "custom-deco-card-title": "创意卡片" } }
```

原生 Callout 皮肤只写样式名：

```
{ "action": "set", "id": "<块ID>",
  "attrs": { "custom-deco-style": "Callout·柔和衬色" } }
```

只写 `custom-deco-style` 也能生效；清单里 `writesIcon` / `writesTitle` 为 true 时一起写更完整。
**清掉样式**：把 `custom-deco-style`、`custom-deco-card-icon`、`custom-deco-card-title`、
`custom-deco-card-date` 全部设成空字符串 `""`。

## 哪些块能套，哪些不要碰

**先看这张表再动手**，套错块类型是这套东西最常翻车的地方。

| 块类型 | 能不能套 | 说明 |
|---|---|---|
| 段落 `p` | ✅ **主力** | 卡片、便签、荧光笔都是给段落用的 |
| 引述块 `b` | ✅ 但只限 `quote` 类 | 只能用「灰调引述」这类引述样式 |
| Callout `callout` | ✅ 但只限 `callout` 类 | 名字形如 `Callout·xxx` / `Asri-Callout样式`；只写样式名 |
| 表格 `t` | ✅ 但只限 `table` 类 | 表格皮肤；不要套普通卡片，会挤压列宽 |
| 分割线 `tb` | ✅ 但只限 `divider` 类 | 分割线皮肤；只写样式名 |
| 页签块 `tabs` | ✅ 但只限 `tab` 类 | 页签皮肤；只写样式名 |
| 代码块 `c` | ❌ **绝对不要套** | 见下 |
| 标题 `h` | ❌ 不要套 | 会被撑成卡片，破坏大纲观感 |
| 列表 `l` / `i` | ❌ 不要套 | 会把整段列表撑变形 |
| 超级块 `sb` | ❌ 不要套 | 结构复杂，很容易塌 |
| 嵌入块 / 数据库 | ❌ 不要套 | 结构与渲染都由思源托管，套样式容易错位 |

> 📌 **代码块是重灾区，单独说清楚**：思源自带的代码块已经有语言标签、行号、复制按钮和
> 等宽深色底。再给它套一层卡片，会在代码上方顶出一行标题栏，和语言标签叠在一起，
> 非常难看。
>
> **即使用户明说「代码示例用终端风格」，也不要把样式套到代码块上** ——
> 直接跟他说明：思源的代码块本身已经足够清晰，再套反而会打架，建议保持原样。
> 这条优先于用户的字面要求，除非他看了说明之后仍然坚持。

## 硬规矩

1. **只写 `custom-deco-*` 属性，绝不改正文。** 不要调用任何写内容的接口。
2. **样式名必须来自清单**；写错了不会报错，只是样式悄无声息地不生效。
3. **皮肤类样式只写 `custom-deco-style`**，不要给 Callout / 表格 / 分割线 / 页签写图标和标题。
4. **改动超过三五个块时，先把方案列给用户看**（哪个块 → 哪个样式），确认后再写。
5. 用户说「只改样式别改文字」时，改完**抽查一两个没被套样式的段落**，确认一个字没动。

## 常见搭配（参考，不是硬规定）

| 内容 | 建议方向 |
|---|---|
| 结论 / 重点 | `重点总结`、`创意卡片` 这类 `block` 样式 |
| 注意 / 提醒 | `备忘便签`、`便利贴·柠檬`、`Callout-警告` |
| 引用别人的话 | 只对**引述块**用 `quote` 类：`灰调引述`、`气泡引述·紫` |
| 原生提示框 | 只对 **Callout 块**用 `callout` 类：`Callout·柔和衬色`、`Asri-Callout样式` |
| 待办 | `待办事项`、`Callout-待办` |

## 出问题怎么办

- 清单读不到 → 让用户把「轻饰笔记」插件**禁用再启用**一次，它会重新导出。
- 样式写了没效果 → 先确认样式名和清单里的 `name` **完全一致**（包括「·」这类符号），
  再确认这个样式属于当前块类型（`blockType`）。
- 自定义样式和别人对不上 → 清单是按工作区各自独立导出的，确认读的是当前工作区那份。
- 找不到 Callout / 页签块 → 确认思源版本为 3.8+，并用 `blocks.type` 的短类型码查询。
