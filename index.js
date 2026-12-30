"use strict";
const siyuan = require("siyuan");
const { showMessage, Dialog, openEmoji, Menu } = siyuan;

// 自定义图标（通过 this.addIcons 注册为思源全局图标，用于顶栏+右键菜单）
// 参考轻语做法：模块级常量，onload 中注册一次即可，无需主题切换兜底
const PLUGIN_ICON = `
<symbol id="iconDecoCard" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M3 9h18"/>
    <path d="M7 13h6"/>
</symbol>
<symbol id="iconDecoSparkle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>
    <path d="M19 15l.6 1.4 1.4.6-1.4.6L19 19l-.6-1.4-1.4-.6 1.4-.6L19 15z"/>
</symbol>
<symbol id="iconDecoLayers" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
</symbol>
<symbol id="iconDecoPalette" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
</symbol>
<symbol id="iconDecoBrush" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="m14.622 17.897-10.68-2.913"/>
    <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/>
    <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>
</symbol>
<symbol id="iconDecoWand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/>
    <path d="m14 7 3 3"/>
    <path d="M5 6v4"/>
    <path d="M19 14v4"/>
    <path d="M10 2v2"/>
    <path d="M7 8H3"/>
    <path d="M21 16h-4"/>
    <path d="M11 3H9"/>
</symbol>
<symbol id="iconDecoFolder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>
</symbol>
<symbol id="iconDecoTag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/>
    <circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>
</symbol>
<symbol id="iconDecoSave" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>
    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/>
    <path d="M6 3v5a1 1 0 0 0 1 1h7"/>
</symbol>
<symbol id="iconDecoTable" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2"/>
    <path d="M12 5v14"/>
    <path d="M3 10h18"/>
</symbol>
<symbol id="iconDecoDivider" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 12h18"/>
</symbol>`;


const CARD_ITEMS = [
    { key: 'newCreativeCard', label: '创意卡片', icon: '✨' },
    { key: 'studyNoteCreativeCard', label: '学习笔记', icon: '📚' },
    { key: 'importantReminderCreativeCard', label: '提醒', icon: '❗' },
    { key: 'codeExampleCreativeCard', label: '代码示例', icon: '💻' },
    { key: 'readingQuoteCreativeCard', label: '读书摘录', icon: '📖' },
    { key: 'todoCreativeCard', label: '待办事项', icon: '✅' },
    { key: 'knowledgePointCreativeCard', label: '知识点', icon: '💡' },
    { key: 'inspirationCreativeCard', label: '灵感记录', icon: '💭' },
    { key: 'warmNoteCreativeCard', label: '温馨便签', icon: '📝' },
    { key: 'projectPlanCreativeCard', label: '项目规划', icon: '📋' },
    { key: 'moodDiaryCreativeCard', label: '心情日记', icon: '🌸' },
    { key: 'dataStatsCreativeCard', label: '数据统计', icon: '📊' },
    { key: 'meetingMinutesCreativeCard', label: '会议纪要', icon: '💼' },

    // 引述块组（QuoteCard）
    { key: 'grayQuoteCard', label: '灰调引述', icon: '' },
    { key: 'blueQuoteCard', label: '蓝调引述', icon: '' },
    { key: 'greenQuoteCard', label: '绿调引述', icon: '' },
    { key: 'orangeQuoteCard', label: '橙调引述', icon: '' },
    { key: 'purpleQuoteCard', label: '紫调引述', icon: '' },
    { key: 'redQuoteCard', label: '红调引述', icon: '' },
    { key: 'yellowQuoteCard', label: '黄调引述', icon: '' },

    // 描边引述组（OutlineQuoteCard）——透明底 + 3px 描边圆角，与调色引述同一套七色
    { key: 'outlineGrayQuoteCard',    label: '描边引述·灰', icon: '' },
    { key: 'outlineBlueQuoteCard',    label: '描边引述·蓝', icon: '' },
    { key: 'outlineGreenQuoteCard',   label: '描边引述·绿', icon: '' },
    { key: 'outlineOrangeQuoteCard',  label: '描边引述·橙', icon: '' },
    { key: 'outlinePurpleQuoteCard',  label: '描边引述·紫', icon: '' },
    { key: 'outlineRedQuoteCard',     label: '描边引述·红', icon: '' },
    { key: 'outlineYellowQuoteCard',  label: '描边引述·黄', icon: '' },

    // 衬色样式组（TintQuoteCard）——厚左条 + 衬色底 + 阴影；衬色由 CSS color-mix 从 --bq-accent 自动派生，亮暗模式自适应
    { key: 'tintPurpleQuoteCard', label: '衬色引述·紫', icon: '' },
    { key: 'tintBlueQuoteCard',   label: '衬色引述·蓝', icon: '' },
    { key: 'tintGreenQuoteCard',  label: '衬色引述·绿', icon: '' },
    { key: 'tintOrangeQuoteCard', label: '衬色引述·橙', icon: '' },
    { key: 'tintRedQuoteCard',    label: '衬色引述·红', icon: '' },
    { key: 'tintYellowQuoteCard', label: '衬色引述·黄', icon: '' },
    { key: 'tintGrayQuoteCard',   label: '衬色引述·灰', icon: '' },

    // 角标样式组（BracketQuoteCard）——一对「」角标收束文字，极简无框；颜色仅用于角标
    { key: 'bracketPurpleQuoteCard', label: '角标引述·紫', icon: '' },
    { key: 'bracketBlueQuoteCard',   label: '角标引述·蓝', icon: '' },
    { key: 'bracketGreenQuoteCard',  label: '角标引述·绿', icon: '' },
    { key: 'bracketOrangeQuoteCard', label: '角标引述·橙', icon: '' },
    { key: 'bracketRedQuoteCard',    label: '角标引述·红', icon: '' },
    { key: 'bracketYellowQuoteCard', label: '角标引述·黄', icon: '' },
    { key: 'bracketGrayQuoteCard',   label: '角标引述·灰', icon: '' },

    // 细边样式组（ThinQuoteCard）——1.5px 细描边 + 极浅衬底 + 16px 大圆角；
    // 衬底由 CSS color-mix 从 --thin-accent 自动派生，亮暗模式自适应
    { key: 'thinYellowQuoteCard', label: '细边引述·黄', icon: '' },
    { key: 'thinGreenQuoteCard',  label: '细边引述·绿', icon: '' },
    { key: 'thinBlueQuoteCard',   label: '细边引述·蓝', icon: '' },
    { key: 'thinOrangeQuoteCard', label: '细边引述·橙', icon: '' },
    { key: 'thinRedQuoteCard',    label: '细边引述·红', icon: '' },
    { key: 'thinPurpleQuoteCard', label: '细边引述·紫', icon: '' },
    { key: 'thinGrayQuoteCard',   label: '细边引述·灰', icon: '' },

    // 气泡样式组（BubbleQuoteCard）——对话气泡，颜色变体；无后缀的“气泡引述”是历史别名（= 紫），CSS 继续兼容
    { key: 'bubblePurpleQuoteCard', label: '气泡引述·紫', icon: '' },
    { key: 'bubbleBlueQuoteCard',   label: '气泡引述·蓝', icon: '' },
    { key: 'bubbleGreenQuoteCard',  label: '气泡引述·绿', icon: '' },
    { key: 'bubbleOrangeQuoteCard', label: '气泡引述·橙', icon: '' },
    { key: 'bubbleRedQuoteCard',    label: '气泡引述·红', icon: '' },
    { key: 'bubbleYellowQuoteCard', label: '气泡引述·黄', icon: '' },
    { key: 'bubbleGrayQuoteCard',   label: '气泡引述·灰', icon: '' },

    // 轻言轻语组（WhisperCard）
    { key: 'timelineRedWhisperCard', label: '时间轴·红', icon: '⏳' },
    { key: 'timelineOrangeWhisperCard', label: '时间轴·橙', icon: '⏳' },
    { key: 'timelineYellowWhisperCard', label: '时间轴·黄', icon: '⏳' },
    { key: 'timelineGreenWhisperCard', label: '时间轴·绿', icon: '⏳' },
    { key: 'timelineCyanWhisperCard', label: '时间轴·青', icon: '⏳' },
    { key: 'timelineBlueWhisperCard', label: '时间轴·蓝', icon: '⏳' },
    { key: 'timelinePurpleWhisperCard', label: '时间轴·紫', icon: '⏳' },
    { key: 'timelinePinkWhisperCard', label: '时间轴·粉', icon: '⏳' },
    { key: 'timelineBlackWhisperCard', label: '时间轴·黑', icon: '⏳' },
    { key: 'timelineGrayWhisperCard', label: '时间轴·灰', icon: '⏳' },

    // 通知卡片组（NoticeCard）
    { key: 'systemNoticeCard', label: '系统通知', icon: 'ℹ️' },
    { key: 'successNoticeCard', label: '成功通知', icon: '✅' },
    { key: 'warningNoticeCard', label: '警告通知', icon: '⚠️' },
    { key: 'errorNoticeCard', label: '错误通知', icon: '❌' },
    { key: 'infoNoticeCard', label: '信息通知', icon: 'ℹ️' },
    { key: 'questionNoticeCard', label: '疑问通知', icon: '❓' },
    { key: 'importantNoticeCard', label: '重要通知', icon: '⭐' },
    { key: 'reminderNoticeCard', label: '提醒通知', icon: '⏰' },
    { key: 'mailNoticeCard', label: '邮件通知', icon: '✉️' },

     // 彩色顶部组（GradientTopCard）
    { key: 'summaryGradientTopCard', label: '重点总结', icon: '🎯' },
    { key: 'newFeatureGradientTopCard', label: '新特性', icon: '🚀' },
    { key: 'growthGradientTopCard', label: '成长笔记', icon: '🌱' },
    { key: 'importantGradientTopCard', label: '重要提醒', icon: '❗' },
    { key: 'techGradientTopCard', label: '技术要点', icon: '⚙️' },
    { key: 'moodGradientTopCard', label: '今日心情', icon: '💭' },
    { key: 'adviceGradientTopCard', label: '专业建议', icon: '🏆' },
    { key: 'ideaGradientTopCard', label: '创意灵感', icon: '💡' },
    { key: 'universalGradientTopCard', label: '万能提示', icon: '✨' },

    // 语录卡片组（ExcerptCard）
    { key: 'quoteExcerptCard', label: '摘录卡片', icon: '❝' },
    { key: 'famousExcerptCard', label: '名言卡片', icon: '💬' },
    { key: 'warningExcerptCard', label: '警示卡片', icon: '⚠️' },
    { key: 'essayExcerptCard', label: '随笔卡片', icon: '📝' },
    { key: 'poeticExcerptCard', label: '诗意卡片', icon: '🌸' },
    { key: 'inspirationExcerptCard', label: '灵感卡片', icon: '💡' },
    { key: 'reflectionExcerptCard', label: '反思卡片', icon: '🤔' },
    { key: 'epiphanyExcerptCard', label: '顿悟卡片', icon: '⚡' },
    { key: 'treasureExcerptCard', label: '珍藏卡片', icon: '🔖' },

    // 轻语组（ChatWhisperCard）
    { key: 'receiveChatWhisperCard', label: '接收消息', icon: '' },
    { key: 'sendChatWhisperCard', label: '发送消息', icon: '' },
    { key: 'diaryChatWhisperCard', label: '碎碎念', icon: '💬' },

    // 细时间轴组（ThinWhisperCard）
    { key: 'timelineRedThinWhisperCard', label: '时间轴·红细', icon: '⏳' },
    { key: 'timelineOrangeThinWhisperCard', label: '时间轴·橙细', icon: '⏳' },
    { key: 'timelineYellowThinWhisperCard', label: '时间轴·黄细', icon: '⏳' },
    { key: 'timelineGreenThinWhisperCard', label: '时间轴·绿细', icon: '⏳' },
    { key: 'timelineCyanThinWhisperCard', label: '时间轴·青细', icon: '⏳' },
    { key: 'timelineBlueThinWhisperCard', label: '时间轴·蓝细', icon: '⏳' },
    { key: 'timelinePurpleThinWhisperCard', label: '时间轴·紫细', icon: '⏳' },
    { key: 'timelinePinkThinWhisperCard', label: '时间轴·粉细', icon: '⏳' },
    { key: 'timelineBlackThinWhisperCard', label: '时间轴·黑细', icon: '⏳' },
    { key: 'timelineGrayThinWhisperCard', label: '时间轴·灰细', icon: '⏳' },

    // 图片相关设置组（ImageCard）
    { key: 'nineGridImageCard', label: '九宫格排列', icon: '🖼️' },

    // Callout样式组（CalloutCard）
    { key: 'foldedExampleCalloutCard', label: 'Callout-折叠示例', icon: '📌' },
    { key: 'abstractCalloutCard',       label: 'Callout-抽象',     icon: '✨' },
    { key: 'infoCalloutCard',           label: 'Callout-信息',     icon: 'ℹ️' },
    { key: 'tipCalloutCard',            label: 'Callout-提示',     icon: '💡' },
    { key: 'successCalloutCard',        label: 'Callout-成功',     icon: '✅' },
    { key: 'warningCalloutCard',        label: 'Callout-警告',     icon: '⚠️' },
    { key: 'dangerCalloutCard',         label: 'Callout-危险',     icon: '🔥' },
    { key: 'noteCalloutCard',       label: 'Callout-笔记',   icon: '📝' },
    { key: 'quoteCalloutCard',      label: 'Callout-引用',   icon: '❝' },
    { key: 'importantCalloutCard',  label: 'Callout-重要',   icon: '⭐' },
    { key: 'questionCalloutCard',   label: 'Callout-问题',   icon: '❓' },
    { key: 'bugCalloutCard',        label: 'Callout-错误',   icon: '🐞' },
    { key: 'exampleCalloutCard',    label: 'Callout-示例',   icon: '📋' },
    { key: 'todoCalloutCard',       label: 'Callout-待办',   icon: '✅' },
    { key: 'ideaCalloutCard',       label: 'Callout-想法',   icon: '💡' },

    // 原生 Callout 皮肤组（思源 3.8+ 的原生 Callout 块，NodeCallout）
    // key 统一以 callout 开头，方便 startsWith 过滤；皮肤颜色跟随 Callout 自身的类型色（--b3-callout-*），
    // 不写图标/标题属性 —— Callout 的图标与标题由思源自带交互编辑
    { key: 'calloutTint',      label: 'Callout·柔和衬色', icon: '' },
    { key: 'calloutTitleBand', label: 'Callout·题栏卡片', icon: '' },
    { key: 'calloutOutline',   label: 'Callout·极简描边', icon: '' },
    { key: 'calloutSideBar',   label: 'Callout·竖条卡片', icon: '' },
    { key: 'calloutBandBar',   label: 'Callout·题栏竖条', icon: '' },
    { key: 'calloutGitHub',    label: 'Callout·GitHub',  icon: '' },
    { key: 'calloutDashed',    label: 'Callout·虚线笔记', icon: '' },
    { key: 'calloutAsri',      label: 'Asri-Callout样式', icon: '' },
    { key: 'calloutStriped',   label: 'Callout·斜纹警示', icon: '' },
    { key: 'calloutIconBox',   label: 'Callout·图标方块', icon: '' },
    { key: 'calloutElevated',  label: 'Callout·浮起卡片', icon: '' },

    // 「轻标注」三款形态（独立二级分类，见 getMenuStructure 的 calloutLightCategory）
    // 与上面 11 款不同，这是同一套排版语言（小字号标签 + 11 枚 SVG 图标 + 0.94em 正文）
    // 下的三种形态：衬底 / 左脊 / 顶脊。形态由皮肤决定，颜色与图标由 data-subtype 决定 ——
    // 同一个「警告」块，选衬底是浅橙底，选左脊是左道橙脊，选顶脊是顶部橙带。
    // key 统一 calloutLight 前缀，方便分组过滤；「外观美化」的 startsWith('callout') 已排除它们。
    { key: 'calloutLightSoft', label: 'Callout·轻标注·衬底', icon: '' },
    { key: 'calloutLightLeft', label: 'Callout·轻标注·左脊', icon: '' },
    { key: 'calloutLightTop',  label: 'Callout·轻标注·顶脊', icon: '' },

    // 渐变色卡片组（GradientCard）
    { key: 'lifeFragmentGradientCard', label: '生活碎片', icon: '🎈' },
    { key: 'warmMomentGradientCard', label: '温暖时刻', icon: '🌇' },
    { key: 'goodThingGradientCard', label: '好物推荐', icon: '🎀' },
    { key: 'broadViewGradientCard', label: '广阔视野', icon: '🌊' },
    { key: 'techSummaryGradientCard', label: '技术总结', icon: '☁️' },
    { key: 'warmDailyGradientCard', label: '温暖日常', icon: '🌇' },
    { key: 'growthRecordGradientCard', label: '成长记录', icon: '🍃' },
    { key: 'inspirationGradientCard', label: '灵感创意', icon: '🔮' },

    // 终端风格组（TerminalCard）
    { key: 'systemLogTerminalCard',   label: '系统日志',   icon: '💻' },
    { key: 'debugInfoTerminalCard',   label: '调试信息',   icon: '🔍' },
    { key: 'warningMsgTerminalCard',  label: '警告信息',   icon: '⚠️' },
    { key: 'errorStackTerminalCard',  label: '错误堆栈',   icon: '🛑' },
    { key: 'successBuildTerminalCard',label: '构建成功',   icon: '🚀' },
    { key: 'securityAuthTerminalCard',label: '安全认证',   icon: '🔒' },
    { key: 'dbConnectionTerminalCard',label: '数据库连接', icon: '🛢️' },
    { key: 'networkStatusTerminalCard',label: '网络状态',  icon: '📡' },
    { key: 'heartBeatTerminalCard',   label: '心跳',       icon: '💓' },

    // 👇 手账卡片组 - key 统一以 JournalCard 结尾，方便 endsWith 过滤 👇
    { key: 'moodTodayJournalCard', label: '今日小幸运', icon: '🌸' },
    { key: 'memoNoteJournalCard', label: '备忘便签', icon: '📝' },
    { key: 'inspirationJournalCard', label: '灵感闪现', icon: '💡' },
    { key: 'gratitudeJournalCard', label: '感恩日记', icon: '🌱' },
    { key: 'littleThoughtsJournalCard', label: '微小心事', icon: '💭' },
    { key: 'goodnightJournalCard', label: '晚安寄语', icon: '🌙' },
    { key: 'tomorrowPlanJournalCard', label: '明日计划', icon: '📅' },
    { key: 'happyFragmentsJournalCard', label: '幸福碎片', icon: '🍓' },

    // 顶线样式组 - 多种颜色可选
    { key: 'topLineBlueCard', label: '优雅顶线·蓝', icon: '🔝' },
    { key: 'topLineRedCard', label: '优雅顶线·红', icon: '🔝' },
    { key: 'topLineGreenCard', label: '优雅顶线·绿', icon: '🔝' },
    { key: 'topLineOrangeCard', label: '优雅顶线·橙', icon: '🔝' },
    { key: 'topLinePurpleCard', label: '优雅顶线·紫', icon: '🔝' },
    { key: 'topLineCyanCard', label: '优雅顶线·青', icon: '🔝' },
    { key: 'topLinePinkCard', label: '优雅顶线·粉', icon: '🔝' },
    { key: 'topLineGrayCard', label: '优雅顶线·灰', icon: '🔝' },

    // 波点格子风组 - 8 款可爱波点样式
    { key: 'polkaPinkCard', label: '波点·粉嫩', icon: '🌸' },
    { key: 'polkaMintCard', label: '波点·薄荷', icon: '🍃' },
    { key: 'polkaSunshineCard', label: '波点·暖阳', icon: '☀️' },
    { key: 'polkaLavenderCard', label: '波点·薰衣草', icon: '💜' },
    { key: 'polkaSkyCard', label: '波点·晴空', icon: '🩵' },
    { key: 'polkaCoralCard', label: '波点·珊瑚橙', icon: '🧡' },
    { key: 'polkaMatchaCard', label: '波点·抹茶', icon: '🍵' },
    { key: 'polkaBerryCard', label: '波点·浆果', icon: '🫐' },

    // 顶条引述组（TitleBarCard）- 引述块场景下顶部色条 + 标题 + 内容
    { key: 'titleBarBlueCard',   label: '顶条引述·蓝', icon: '' },
    { key: 'titleBarRedCard',    label: '顶条引述·红', icon: '' },
    { key: 'titleBarGreenCard',  label: '顶条引述·绿', icon: '' },
    { key: 'titleBarOrangeCard', label: '顶条引述·橙', icon: '' },
    { key: 'titleBarPurpleCard', label: '顶条引述·紫', icon: '' },
    { key: 'titleBarCyanCard',   label: '顶条引述·青', icon: '' },
    { key: 'titleBarPinkCard',   label: '顶条引述·粉', icon: '' },

    // 彩色便签组 - key 分别以 PostCard / MorandiCard / MarkCard 结尾，方便 endsWith 过滤
    { key: 'lemonPostCard',    label: '便利贴·柠檬', icon: '🍋' },
    { key: 'peachPostCard',    label: '便利贴·蜜桃', icon: '🍑' },
    { key: 'mintPostCard',     label: '便利贴·薄荷', icon: '🌿' },
    { key: 'skyPostCard',      label: '便利贴·天空', icon: '☁️' },
    { key: 'grapePostCard',    label: '便利贴·香芋', icon: '🍇' },
    { key: 'sageMorandiCard',  label: '莫兰迪·灰绿', icon: '🌿' },
    { key: 'roseMorandiCard',  label: '莫兰迪·灰粉', icon: '🥀' },
    { key: 'hazeMorandiCard',  label: '莫兰迪·灰蓝', icon: '🌫️' },
    { key: 'oatMorandiCard',   label: '莫兰迪·暖灰', icon: '🌾' },
    { key: 'mauveMorandiCard', label: '莫兰迪·灰紫', icon: '🪻' },
    { key: 'yellowMarkCard',   label: '荧光·黄', icon: '🖍️' },
    { key: 'greenMarkCard',    label: '荧光·绿', icon: '🖍️' },
    { key: 'pinkMarkCard',     label: '荧光·粉', icon: '🖍️' },
    { key: 'blueMarkCard',     label: '荧光·蓝', icon: '🖍️' },
    { key: 'dawnCloudCard',    label: '云笺·晨曦', icon: '🌅' },
    { key: 'mintCloudCard',    label: '云笺·薄荷', icon: '🌿' },
    { key: 'nightCloudCard',   label: '云笺·星空', icon: '🌌' },
    { key: 'peachCloudCard',   label: '云笺·蜜桃', icon: '🍑' },
    { key: 'limeCloudCard',    label: '云笺·青柠', icon: '🍋' },

    // 数据表格组（TableCard）—— 思源原生表格块（NodeTable）的外观皮肤；
    // 表格自带结构，不写图标和标题属性。
    // 数据网格：key 以 TableCard 结尾；三线表：key 以 ThreeLineTableCard 结尾，
    // 数据网格的 filter 要排除 ThreeLine，两者才能各自归组
    { key: 'classicBlueTableCard', label: '表格·经典蓝', icon: '' },
    { key: 'blueThreeLineTableCard', label: '表格·三线深蓝', icon: '' },
    { key: 'stdThreeLineTableCard', label: '表格·标准三线', icon: '' },
    { key: 'boldThreeLineTableCard', label: '表格·三线加粗', icon: '' },
    { key: 'darkRedThreeLineTableCard', label: '表格·三线暗红', icon: '' },
    { key: 'doubleLineThreeLineTableCard', label: '表格·三线双线', icon: '' },
    { key: 'underlineThreeLineTableCard', label: '表格·三线古典', icon: '' },

    // 彩色三线系列（线浓字浓：顶/底 2px 彩色 + 表头线 1px + 表头文字同色）
    // key 统一 c3 前缀，菜单按前缀归入「彩色款」组；demo 酒红 #991b1b 与已有三线暗红同色，不重复添加
    { key: 'c3NavyThreeLineTableCard',     label: '表格·三线藏蓝', icon: '' },
    { key: 'c3RoyalThreeLineTableCard',    label: '表格·三线宝蓝', icon: '' },
    { key: 'c3IndigoThreeLineTableCard',   label: '表格·三线靛蓝', icon: '' },
    { key: 'c3CyanThreeLineTableCard',     label: '表格·三线青蓝', icon: '' },
    { key: 'c3TealThreeLineTableCard',     label: '表格·三线湖绿', icon: '' },
    { key: 'c3MintThreeLineTableCard',     label: '表格·三线薄荷绿', icon: '' },
    { key: 'c3ForestThreeLineTableCard',   label: '表格·三线森绿', icon: '' },
    { key: 'c3OliveThreeLineTableCard',    label: '表格·三线橄榄绿', icon: '' },
    { key: 'c3AmberThreeLineTableCard',    label: '表格·三线琥珀', icon: '' },
    { key: 'c3OrangeThreeLineTableCard',   label: '表格·三线橙红', icon: '' },
    { key: 'c3RoseThreeLineTableCard',     label: '表格·三线玫红', icon: '' },
    { key: 'c3VioletThreeLineTableCard',   label: '表格·三线紫罗兰', icon: '' },
    { key: 'c3PlumThreeLineTableCard',     label: '表格·三线深紫', icon: '' },
    { key: 'c3SlateThreeLineTableCard',    label: '表格·三线石板灰', icon: '' },
    { key: 'c3BrownThreeLineTableCard',    label: '表格·三线棕褐', icon: '' },

    // 彩色三线 · 仅线条彩色（线彩、表头文字跟主题正文字色）
    { key: 'wineLineOnlyThreeLineTableCard', label: '表格·三线酒红线', icon: '' },
    { key: 'navyLineOnlyThreeLineTableCard', label: '表格·三线藏蓝线', icon: '' },

    // ===== 数据网格系列（蓝底白字表头 + 斑马纹的网格皮肤） =====
    // key 前缀分组：g3=彩色款 / bd=边框款 / hl=白底款 / zb=斑马款，均不含 ThreeLine 不会串组。
    // demo 15 色中的「蓝色 #4a8af4」= 已有表格·经典蓝，不重复添加
    { key: 'g3NavyTableCard',   label: '表格·深蓝', icon: '' },
    { key: 'g3CyanTableCard',   label: '表格·青色', icon: '' },
    { key: 'g3MintTableCard',   label: '表格·薄荷绿', icon: '' },
    { key: 'g3ForestTableCard', label: '表格·森绿', icon: '' },
    { key: 'g3LimeTableCard',   label: '表格·黄绿', icon: '' },
    { key: 'g3YellowTableCard', label: '表格·黄色', icon: '' },
    { key: 'g3OrangeTableCard', label: '表格·橙色', icon: '' },
    { key: 'g3RedTableCard',    label: '表格·红色', icon: '' },
    { key: 'g3PinkTableCard',   label: '表格·粉色', icon: '' },
    { key: 'g3PurpleTableCard', label: '表格·紫色', icon: '' },
    { key: 'g3IndigoTableCard', label: '表格·靛蓝', icon: '' },
    { key: 'g3GrayTableCard',   label: '表格·灰色', icon: '' },
    { key: 'g3SlateTableCard',  label: '表格·石板灰', icon: '' },
    { key: 'g3BlackTableCard',  label: '表格·黑色', icon: '' },

    // 边框款（蓝色系三种边框形态）
    { key: 'bdLineBlueTableCard', label: '表格·横线蓝', icon: '' },
    { key: 'bdOutBlueTableCard',  label: '表格·外框蓝', icon: '' },
    { key: 'bdNoneBlueTableCard', label: '表格·素面蓝', icon: '' },

    // 白底款（白底彩字表头，更克制的现代款）
    { key: 'hlBlueTableCard', label: '表格·白底蓝', icon: '' },
    { key: 'hlGreenTableCard', label: '表格·白底绿', icon: '' },
    { key: 'hlRedTableCard', label: '表格·白底红', icon: '' },

    // 斑马款（斑马纹开关变体）
    { key: 'zbNoSlateTableCard',    label: '表格·无纹石板灰', icon: '' },
    { key: 'zbOddOrangeTableCard',  label: '表格·反纹橙', icon: '' },
    { key: 'zbYellowLineTableCard', label: '表格·黄调横线', icon: '' },

    // ===== 分割线皮肤（NodeThematicBreak，输入 --- 生成的分割线） =====
    // key 统一以 DividerCard 结尾；颜色走主题变量，默认主题 / Neo 自动适配
    { key: 'fadeGradientDividerCard', label: '分割线·渐隐渐变', icon: '' },
    { key: 'dashedDividerCard',       label: '分割线·虚线', icon: '' },
    { key: 'waveDividerCard',         label: '分割线·波浪线', icon: '' },
    { key: 'elegantWaveDividerCard',  label: '分割线·优雅波浪', icon: '' },
    { key: 'fadeDashedDividerCard',   label: '分割线·虚线渐隐', icon: '' },
    { key: 'fadeDotsDividerCard',     label: '分割线·点阵渐隐', icon: '' },
    { key: 'starDividerCard',         label: '分割线·旋转星芒', icon: '' },
    { key: 'stripeDividerCard',       label: '分割线·斜纹带', icon: '' },
    { key: 'threeBarsDividerCard',    label: '分割线·三竖线', icon: '' },
    { key: 'flowerDividerCard',       label: '分割线·四瓣花', icon: '' },

    // ===== 页签块皮肤（NodeTabs，思源 3.8+ 原生页签块）=====
    // key 统一以 TabCard 结尾；页签的切换 / 显隐 / 重命名由思源自身交互处理，皮肤只负责外观
    // 垂直侧边 = 皮肤自己摆侧边布局；其余四种为顶栏形态 = 皮肤自己摆顶部布局，均不依赖 tabs-position
    { key: 'verticalSideTabCard', label: '页签·垂直侧边', icon: '' },
    { key: 'slideUnderlineTabCard', label: '页签·滑动下划线', icon: '' },
    { key: 'pillCapsuleTabCard', label: '页签·药丸胶囊', icon: '' },
    { key: 'liftCardTabCard', label: '页签·卡片抬起', icon: '' },
    { key: 'segmentedTabCard', label: '页签·分段控制器', icon: '' },

    // ===== 列表块皮肤（NodeList）=====
    // 「看板」：顶层列表项当列标题，其下嵌套的子列表项当卡片，列头按位置自动轮换浅色；
    // 卡片内继续嵌套的更深层级沿用同一套小卡片外观，逐级缩进 12px
    // 「时间轴」：顶层列表项当时间轴节点（圆环 + 加粗标题，按顺序轮换六色），
    // 其下嵌套的子列表项是同色系的浅色小卡片，可继续嵌套
    // 「思维导图」：顶层列表项当主干主题（彩色胶囊），子列表向右生长成分支树，
    // 连接线随分支同色，任意深度保持同样清晰，可无限嵌套
    // 「表格」：把多级列表画成保留层级的树形表格 —— 有子项的列表项占左列并纵向跨满右侧所有子行（父格文字居中），
    // 子列表在右边逐行展开，没有子项的末级项横向铺满剩余宽度；原生序号 / 符号照常显示，只增加表格线
    // key 以 ListCard 结尾；样式挂在列表块本身
    // 菜单顺序：名称字数少的在前，字数相同的按拼音字母顺序排（表格 b → 看板 k）
    { key: 'tableListCard', label: '表格', icon: '' },
    { key: 'kanbanListCard', label: '看板', icon: '' },
    { key: 'timelineListCard', label: '时间轴', icon: '' },
    { key: 'mindmapListCard', label: '思维导图', icon: '' },
];

// 历史标签别名：样式改名后，旧块上的 custom-deco-style 标签仍能映射到新 key
// （渲染由 CSS 兼容选择器兜底，这里只负责逻辑层：标题点击、引述判断等）
const LABEL_ALIASES = {
    '气泡引述': 'bubblePurpleQuoteCard', // 七色化之前无后缀的气泡引述（= 紫）
    // 早期测试版的单色看板标签，统一归到新版「看板」
    '看板·蓝': 'kanbanListCard',
    '看板·青': 'kanbanListCard',
    '看板·绿': 'kanbanListCard',
    '看板·橙': 'kanbanListCard',
    '看板·红': 'kanbanListCard',
    '看板·紫': 'kanbanListCard',
    '看板·粉': 'kanbanListCard',
    '看板·灰': 'kanbanListCard',
};

const TEXT = {
    cardview: '轻饰笔记',

    previewToggle: '悬停预览',
    previewDesc: '鼠标悬停在样式项上时，是否实时显示样式效果预览',
    previewOn: '已开启悬停预览',
    previewOff: '已关闭悬停预览',

    whisperGroup: '时间轴粗', 
    whisperThinGroup: '时间轴细', 
    creativeGroup: '卡片风格',
    gradientCardGroup: '渐变色卡片',
    terminalGroup: '终端风格',   // 新增
    journalCardGroup: '手账卡片',  // 新增
    topLineGroup: '顶线样式',  // 新增这一行
    polkaGroup: '波点格子风',
    titleBarGroup: '顶条引述',  // 顶条引述（引述块场景）
    noticeGroup: '通知卡片',
    gradientTopGroup: '彩色顶部',
    excerptGroup: '引述卡片',  
    calloutGroup: 'Callout样式',
    imageGroup: '图片相关设置',
    chatWhisperGroup: '轻言轻语',       
    quoteGroup: '引述块样式',

    // 一级分类（块类型，最外层）
    blockQuote: '引述块',
    blockNormal: '普通块',
    blockImage: '图片相关',
    blockCallout: 'Callout块',
    blockTable: '表格块',
    blockDivider: '分割线',
    blockTab: '页签块',
    blockList: '列表块',

    // 原生 Callout 皮肤（一级「Callout块」下的二级分类与组）
    categoryCalloutSkin: '外观美化',
    calloutSkinGroup: 'Callout外观',

    // 轻标注（一级「Callout块」下与「外观美化」并列的二级分类）
    // 只有一个皮肤，subGroups 只有一组时菜单不会多出一层，直接列出皮肤项
    categoryCalloutLight: '轻标注',
    calloutLightGroup: '轻标注',

    // 数据网格 / 三线表（一级「表格块」下的二级分类与组）
    categoryTable: '数据网格',
    tableGroup: '数据网格',
    gridClassicGroup: '经典款',
    gridColorGroup: '彩色款',
    gridBorderGroup: '边框款',
    gridHeadGroup: '白底款',
    gridZebraGroup: '斑马款',
    categoryThreeLine: '三线表',
    threeLineGroup: '三线表',
    threeLineBasicGroup: '经典款',
    threeLineColorGroup: '彩色款',
    threeLineLineOnlyGroup: '线稿款',
    categoryDivider: '分割线',
    dividerGroup: '分割线样式',

    // 页签块（一级「页签块」下的分类与组，NodeTabs）
    tabGroup: '页签样式',

    // 列表块（一级「列表块」下的分类与组，NodeList）
    listBoardGroup: '列表样式',

    // 二级分类（块内细分类）
    categoryQuote: '引述类',
    categoryBubble: '气泡样式',
    bubbleGroup: '气泡引述',
    categoryOutline: '描边样式',
    outlineGroup: '描边引述',
    categoryTint: '衬色样式',
    tintGroup: '衬色引述',
    categoryBracket: '角标样式',
    bracketGroup: '角标引述',
    categoryThin: '细边样式',
    thinGroup: '细边引述',
    categoryNormalCard: '普通卡片',
    categoryTimeline: '时间轴',
    categoryLineDecor: '线条装饰',
    categoryChatBubble: '对话气泡',
    categorySticky: '彩色便签',
    postItGroup: '便利贴',
    morandiGroup: '莫兰迪色卡',
    markerGroup: '荧光笔迹',
    cloudGroup: '云霞渐变',
    categoryImage: '图片设置',

    // 自定义块样式
    blockCustom: '自定义',
    customManage: '轻饰笔记',
    showCustomMenuToggle: '显示自定义样式',
    showCustomMenuDesc: '是否在右键菜单中显示「自定义」样式入口（关闭后仍可通过顶栏按钮进入管理器）',
    showCustomMenuOn: '已显示自定义样式入口',
    showCustomMenuOff: '已隐藏自定义样式入口',

    // 样式显隐（独立分类：控制右键菜单中哪些样式项显示或隐藏）
    styleVisibilityTitle: '样式显隐',
    styleVisibilityDesc: '控制右键菜单中哪些样式项显示或隐藏',
    styleVisibilitySearch: '搜索样式...',
    bulkShow: '全部显示',
    bulkHide: '全部隐藏',
    styleVisibilityBuiltIn: '内置样式',
    styleVisibilityCustom: '自定义样式',

    // 设置搜索
    settingsSearch: '设置搜索',
    noSearchResult: '未找到匹配的设置项',
    noSearchHint: '尝试更换关键词，或检查是否有空格/错别字',
    searchResultsFor: '搜索结果',
    customName: '名称',
    customBaseStyle: '基础样式',
    customBaseStyleHint: '先选块类型，再点选具体样式',
    customNeedStyle: '请先选择基础样式',
    customAdd: '新增自定义样式',
    customSave: '保存',
    customEdit: '编辑',
    customDelete: '删除',
    customEmpty: '暂无自定义样式，点击下方“新增”创建',
    customApplied: '已套用自定义样式：',
    customSaved: '已保存自定义样式：',
    customDeleted: '已删除自定义样式',
    customNeedName: '请填写名称',

    // 自定义分组（用户自建，数据沿用 customFolders）
    addFolder: '新建分组',
    folderName: '分组名称',
    allTab: '全部',
    moveToGroup: '移动到分组',
    movedToGroup: '已移动到分组：',
    folderNamePlaceholder: '如：工作、日记',
    needFolderName: '请填写分组名称',
    folderCreated: '已新建分组：',
    folderLabel: '归属分组',
    noFolder: '不归入分组',
    unsorted: '未分类',
    confirmCreate: '创建',
    confirm: '确定',
    renameGroup: '重命名分组',
    groupRenamed: '已重命名分组',
    groupDeleted: '已删除分组，样式已移至未分类',
    customGroup: '分组',
    groupIcon: '分组图标',
    clickPickIcon: '点击选择图标',
    searchIcon: '搜索图标...',
    changeIcon: '更换图标',
    setIconTitle: '设置图标',
    textTab: '文字',
    builtinTab: '内置图标',
    searchContent: '搜索...',
    noIcon: '无',
    loadingEmojis: '正在加载表情…',
    loadFailed: '加载失败',
    enterTextOrEmoji: '输入文字或 Emoji：',
    textPlaceholder: '如：🎯、★、自定义',
    resetToHash: '重置为 #',
    noMatch: '无匹配结果',
    applyHint: '请在文档块的右键菜单中使用「自定义」来套用此样式',

    // 预览 / 选择
    preview: '预览',
    choose: '选择',
    blockOther: '其他',
    customNamePlaceholder: '如：我的日报模板',
    iconPlaceholder: '例如 ✨',
    titlePlaceholder: '卡片标题',

    removeStyle: '移除样式',   // 新增
      
    editCardTitle: '编辑卡片',
    cardType: '类型',
    cardIcon: '图标',
    cardTitle: '标题',
    cancel: '取消',
    confirm: '确定',

    // ===== 批量设置样式 =====
    bulkSet: '批量设置样式',
    bulkQuickPick: '统一选择样式',
    bulkApplyAll: '应用到全部',
    bulkUnset: '未修改',
    bulkApply: '应用',
    bulkApplied: '已批量设置样式：',
    bulkNone: '还没有为任何块选择样式',
    bulkNoBlock: '请先在编辑器中选中要设置的块',
    bulkSearchStyle: '搜索样式...',
    bulkClear: '取消选择',
    bulkClearStyle: '清除样式',
    bulkClearAll: '清除全部样式',
    bulkCleared: '已清除样式：',
    bulkAppliedMixed: '已设置 {set} 个块，清除 {clear} 个块',
    menuSearchStyle: '搜索样式，直接套用…',
    menuSearchEmpty: '没有匹配的样式',
    customStyleGroup: '自定义样式',
    bulkEmptyBlock: '(空块)',
    bulkTip: '已选中 {n} 个块，可为每个块分别指定样式',
    bulkProgress: '已为 {n}/{total} 个块选择样式',
    bulkProgressClear: '已标记清除 {n} 个块的样式',
    bulkProgressEmpty: '点右侧按钮，为每个块选择样式',
};

// 卡片样式作用的三个自定义属性（多处复用，集中定义）
const DECO_ATTRS = ["custom-deco-style", "custom-deco-card-icon", "custom-deco-card-title"];

// ========== 时间轴样式（数据驱动生成，运行时注入 <style>，替代 index.css 中近千行重复静态样式） ==========
// 10 个颜色，每个仅由 浅色 / 暗色边框 / 暗色文字 三个值参数化；
// 粗时间轴: 边框 5px、圆点 0.8em；细时间轴: 边框 3px、圆点 0.5em。
// 注：粗·灰 的 first-child 原始样式缺少 border-radius: 0，这里保留该历史差异以保证渲染完全一致。
const TIMELINE_COLORS = [
    { name: "红", light: "#f43f5e", darkBorder: "#b91c1c", darkText: "#fca5a5" },
    { name: "橙", light: "#f97316", darkBorder: "#c2410c", darkText: "#fdba74" },
    { name: "黄", light: "#eab308", darkBorder: "#b45309", darkText: "#fde047" },
    { name: "绿", light: "#22c55e", darkBorder: "#166534", darkText: "#86efac" },
    { name: "青", light: "#06b6d4", darkBorder: "#0b7285", darkText: "#5eead4" },
    { name: "蓝", light: "#3b82f6", darkBorder: "#1e40af", darkText: "#93c5fd" },
    { name: "紫", light: "#a855f7", darkBorder: "#6b21a8", darkText: "#d8b4fe" },
    { name: "粉", light: "#ec4899", darkBorder: "#9d174d", darkText: "#f9a8d4" },
    { name: "黑", light: "#1e293b", darkBorder: "#1e293b", darkText: "#9ca3af" },
    { name: "灰", light: "#6b7280", darkBorder: "#4b5563", darkText: "#d1d5db" },
];

function generateTimelineCSS() {
    const blocks = [];
    const genLight = (color, { suffix, width, dot, offset, omitFirstRadius }) => {
        const sel = `时间轴·${color.name}${suffix}`;
        const s = (extra) => `.protyle-wysiwyg [custom-deco-style="${sel}"]:not([fold="1"])${extra}`;
        const sibling = `[custom-deco-style="${sel}"]:not([fold="1"])`;
        const firstChild = omitFirstRadius
            ? `    color: ${color.light};\n    font-weight: bold;\n    position: relative;`
            : `    border-radius: 0;\n    color: ${color.light};\n    font-weight: bold;\n    position: relative;`;
        return (
`.protyle-wysiwyg [custom-deco-style="${sel}"]:not([fold="1"]) {
    padding: 0px 6px;
    border-left: ${width}px solid ${color.light};
    border-radius: 0;
    background-color: transparent;
    color: unset;
    overflow: visible;
    margin: 2px 0;
    position: relative;
}
${s("")} + ${sibling} {
    margin-top: -2px;
}
${s(" > ")}[data-node-id]:first-child {
${firstChild}
}
${s(" > ")}[data-node-id]:first-child [contenteditable][spellcheck] {
    text-indent: calc(1em - 16px);
}
${s(" > ")}[data-node-id]:first-child::before {
    content: "";
    position: absolute;
    width: ${dot}em;
    height: ${dot}em;
    top: 45%;
    transform: translateY(-45%);
    left: calc(-8px - ${offset}em);
    border-radius: 50%;
    background-color: #ffffff;
    box-shadow: 0 0 0 0.2em ${color.light};
}
${s("")}::before {
    display: none;
}`
        );
    };
    const genDark = (color, suffix) => {
        const sel = `时间轴·${color.name}${suffix}`;
        const base = `:root[data-theme-mode=dark] .protyle-wysiwyg [custom-deco-style="${sel}"]:not([fold="1"])`;
        return (
`${base} {
    border-left-color: ${color.darkBorder} !important;
}
${base} > [data-node-id]:first-child {
    color: ${color.darkText} !important;
}
${base} > [data-node-id]:first-child::before {
    background-color: #2d2d2d !important;
    box-shadow: 0 0 0 0.2em ${color.darkBorder} !important;
}`
        );
    };
    for (const c of TIMELINE_COLORS) blocks.push(genLight(c, { suffix: "", width: 5, dot: 0.8, offset: 0.4, omitFirstRadius: c.name === "灰" }));
    for (const c of TIMELINE_COLORS) blocks.push(genLight(c, { suffix: "细", width: 3, dot: 0.5, offset: 0.2, omitFirstRadius: false }));
    for (const c of TIMELINE_COLORS) blocks.push(genDark(c, ""));
    for (const c of TIMELINE_COLORS) blocks.push(genDark(c, "细"));
    return blocks.join("\n\n");
}

// ========== 主插件类 ==========
module.exports = class CardStyleWorkshopPlugin extends siyuan.Plugin {
    styleDefaults = null;
    customStyles = [];
    attrsCache = new Map();

    async onload() {
        // 添加图标着色样式
        const style = document.createElement('style');
        style.textContent = `
            .north-menu-icon {
                color: var(--b3-theme-primary);  /* 亮色模式：使用思源主题主色（品牌色） */
            }
            [data-theme-mode="dark"] .north-menu-icon {
                color: var(--b3-theme-on-background);  /* 暗色模式：改用文字色（确保图标可见） */
            }
        `;
        document.head.appendChild(style);

        // 注入数据驱动生成的时间轴样式（替代 index.css 中近千行重复静态样式）
        const timelineStyle = document.createElement('style');
        timelineStyle.id = 'siyuan-deco-timeline';
        timelineStyle.textContent = generateTimelineCSS();
        document.head.appendChild(timelineStyle);
        this._timelineStyle = timelineStyle;

        // 注入自定义图标（贴合「轻饰笔记」卡片样式主题）
        this.addIcons(PLUGIN_ICON);

        this.loadStyleDefaults();

        // 加载用户自定义块样式（持久化于插件数据）
        try {
            this.customStyles = await this.loadData('customStyles') || [];
        } catch (e) {
            console.warn('[CardStyleWorkshop] 读取自定义样式失败', e);
            this.customStyles = [];
        }

        // 加载用户自定义文件夹
        try {
            this.customFolders = await this.loadData('customFolders') || [];
        } catch (e) {
            console.warn('[CardStyleWorkshop] 读取文件夹失败', e);
            this.customFolders = [];
        }

        // 加载悬停预览开关（默认关闭）
        try {
            this.showPreview = this._parseStoredBool(await this.loadData('showPreview'), false);
        } catch (e) {
            console.warn('[CardStyleWorkshop] 读取预览开关失败', e);
            this.showPreview = false;
        }

        // 加载右键菜单「自定义样式」显示开关（默认开启）
        try {
            this.showCustomMenu = this._parseStoredBool(await this.loadData('showCustomMenu'), true);
        } catch (e) {
            console.warn('[CardStyleWorkshop] 读取自定义菜单开关失败', e);
            this.showCustomMenu = true;
        }

        // 加载样式显示控制（隐藏的样式 key 集合，默认全部显示）
        try {
            this.hiddenStyles = (await this.loadData('hiddenStyles')) || [];
            if (!Array.isArray(this.hiddenStyles)) this.hiddenStyles = [];
        } catch (e) {
            console.warn('[CardStyleWorkshop] 读取隐藏样式失败', e);
            this.hiddenStyles = [];
        }

        // 记下当前数据的签名，作为「外部实例改没改数据」的比对基线
        this._snapshotPetalSigs();

        this.state = { menu: null, observer: null, restoreObserver: null };

        // 仅当刚在编辑器内右键、或点击块把手时才允许注入「轻饰笔记」菜单项，
        // 防止主菜单（Alt+\）等其它共用 #commonMenu 的菜单被误注入。
        this._blockMenuArmed = 0;
        this._onDocContextmenu = (e) => {
            if (e.target && e.target.closest && e.target.closest('.protyle-wysiwyg')) {
                this._blockMenuArmed = Date.now();
            }
        };
        this._onDocGutterClick = (e) => {
            if (e.target && e.target.closest && e.target.closest('.protyle-gutters')) {
                this._blockMenuArmed = Date.now();
            }
        };
        document.addEventListener('contextmenu', this._onDocContextmenu, true);
        document.addEventListener('click', this._onDocGutterClick, true);

        this.waitForMenu();
        this.addTitleClickListener();
        this.startAttributeRestoreObserver();

        // ===== AI / MCP 对接 =====
        // 顺序有讲究：先装 saveData 钩子，再挂对外 API，然后导出清单，最后装 skill
        this._installAiApi();
        this._wrapSaveDataForAiCatalog();
        // 清单只在内容变化时才落盘（内部有签名守卫）。
        // 无条件写 petal 会把其它前端实例点燃成「重载 ⇄ 写盘」乒乓，伺服图标因此一直闪。
        this.exportAiCatalog();
        this._installAiSkill();   // 把操作说明写进思源 skill 库，供 AI 加载

    }

    // 布局就绪后注册顶栏按钮（参考轻语：addTopBar 必须在 onLayoutReady 中调用，
    // 而非 onload，否则自定义图标在主题切换后会丢失）
    onLayoutReady() {
        this.addTopBar({
            icon: 'iconDecoCard',
            title: this.getText('customManage', '自定义块样式'),
            position: 'right',
            callback: () => this.openSetting()
        });
    }

    // ============================================================================
    //  数据变更：伺服 / 多前端实例下的图标闪烁
    //
    //  机制：内核在写入 data/storage/petal/<插件名>/ 之后，会向**同一内核的其它前端
    //  实例**广播数据变更（桌面主窗口 + 浏览器伺服页面就是两个实例，发起写入的那个
    //  被排除）。此时如果插件没有覆盖 onDataChanged，思源加载器的判定
    //        shouldReloadOnDataChange: plugin.onDataChanged === Plugin.prototype.onDataChanged
    //  为真，会把插件整包卸载再加载。
    //  再叠加 onload 里的无条件写盘，就成了「重载 → 写盘 → 广播 → 对面重载 → 再写盘」
    //  的乒乓，表现就是图标一直闪 —— 所以只有开伺服才复现。
    //
    //  覆盖本方法后：防抖 → 只读重读 → 签名比对 → 按需就地刷新。全程不写盘。
    // ============================================================================
    onDataChanged() {
        if (this._petalChangedTimer) clearTimeout(this._petalChangedTimer);
        this._petalChangedTimer = setTimeout(() => {
            this._petalChangedTimer = null;
            this._reloadPetalData().catch(() => { /* 读取失败不打扰用户 */ });
        }, 400);
    }

    // 需要跟随外部实例同步的 petal 数据键（同时也是本插件的内存字段名）
    _petalSyncKeys() {
        return ['customStyles', 'customFolders', 'showPreview', 'showCustomMenu', 'hiddenStyles'];
    }

    // 读取布尔的持久化数据。
    // 思源 saveData 只在值为对象时才按 JSON 发送；true / false 会写成无扩展名的纯文本文件，
    // 读取时 getFile 按 text/plain 返回，loadData 拿到的是字符串 "true" / "false"。
    // 所以这里同时接受布尔值和字符串，缺省或无法识别时用 fallback。
    _parseStoredBool(val, fallback) {
        if (typeof val === 'boolean') return val;
        if (typeof val === 'string') {
            const s = val.trim().toLowerCase();
            if (s === 'true') return true;
            if (s === 'false') return false;
        }
        return fallback;
    }

    // 把磁盘读到的值规范化成内存里该字段该有的形状（与 onload 的读取规则保持一致）
    _normalizePetalValue(key, val) {
        switch (key) {
            case 'customStyles':
            case 'customFolders':
            case 'hiddenStyles':
                return Array.isArray(val) ? val : [];
            case 'showPreview':
                return this._parseStoredBool(val, false);
            case 'showCustomMenu':
                return this._parseStoredBool(val, true);
            default:
                return val === undefined ? null : val;
        }
    }

    // 记录当前内存数据的签名，作为「外部有没有改东西」的比对基线
    _snapshotPetalSigs() {
        const sigs = {};
        for (const key of this._petalSyncKeys()) {
            sigs[key] = JSON.stringify(this._normalizePetalValue(key, this[key]));
        }
        this._petalSigs = sigs;
    }

    // 重读磁盘数据。**只读不写** —— 任何写盘都会再次广播，把回环重新点燃
    async _reloadPetalData() {
        if (!this._petalSigs) this._snapshotPetalSigs();
        let changed = false;

        for (const key of this._petalSyncKeys()) {
            let raw;
            try {
                raw = await this.loadData(key);
            } catch (e) {
                continue;   // 单个键读失败不影响其它键
            }

            const next = this._normalizePetalValue(key, raw);
            const sig = JSON.stringify(next);
            if (sig === this._petalSigs[key]) continue;   // 没真变就不动内存，也不重建界面

            this._petalSigs[key] = sig;
            this[key] = next;
            changed = true;
        }

        if (changed) this._refreshUiAfterExternalDataChange();
    }

    // 外部数据变化后刷新界面：只在设置面板开着时才重建，且不打断正在输入的框
    _refreshUiAfterExternalDataChange() {
        const root = this._settingRootEl;
        if (!root || !root.isConnected) return;

        const active = document.activeElement;
        if (active && root.contains(active) && /^(input|textarea|select)$/i.test(active.tagName)) {
            return;   // 用户正在打字，内存已更新，界面下次打开自然是最新
        }

        this.renderCustomStyleManager(root);
    }





    async callSiyuanAPI(endpoint, data) {
        const token = window.siyuan?.config?.api?.token || '';
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Token ${token}`;
        try {
            const res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(data) });
            if (!res.ok) throw new Error(`API失败: ${res.status}`);
            return await res.json();
        } catch (e) {
            console.error(e);
            return null;
        }
    }

    loadStyleDefaults() {
        const defaults = {};
        for (const item of CARD_ITEMS) {
            defaults[item.label] = { icon: item.icon, title: item.label };
        }
        this.styleDefaults = defaults;
    }

    async setAttrs(id, attrs) {
        if (!this.attrsCache.has(id)) {
            this.attrsCache.set(id, {});
        }
        Object.assign(this.attrsCache.get(id), attrs);

        document.querySelectorAll(`[data-node-id="${id}"]`).forEach(el => {
            Object.entries(attrs).forEach(([key, val]) => {
                if (val === '') {
                    el.removeAttribute(key);
                } else {
                    el.setAttribute(key, val);
                }
            });
        });

        try {
            await siyuan.fetchPost("/api/attr/setBlockAttrs", { id, attrs });
        } catch (err) {
            console.warn(`[CardStyleWorkshop] 属性保存失败: ${id}`, err);
        }
    }

    async removeCardStyles(blockId, silent = false) {
        // 列表样式（看板 / 时间轴 / 思维导图 / 表格）存在整张列表块上：在列表项/段落上点「移除样式」时，找到带列表样式的所属列表块
        const clickedEl = document.querySelector(`[data-node-id="${blockId}"]`);
        if (clickedEl && !clickedEl.getAttribute('custom-deco-style')) {
            const styledList = clickedEl.closest('.list[data-type="NodeList"][custom-deco-style^="看板"], .list[data-type="NodeList"][custom-deco-style^="时间轴"], .list[data-type="NodeList"][custom-deco-style^="思维导图"], .list[data-type="NodeList"][custom-deco-style^="表格"]');
            const listId = styledList && styledList.getAttribute('data-node-id');
            if (listId) blockId = listId;
        }
        const attrsResult = await this.callSiyuanAPI('/api/attr/getBlockAttrs', { id: blockId });
        if (!attrsResult || attrsResult.code !== 0) {
            showMessage('获取块属性失败');
            return false;
        }
        const currentAttrs = attrsResult.data || {};

        const newAttrs = {};
        for (const [key, value] of Object.entries(currentAttrs)) {
            if (key.startsWith('custom-deco-')) {
                newAttrs[key] = '';
            }
        }

        try {
            const resetResult = await this.callSiyuanAPI('/api/attr/setBlockAttrs', {
                id: blockId,
                attrs: newAttrs
            });
            if (!resetResult || resetResult.code !== 0) {
                showMessage('重置块属性失败');
                return false;
            }
        } catch (e) {
            console.error(e);
            showMessage('重置块属性时出错');
            return false;
        }

        if (this.attrsCache.has(blockId)) {
            const cached = this.attrsCache.get(blockId);
            Object.keys(cached).forEach(key => {
                if (key.startsWith('custom-deco-')) {
                    delete cached[key];
                }
            });
        }

        document.querySelectorAll(`[data-node-id="${blockId}"]`).forEach(el => {
            Array.from(el.attributes).forEach(attr => {
                if (attr.name.startsWith('custom-deco-')) {
                    el.removeAttribute(attr.name);
                }
            });
        });

        if (!silent) showMessage('卡片样式已移除');
        return true;
    }

    startAttributeRestoreObserver() {
        if (this._restoreObserver) this._restoreObserver.disconnect();
        if (this._interval) clearInterval(this._interval);

        const editor = document.querySelector(".protyle-wysiwyg");
        if (!editor) {
            setTimeout(() => this.startAttributeRestoreObserver(), 500);
            return;
        }

        this._restoreObserver = new MutationObserver(mutations => {
            for (const mut of mutations) {
                if (mut.type === "childList") {
                    mut.addedNodes.forEach(node => {
                        if (node.nodeType !== 1) return;
                        if (node.hasAttribute?.("data-node-id")) {
                            this.restoreBlockAttributes(node);
                        }
                        node.querySelectorAll?.("[data-node-id]").forEach(el => this.restoreBlockAttributes(el));
                    });
                }
                if (mut.type === "attributes" && mut.attributeName?.startsWith("custom-deco-")) {
                    const el = mut.target;
                    const id = el.dataset.nodeId;
                    if (id && this.attrsCache.has(id)) {
                        const cached = this.attrsCache.get(id);
                        const attr = mut.attributeName;
                        if (!el.getAttribute(attr) && cached[attr]) {
                            el.setAttribute(attr, cached[attr]);
                        }
                    }
                }
            }
        });

        this._restoreObserver.observe(editor, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: DECO_ATTRS
        });

        this._interval = setInterval(() => {
            document.querySelectorAll("[custom-deco-style]").forEach(el => {
                const id = el.dataset.nodeId;
                if (id && this.attrsCache.has(id)) {
                    this.restoreBlockAttributes(el);
                }
            });
        }, 5000);
    }

    restoreBlockAttributes(blockEl) {
        const id = blockEl.dataset.nodeId;
        if (!id || !this.attrsCache.has(id)) return;
        const attrs = this.attrsCache.get(id);
        for (const attr of DECO_ATTRS) {
            if (attrs[attr] && !blockEl.getAttribute(attr)) {
                blockEl.setAttribute(attr, attrs[attr]);
            }
        }
    }

    addTitleClickListener() {
        if (this._boundHandleTitleClick) {
            document.removeEventListener('click', this._boundHandleTitleClick);
        }
        this._boundHandleTitleClick = this.handleTitleClick.bind(this);
        document.addEventListener('click', this._boundHandleTitleClick);
    }

    async handleTitleClick(e) {
        const cardBlock = e.target.closest('[custom-deco-style]');
        if (!cardBlock) return;

        const style = cardBlock.getAttribute('custom-deco-style');
        const cardKey = this.getCardKeyByLabel(style);

        // 引述块（quoteBlock 父级）所有样式不弹编辑框——用结构判断而非 key 后缀硬编码，
        // 覆盖 QuoteCard/ExcerptCard/WhisperCard/ThinWhisper/topLine/polka 及自定义样式。
        if (this._isQuoteStyle(style)) return;

        // Callout块（calloutBlock 父级）皮肤同理：Callout 的图标与标题由思源自带交互编辑，
        // 点标题区弹出本插件的编辑框会打架
        if (this._isStyleInParent(style, 'calloutBlock')) return;

        // 表格（tableBlock 父级）皮肤同理：表格没有图标/标题概念，不弹编辑框
        if (this._isStyleInParent(style, 'tableBlock')) return;

        // 分割线（dividerBlock 父级）皮肤同理
        if (this._isStyleInParent(style, 'dividerBlock')) return;

        // 页签块（tabBlock 父级）皮肤同理：页签标题由思源自带的页签交互编辑，不弹编辑框
        if (this._isStyleInParent(style, 'tabBlock')) return;

        // 列表块（listBlock 父级）皮肤同理：看板 / 时间轴 / 思维导图 / 表格样式不写图标/标题，不弹编辑框
        if (this._isStyleInParent(style, 'listBlock')) return;

        // 日记私语等 WhisperCard 变体仍允许弹编辑框（保留旧例外的意图）：
        // 原逻辑是 WhisperCard 全部排除但 diaryChatWhisperCard 例外——上面 _isQuoteStyle 不会命中 normalBlock 的 chatWhisper，
        // 所以 diaryChatWhisperCard 仍会走到这里，保留编辑入口。
        if (cardKey && cardKey.includes('WhisperCard') && cardKey !== 'diaryChatWhisperCard') return;

        // 没有标题属性的普通卡片也不弹
        if (!cardBlock.hasAttribute('custom-deco-card-title') && !(cardKey && cardKey.includes('WhisperCard'))) return;

        // 荧光笔迹等纯排版样式（MarkCard）不渲染图标/标题，点击不弹编辑卡片
        if (cardKey && cardKey.endsWith('MarkCard')) return;

        const rect = cardBlock.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;
        if (offsetY < 44 && offsetX < 220) {
            e.preventDefault();
            e.stopPropagation();
            await this.showEditDialog(cardBlock);
        }
    }

    getCardKeyByLabel(label) {
        for (const item of CARD_ITEMS) {
            if (item.label === label) return item.key;
        }
        // 历史标签别名（如改名前的“气泡引述”）
        if (label && Object.prototype.hasOwnProperty.call(LABEL_ALIASES, label)) {
            return LABEL_ALIASES[label];
        }
        return null;
    }

    // 判断 label 是否属于「引述块（quoteBlock）」父级（顶层第一个 Tab）。
    // 用于：点击标题时不弹编辑框。复用 getMenuStructure 的分类，避免硬编码 key 后缀。
    _isQuoteStyle(label) {
        return this._isStyleInParent(label, 'quoteBlock');
    }

    // 判断 label 是否属于某个一级父级（如 quoteBlock / calloutBlock）下的任意分组
    _isStyleInParent(label, parentId) {
        if (!label) return false;
        const cardKey = this.getCardKeyByLabel(label);
        const structure = this.getMenuStructure();
        const parent = structure.find(p => p.id === parentId);
        if (!parent) return false;
        for (const cat of parent.children) {
            for (const group of cat.subGroups) {
                // 未注册标签（自定义样式等）没有 key，传空串避免过滤器对 null 调字符串方法
                if (typeof group.filter === 'function' && group.filter(label, cardKey || '')) return true;
            }
        }
        return false;
    }

    async showEditDialog(blockEl) {
        const self = this;
        const blockId = blockEl.dataset.nodeId;
        const currentStyle = blockEl.getAttribute('custom-deco-style') || Object.keys(this.styleDefaults)[0] || '';
        const currentTitle = blockEl.getAttribute('custom-deco-card-title') || this.styleDefaults[currentStyle]?.title || '';
        const currentIcon = blockEl.getAttribute('custom-deco-card-icon') || this.styleDefaults[currentStyle]?.icon || '';

        const tabsHtml = this._buildStyleTabsHtml(currentStyle);

        const contentHtml = `
            <div class="b3-dialog__content cs-edit-dialog" style="padding: 20px;">
                <div class="b3-dialog__item" style="margin-bottom: 16px;">
                    <label style="display:block; margin-bottom:8px; font-weight:600; font-size:13px;">${this.getText('cardType', '类型')}</label>
                    <div class="cs-edit-row">
                        ${tabsHtml}
                        <div id="card-style-preview" class="cs-preview-box">
                            <div class="cs-preview-label">👁️ ${this.getText('preview', '预览')}</div>
                            <div id="card-style-preview-inner" class="protyle-wysiwyg" style="flex:1; overflow:auto;"></div>
                        </div>
                    </div>
                    <input id="card-type-select" type="hidden" value="${this._escapeAttr(currentStyle)}">
                </div>
                <div class="b3-dialog__item" style="margin-bottom: 16px;">
                    <label style="display:block; margin-bottom:6px; font-weight:500;">${this.getText('cardIcon', '图标')}</label>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <div id="card-icon-preview" data-icon="${this._escapeAttr(currentIcon)}" class="cs-icon-preview">${this._renderIconHtml(currentIcon) || '😀'}</div>
                        <button class="b3-button b3-button--outline" id="choose-emoji-btn">${this.getText('choose', '选择')}</button>
                    </div>
                </div>
                <div class="b3-dialog__item" style="margin-bottom: 16px;">
                    <label style="display:block; margin-bottom:6px; font-weight:500;">${this.getText('cardTitle', '标题')}</label>
                    <input id="card-title-input" class="b3-text-field" type="text" value="${currentTitle}" placeholder="卡片标题" style="width:100%;">
                </div>
            </div>
            <div class="b3-dialog__action" style="display: flex; justify-content: space-between; padding: 7px 24px;">
                <button class="b3-button b3-button--outline" id="remove-style-btn">${this.getText('removeStyle', '移除样式')}</button>
                <div>
                    <button class="b3-button b3-button--cancel" id="cancel-btn">${this.getText('cancel', '取消')}</button>
                    <button class="b3-button b3-button--outline" id="confirm-btn">${this.getText('confirm', '确定')}</button>
                </div>
            </div>
        `;

        const dialog = new Dialog({
            title: this.getText('editCardTitle', '编辑卡片'),
            content: contentHtml,
            width: Math.min(480, window.innerWidth - 24) + "px"
        });

        const dialogElement = dialog.element;
        const styleInput = dialogElement.querySelector('#card-type-select');
        const iconPreviewEl = dialogElement.querySelector('#card-icon-preview');
        const setIconVal = (v) => {
            iconPreviewEl.dataset.icon = v || '';
            iconPreviewEl.innerHTML = v ? this._renderIconHtml(v) : '😀';
        };
        const titleInput = dialogElement.querySelector('#card-title-input');
        const previewInnerEl = dialogElement.querySelector('#card-style-preview-inner');

        // --- 预览渲染 ---
        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');
        const renderStylePreview = () => {
            if (!previewInnerEl) return;
            const label = styleInput.value;
            if (!label) { previewInnerEl.innerHTML = '<span style="font-size:12px;color:var(--b3-text-color3);">请选择样式</span>'; return; }
            const defaults = self.styleDefaults[label] || { icon: '', title: label };
            const ico = (iconPreviewEl.dataset.icon || '').trim() || defaults.icon;
            const ttl = titleInput.value.trim() || defaults.title;
            const previewKey = self.getCardKeyByLabel(label);
            if (previewKey && previewKey.startsWith('callout')) {
                // 原生 Callout 皮肤：渲染真实 Callout DOM，否则皮肤选择器命中不了
                previewInnerEl.innerHTML = self._calloutPreviewHtml(label, ico, ttl);
                return;
            }
            if (previewKey && previewKey.endsWith('ListCard')) {
                // 列表看板皮肤：渲染真实 NodeList > NodeListItem 结构
                previewInnerEl.innerHTML = self._listPreviewHtml(label);
                return;
            }
            const isBuiltin = /^icon[A-Z]/.test(ico);
            const iconAttr = isBuiltin ? '' : ico;
            previewInnerEl.innerHTML =
                '<div custom-deco-style="' + escapeAttr(label) + '"' +
                (iconAttr ? ' custom-deco-card-icon="' + escapeAttr(iconAttr) + '"' : '') +
                (ttl ? ' custom-deco-card-title="' + escapeAttr(ttl) + '"' : '') +
                ' style="padding:14px 16px;" data-type="NodeParagraph">&nbsp;</div>';
        };
        // 初始渲染
        setTimeout(renderStylePreview, 50);

        // ---- Tab + 芯片交互：切换分类、选中样式 ----
        const tabsEl = dialogElement.querySelector('.cs-style-tabs');
        if (tabsEl) {
            tabsEl.querySelectorAll('.cs-tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    const idx = tab.getAttribute('data-tab');
                    tabsEl.querySelectorAll('.cs-tab').forEach(t => t.classList.toggle('cs-tab--active', t === tab));
                    tabsEl.querySelectorAll('.cs-tab-panel').forEach(p => {
                        p.classList.toggle('cs-tab-panel--active', p.getAttribute('data-panel') === idx);
                    });
                });
            });

            tabsEl.querySelectorAll('.cs-chip').forEach(chip => {
                chip.addEventListener('click', () => {
                    tabsEl.querySelectorAll('.cs-chip.cs-chip--active').forEach(c => c.classList.remove('cs-chip--active'));
                    chip.classList.add('cs-chip--active');
                    styleInput.value = chip.getAttribute('data-label') || '';
                    // 自动填充默认图标和标题
                    const label = styleInput.value;
                    const defaults = this.styleDefaults[label] || { icon: '', title: '' };
                    setIconVal(defaults.icon);
                    titleInput.value = defaults.title;
                    renderStylePreview();
                });
            });
        }

        dialogElement.querySelector('#choose-emoji-btn').addEventListener('click', () => {
            this._pickEmojiIcon((iconPreviewEl.dataset.icon || '').trim(), (picked) => {
                setIconVal(picked);
                renderStylePreview();
            }, dialogElement.querySelector('#choose-emoji-btn'));
        });
        // 预览方块本身也可点击 → 弹 emoji 选择器
        iconPreviewEl.addEventListener('click', () => {
            this._pickEmojiIcon((iconPreviewEl.dataset.icon || '').trim(), (picked) => {
                setIconVal(picked);
                renderStylePreview();
            }, iconPreviewEl);
        });

        // 标题变化时刷新预览
        titleInput.addEventListener('input', renderStylePreview);

        dialogElement.querySelector('#confirm-btn').addEventListener('click', async () => {
            const newStyle = styleInput.value;
            const newIcon = (iconPreviewEl.dataset.icon || '').trim();
            const newTitle = titleInput.value.trim();

            const attrs = {};
            if (newStyle !== currentStyle) attrs["custom-deco-style"] = newStyle;
            if (newIcon !== currentIcon) attrs["custom-deco-card-icon"] = newIcon || this.styleDefaults[newStyle]?.icon || '';
            if (newTitle !== currentTitle) attrs["custom-deco-card-title"] = newTitle || this.styleDefaults[newStyle]?.title || '';

            await this.setAttrs(blockId, attrs);
            dialog.destroy();
        });

        dialogElement.querySelector('#cancel-btn').addEventListener('click', () => dialog.destroy());

        dialogElement.querySelector('#remove-style-btn').addEventListener('click', async () => {
            await this.removeCardStyles(blockId);
            dialog.destroy();
        });
    }

    // （原自定义 Emoji 弹窗 showEmojiPicker 已移除，统一改用思源内核 openEmoji）

    waitForMenu() {
        this.state.menu = document.querySelector("#commonMenu");
        if (this.state.menu) {
            this.observeMenu();
        } else {
            setTimeout(() => this.waitForMenu(), 100);
        }
    }

    observeMenu() {
        if (this.state.observer) this.state.observer.disconnect();
        this.state.observer = new MutationObserver(muts => {
            for (const m of muts) {
                // 主路径：监听 #commonMenu 的 class 变化（从隐藏变为显示）
                if (m.type === "attributes" && m.attributeName === "class") {
                    const oldClass = m.oldValue || "", newClass = m.target.className;
                    if (oldClass.includes("fn__none") && !newClass.includes("fn__none")) {
                        this.insertMenuItem();
                        return;
                    }
                }
                // 兜底 1：监听 style 变化（部分版本直接改 display）
                if (m.type === "attributes" && m.attributeName === "style") {
                    const styleAttr = m.target.getAttribute("style") || "";
                    if (!/display\s*:\s*none/i.test(styleAttr)) {
                        if (!document.querySelector("#North-CardView-Top")) {
                            this.insertMenuItem();
                        }
                        return;
                    }
                }
                // 兜底 2：监听 #commonMenu 子节点变化（菜单内容被重新填充时）
                if (m.type === "childList" && m.target === this.state.menu && m.addedNodes.length > 0) {
                    if (!document.querySelector("#North-CardView-Top")) {
                        this.insertMenuItem();
                    }
                    return;
                }
            }
        });
        this.state.observer.observe(this.state.menu, {
            attributes: true,
            attributeFilter: ["class", "style"],
            attributeOldValue: true,
            childList: true,
            subtree: false
        });
    }

    insertMenuItem() {
        // 仅当 2 秒内刚在编辑器内右键 / 点击块把手时才注入；
        // 主菜单等其它菜单打开时没有该武装标记，直接跳过（块选中态 class 会残留，不能作为判断依据）。
        if (!this._blockMenuArmed || (Date.now() - this._blockMenuArmed) > 2000) return;
        this._blockMenuArmed = 0;

        // 防止重复插入：先清理已存在的插件菜单项（连同它自带的分隔符）
        const removePluginItem = (sel) => {
            const el = document.querySelector(sel);
            if (!el) return;
            [el.previousElementSibling, el.nextElementSibling].forEach(sib => {
                if (sib && sib.classList && sib.classList.contains("b3-menu__separator")
                    && sib.getAttribute("data-id") === "deco-separator") {
                    sib.remove();
                }
            });
            el.remove();
        };
        removePluginItem("#North-BulkStyle-Top");
        removePluginItem("#North-CardView-Top");

        const container = document.querySelector("#commonMenu .b3-menu__items");
        if (!container) return;

        // 定位插入参考点：用户偏好放在菜单最顶部（「转换为」之前）。
        // refItem = 第一个子元素时，insertBefore 会把插件项插到「转换为」前面。
        // Fallback：菜单为空时退回 updateAndCreatedAt 之前 / 最后一个分隔符之后。
        let refItem = container.firstElementChild;
        if (!refItem) {
            refItem = Array.from(container.children)
                .find(i => i.getAttribute("data-id") === "updateAndCreatedAt");
            if (!refItem) {
                const seps = Array.from(container.querySelectorAll(".b3-menu__separator"));
                if (seps.length) {
                    refItem = seps[seps.length - 1].nextElementSibling;
                }
            }
        }

        // 多重 fallback 查找当前选中/悬停的块，兼容桌面端、平板端、移动端
        const findBlockEl = () => {
            return document.querySelector(".protyle-wysiwyg--select")
                || document.querySelector(".protyle-wysiwyg--hl")
                || document.querySelector("[data-node-id].protyle-wysiwyg--hl")
                || document.querySelector(".protyle-wysiwyg__hl [data-node-id]");
        };

        // 延迟重试：处理思源设置选中状态与菜单显示之间的时序差
        // （某些平板/移动端是菜单先弹出、选中 class 后设置）
        const tryInsert = (attempt = 0) => {
            const block = findBlockEl();
            if (block && block.dataset.nodeId) {
                // 多选 ≥2 个块时，菜单最顶部额外提供「批量设置样式」入口
                const selected = this._getSelectedBlockEls();
                if (selected.length >= 2) {
                    const bulkBtn = this.createBulkMenuButton(selected.length);
                    const bulkSep = this.createSeparator();
                    if (refItem && refItem.parentNode === container) {
                        container.insertBefore(bulkBtn, refItem);
                        container.insertBefore(bulkSep, refItem);
                    } else {
                        container.appendChild(bulkBtn);
                        container.appendChild(bulkSep);
                    }
                }

                const topBtn = this.createTopMenuButton(block.dataset.nodeId);
                const sep = this.createSeparator();
                if (refItem && refItem.parentNode === container) {
                    container.insertBefore(topBtn, refItem);
                    container.insertBefore(sep, refItem);
                } else {
                    container.appendChild(sep);
                    container.appendChild(topBtn);
                }
                return;
            }
            if (attempt < 10) {
                setTimeout(() => tryInsert(attempt + 1), 40);
            }
        };

        tryInsert();
    }

    createTopMenuButton(blockId) {
    const btn = document.createElement("button");
    btn.id = "North-CardView-Top";
    btn.className = "b3-menu__item";
    btn.innerHTML = `<svg class="b3-menu__icon north-menu-icon"><use xlink:href="#iconDecoCard"></use></svg>
                     <span class="b3-menu__label">${this.getText('cardview', '卡片视图')}</span>
                     <svg class="b3-menu__icon b3-menu__icon--small"><use xlink:href="#iconRight"></use></svg>`;

        const subMenu = document.createElement("div");
        subMenu.className = "b3-menu__submenu";
        const itemsContainer = document.createElement("div");
        itemsContainer.className = "b3-menu__items";

        // 顶部搜索：直接搜样式名，命中后平铺展示，免去逐级悬停
        const searchWrap = document.createElement("div");
        searchWrap.className = "north-deco-menu-search";
        searchWrap.innerHTML = `<input type="text" placeholder="${this._escapeAttr(this.getText('menuSearchStyle', '搜索样式，直接套用…'))}">`;
        itemsContainer.appendChild(searchWrap);

        const resultsBox = document.createElement("div");
        resultsBox.className = "north-deco-menu-results";
        resultsBox.style.display = "none";
        itemsContainer.appendChild(resultsBox);

        // 一级块分类：引述块 / 普通块 / 图片相关（全部隐藏的分类不显示）
        // 直接挂在 items 下（不套容器），保证思源菜单的键盘导航仍能遍历
        const cascadeEls = [];
        let hasAny = false;
        this.getMenuStructure().forEach(parent => {
            const parentBtn = this.createParentButton(blockId, parent);
            if (parentBtn) {
                itemsContainer.appendChild(parentBtn);
                cascadeEls.push(parentBtn);
                hasAny = true;
            }
        });

        // 用户自定义块样式（预设）
        if (this.showCustomMenu && this.customStyles && this.customStyles.length) {
            const customBtn = this.createCustomParentButton(blockId);
            if (customBtn) {
                itemsContainer.appendChild(customBtn);
                cascadeEls.push(customBtn);
                hasAny = true;
            }
        }

        // 上方没有任何可见项时不加分隔符；「移除样式」始终保留
        if (hasAny) {
            const sep = this.createSeparator();
            itemsContainer.appendChild(sep);
            cascadeEls.push(sep);
        }
        const removeItem = this.createRemoveStyleItem(blockId);
        itemsContainer.appendChild(removeItem);

        // ---- 搜索交互 ----
        const searchInput = searchWrap.querySelector('input');
        const runSearch = (raw) => {
            const kw = String(raw || '').trim().toLowerCase();
            const has = !!kw;
            cascadeEls.forEach(el => { el.style.display = has ? 'none' : ''; });
            resultsBox.style.display = has ? '' : 'none';
            if (!has) { resultsBox.innerHTML = ''; return; }

            const frag = document.createDocumentFragment();
            let count = 0;
            this._buildBulkStyleTree().forEach(l1 => {
                l1.children.forEach(l2 => {
                    const hits = l2.items.filter(it => String(it.name || '').toLowerCase().indexOf(kw) >= 0);
                    if (!hits.length) return;
                    const group = document.createElement('div');
                    group.className = 'north-deco-menu-group';
                    group.textContent = l1.name + ' · ' + l2.name;
                    frag.appendChild(group);
                    hits.forEach(it => {
                        frag.appendChild(this._createStyleSearchItem(blockId, it));
                        count++;
                    });
                });
            });
            if (!count) {
                const empty = document.createElement('div');
                empty.className = 'north-deco-menu-empty';
                empty.textContent = this.getText('menuSearchEmpty', '没有匹配的样式');
                frag.appendChild(empty);
            }
            resultsBox.innerHTML = '';
            resultsBox.appendChild(frag);
        };

        // 输入框在原生菜单里：阻断冒泡，避免菜单把按键/点击当成自身交互处理
        searchInput.addEventListener('mousedown', (e) => e.stopPropagation());
        searchInput.addEventListener('click', (e) => e.stopPropagation());
        searchInput.addEventListener('input', () => runSearch(searchInput.value));
        searchInput.addEventListener('keydown', (e) => {
            e.stopPropagation();
            if (e.key === 'Escape') {
                searchInput.value = '';
                runSearch('');
            }
            if (e.key === 'Enter') {
                e.preventDefault();
                const first = resultsBox.querySelector('.b3-menu__item');
                if (first) first.click();
            }
        });

        subMenu.appendChild(itemsContainer);
        btn.appendChild(subMenu);
        return btn;
    }

    // ========== 一级块分类按钮 → 二级细分类列表 ==========
    createParentButton(blockId, parent) {
        const btn = document.createElement("button");
        btn.className = "b3-menu__item";

        const iconColor = this.getColorForString(parent.id, 60, 50);

        btn.innerHTML = `<svg class="b3-menu__icon" style="color: ${iconColor};"><use xlink:href="${parent.icon}"></use></svg>
                         <span class="b3-menu__label">${this.getText(parent.labelKey)}</span>
                         <svg class="b3-menu__icon b3-menu__icon--small"><use xlink:href="#iconRight"></use></svg>`;

        const subMenu = document.createElement("div");
        subMenu.className = "b3-menu__submenu";
        const itemsContainer = document.createElement("div");
        itemsContainer.className = "b3-menu__items";

        // 二级细分类（如 引述类 / 时间轴 / 线条装饰）
        let hasVisible = false;
        if (parent.flat) {
            // 平铺模式（flat: true 的一级入口）：跳过分类层，条目直接进本子菜单，
            // 避免「分割线」点开里面又是一个「分割线」标题的重复层级
            const hiddenSet = new Set(this.hiddenStyles || []);
            parent.children.forEach(category => {
                category.subGroups.forEach(group => {
                    this.getAllCardItems().forEach(item => {
                        if (hiddenSet.has(item.key)) return;
                        if (group.filter(item.label, item.key)) {
                            itemsContainer.appendChild(this.createCardItem(blockId, item.label, item.key));
                            hasVisible = true;
                        }
                    });
                });
            });
        } else {
            parent.children.forEach(category => {
                const catBtn = this.createCategoryButton(blockId, category);
                if (catBtn) {
                    itemsContainer.appendChild(catBtn);
                    hasVisible = true;
                }
            });
        }
        // 一级入口下没有任何可见分类时，整个入口不显示
        if (!hasVisible) return null;

        subMenu.appendChild(itemsContainer);
        btn.appendChild(subMenu);
        return btn;
    }

    // ========== 二级：分类按钮 → 三级：组列表 ==========
    createCategoryButton(blockId, category) {
        const btn = document.createElement("button");
        btn.className = "b3-menu__item";

        const iconColor = this.getColorForString(category.id, 65, 55);

        btn.innerHTML = `<svg class="b3-menu__icon" style="color: ${iconColor};"><use xlink:href="${category.icon}"></use></svg>
                         <span class="b3-menu__label">${this.getText(category.labelKey)}</span>
                         <svg class="b3-menu__icon b3-menu__icon--small"><use xlink:href="#iconRight"></use></svg>`;

        const subMenu = document.createElement("div");
        subMenu.className = "b3-menu__submenu";
        const itemsContainer = document.createElement("div");
        itemsContainer.className = "b3-menu__items";

        // 三级：该分类下的具体组按钮；分类下仅有一个组时直接平铺条目，省掉一层菜单
        let hasVisible = false;
        if (category.subGroups.length === 1) {
            const hiddenSet = new Set(this.hiddenStyles || []);
            this.getAllCardItems().forEach(item => {
                // 被「样式显示控制」隐藏的项不出现在右键菜单
                if (hiddenSet.has(item.key)) return;
                if (category.subGroups[0].filter(item.label, item.key)) {
                    itemsContainer.appendChild(this.createCardItem(blockId, item.label, item.key));
                    hasVisible = true;
                }
            });
        } else {
            category.subGroups.forEach(group => {
                const groupBtn = this.createSecondaryGroupButton(blockId, group);
                if (groupBtn) {
                    itemsContainer.appendChild(groupBtn);
                    hasVisible = true;
                }
            });
        }
        // 分类下没有任何可见条目时，整个分类菜单不显示
        if (!hasVisible) return null;

        subMenu.appendChild(itemsContainer);
        btn.appendChild(subMenu);
        return btn;
    }

    // ========== 思源笔记原生设置入口：打开自定义块样式管理器 ==========
    // 复写 Plugin.openSetting()，以思源原生设置风格（左侧分类导航 + 右侧内容区）承载管理器，
    // 不再使用自定义 Tab 页。顶栏按钮与右键「管理自定义样式」均调用此方法。
    openSetting() {
        const self = this;
        // 手机端 / 矮窗口下夹紧弹窗尺寸：思源会按 88vw 截宽，固定 1280x780 会让内部布局被挤坏
        const dialog = new Dialog({
            title: this.getText('customManage', '自定义块样式'),
            content: '<div id="cs-setting-root" style="height:100%;width:100%;display:flex;overflow:hidden;"></div>',
            width: Math.min(1280, window.innerWidth - 24) + "px",
            height: Math.min(780, window.innerHeight - 24) + "px"
        });
        const rootEl = dialog.element.querySelector('#cs-setting-root');
        this._settingRootEl = rootEl;
        this._activeSettingsCategory = this._activeSettingsCategory || 'general';
        this.renderCustomStyleManager(rootEl);
    }

    // ========== 辅助：构建「Tab 分类 + 网格芯片」样式选择器（替代多级折叠树）==========
    // 色系芯片色点：无图标且名称含色彩字时，渲染对应色相的小圆点便于扫读
    _colorDotHtml(label) {
        const HUES = { '红': 4, '橙': 25, '黄': 48, '绿': 135, '青': 178, '蓝': 215, '紫': 268, '粉': 325 };
        const m = String(label || '').match(/红|橙|黄|绿|青|蓝|紫|粉|黑|灰/);
        if (!m) return '';
        const bg = HUES[m[0]] !== undefined ? `hsl(${HUES[m[0]]}, 72%, 58%)`
            : (m[0] === '黑' ? '#454545' : '#b9b9b9');
        return `<span class="cs-chip-dot" style="background:${bg};"></span>`;
    }

    _buildStyleTabsHtml(selectedLabel) {
        const structure = this.getMenuStructure();
        const allCards = this.getAllCardItems();
        const findItems = (group) => allCards.filter(item => !!group.filter(item.label, item.key));

        // 收集已归组 label，用于「其他」兜底
        const groupedLabels = new Set();
        structure.forEach(parent => parent.children.forEach(cat => cat.subGroups.forEach(group => {
            findItems(group).forEach(item => groupedLabels.add(item.label));
        })));
        const ungrouped = allCards.filter(item => !groupedLabels.has(item.label) && !item.key.endsWith('ImageCard'));
        const hasOther = ungrouped.length > 0;

        // 渲染某父级 Tab 内的面板（分类分组 + 芯片网格）
        const buildPanel = (parent) => {
            let html = '';
            for (const cat of parent.children) {
                const catLabel = this.getText(cat.labelKey, cat.id);
                let subHtml = '';
                for (const group of cat.subGroups) {
                    const items = findItems(group);
                    if (!items.length) continue;
                    const gLabel = this.getText(group.labelKey, group.id);
                    // 分类下只有一个组、或子组与分类同名时，省掉一层重复标题
                    const hideSubTitle = cat.subGroups.length === 1 || gLabel === catLabel;
                    subHtml += `
                        <div class="cs-cat-block">
                            ${hideSubTitle ? '' : `<div class="cs-cat-block-title">${this._escapeAttr(gLabel)}</div>`}
                            <div class="cs-chip-grid">
                                ${items.map(item => {
                                    const sel = item.label === selectedLabel ? ' cs-chip--active' : '';
                                    const d = this.styleDefaults[item.label] || {};
                                    const ico = d.icon
                                        ? '<span class="cs-chip-ico">' + this._escapeAttr(d.icon) + '</span>'
                                        : this._colorDotHtml(item.label);
                                    return `<div class="cs-chip${sel}" data-label="${this._escapeAttr(item.label)}">${ico}${this._escapeAttr(item.label)}</div>`;
                                }).join('')}
                            </div>
                        </div>`;
                }
                if (!subHtml) continue;
                html += `
                    <div class="cs-cat-group">
                        <div class="cs-cat-group-title">${this._escapeAttr(catLabel)}</div>
                        ${subHtml}
                    </div>`;
            }
            return html;
        };

        // 决定默认激活的 Tab（含「其他」）
        const isInParent = (parent) => parent.children.some(cat => cat.subGroups.some(group =>
            findItems(group).some(it => it.label === selectedLabel)));
        let activeTab = 0;
        for (let p = 0; p < structure.length; p++) { if (isInParent(structure[p])) { activeTab = p; break; } }
        if (hasOther && activeTab === 0 && ungrouped.some(it => it.label === selectedLabel)) activeTab = structure.length;

        // 组装所有 Tab
        const tabs = structure.map((parent, pIdx) => {
            const parentLabel = this.getText(parent.labelKey, parent.id);
            const parentIcon = (parent.icon || '').startsWith('#') ? parent.icon.slice(1) : (parent.icon || '');
            return { pIdx, label: parentLabel, icon: parentIcon, panel: buildPanel(parent) };
        });
        if (hasOther) {
            tabs.push({
                pIdx: structure.length,
                label: this.getText('blockOther', '其他'),
                icon: '',
                panel: `<div class="cs-cat-block"><div class="cs-chip-grid">${ungrouped.map(item => {
                    const sel = item.label === selectedLabel ? ' cs-chip--active' : '';
                    return `<div class="cs-chip${sel}" data-label="${this._escapeAttr(item.label)}">${this._escapeAttr(item.label)}</div>`;
                }).join('')}</div></div>`
            });
        }

        const tabBtns = tabs.map(t => `
            <button class="cs-tab${t.pIdx === activeTab ? ' cs-tab--active' : ''}" data-tab="${t.pIdx}" type="button">
                ${t.icon ? '<svg style="width:14px;height:14px;"><use xlink:href="#' + t.icon + '"></use></svg>' : ''}
                <span>${this._escapeAttr(t.label)}</span>
            </button>`).join('');

        const panels = tabs.map(t => `
            <div class="cs-tab-panel${t.pIdx === activeTab ? ' cs-tab-panel--active' : ''}" data-panel="${t.pIdx}">
                ${t.panel || '<div class="cs-empty">暂无样式</div>'}
            </div>`).join('');

        return `<div class="cs-style-tabs">
            <div class="cs-tab-bar" role="tablist">${tabBtns}</div>
            <div class="cs-tab-panels">${panels}</div>
        </div>`;
    }

    // ========== 打开新增/编辑样式的 Dialog 弹窗（左表单 + 右常驻预览）==========
    openStyleDialog(editId) {
        const self = this;
        const editing = editId ? (this.customStyles || []).find(c => c.id === editId) : null;
        const tabsHtml = this._buildStyleTabsHtml(editing ? editing.style : '');

        const dialogTitle = editing
            ? (this.getText('customEdit', '编辑') + ' · ' + editing.name)
            : this.getText('customAdd', '新增自定义样式');

        const contentHtml = `
            <div class="cs-dlg">
                <div class="cs-dlg__main">
                    <!-- 名称 -->
                    <div class="cs-dlg__field">
                        <label class="cs-dlg__label">${this.getText('customName', '名称')}<sup class="cs-dlg__req">*</sup></label>
                        <input id="cs-d-name" class="b3-text-field" type="text" value="${editing ? this._escapeAttr(editing.name) : ''}" placeholder="${this.getText('customNamePlaceholder', '如：我的日报模板')}" style="width:100%;">
                    </div>

                    <!-- 基础样式（块类型分段 + 具体样式芯片） -->
                    <div class="cs-dlg__field" id="cs-d-style-field">
                        <label class="cs-dlg__label">${this.getText('customBaseStyle', '基础样式')}<sup class="cs-dlg__req">*</sup><span class="cs-dlg__label-hint">${this.getText('customBaseStyleHint', '先选块类型，再点选具体样式')}</span></label>
                        ${tabsHtml}
                        <input id="cs-d-style" type="hidden" value="${this._escapeAttr(editing ? editing.style : '')}">
                    </div>

                    <!-- 图标 + 标题 并排 -->
                    <div class="cs-dlg__row">
                        <div class="cs-dlg__field cs-dlg__field--icon">
                            <label class="cs-dlg__label">${this.getText('cardIcon', '图标')}</label>
                            <span id="cs-d-icon-prev" class="cs-dlg__icon-btn" data-icon="${this._escapeAttr(editing ? (editing.icon || '') : '')}" title="${this.getText('clickPickIcon', '点击选择图标')}"></span>
                        </div>
                        <div class="cs-dlg__field" style="flex:1;">
                            <label class="cs-dlg__label">${this.getText('cardTitle', '标题')}</label>
                            <input id="cs-d-title" class="b3-text-field" type="text" value="${editing ? this._escapeAttr(editing.title || '') : ''}" placeholder="${this.getText('titlePlaceholder', '卡片标题')}" style="width:100%;">
                        </div>
                    </div>

                    <!-- 归属分组 -->
                    <div class="cs-dlg__field">
                        <label class="cs-dlg__label">${this.getText('folderLabel', '归属分组')}</label>
                        <div class="cs-dlg__folder">
                            <select id="cs-d-folder" class="b3-select">${this._buildFolderOptionsHtml(editing ? editing.folderId : '')}</select>
                            <button class="b3-button b3-button--outline" id="cs-d-newgroup" style="flex:none; white-space:nowrap;">+ ${this.getText('addFolder', '新建分组')}</button>
                        </div>
                    </div>
                </div>

                <!-- 右侧常驻预览 -->
                <aside class="cs-dlg__side">
                    <div class="cs-dlg__side-label">
                        <svg style="width:12px;height:12px;"><use xlink:href="#iconEye"></use></svg>${this.getText('preview', '预览')}
                    </div>
                    <div id="cs-d-preview" class="cs-dlg__preview"></div>
                </aside>
            </div>

            <!-- 操作按钮 -->
            <div class="cs-dlg__footer">
                <button class="b3-button b3-button--outline" id="cs-d-cancel">${this.getText('cancel', '取消')}</button>
                <button class="b3-button" id="cs-d-save">
                    <svg style="width:14px;height:14px;"><use xlink:href="#iconDecoSave"></use></svg>
                    ${this.getText('customSave', '保存')}
                </button>
            </div>`;

        const dialog = new Dialog({
            title: dialogTitle,
            content: contentHtml,
            width: Math.min(780, window.innerWidth - 24) + "px"
        });

        const el = dialog.element;
        const nameInput = el.querySelector('#cs-d-name');
        const styleInput = el.querySelector('#cs-d-style');
        const titleInput = el.querySelector('#cs-d-title');
        const previewContainer = el.querySelector('#cs-d-preview');
        const folderSelect = el.querySelector('#cs-d-folder');

        // ---- Tab + 芯片交互：切换分类、选中基础样式 ----
        const tabsEl = el.querySelector('.cs-style-tabs');
        if (tabsEl) {
            tabsEl.querySelectorAll('.cs-tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    const idx = tab.getAttribute('data-tab');
                    tabsEl.querySelectorAll('.cs-tab').forEach(t => t.classList.toggle('cs-tab--active', t === tab));
                    tabsEl.querySelectorAll('.cs-tab-panel').forEach(p => {
                        p.classList.toggle('cs-tab-panel--active', p.getAttribute('data-panel') === idx);
                    });
                });
            });
            tabsEl.querySelectorAll('.cs-chip').forEach(chip => {
                chip.addEventListener('click', () => {
                    tabsEl.querySelectorAll('.cs-chip.cs-chip--active').forEach(c => c.classList.remove('cs-chip--active'));
                    chip.classList.add('cs-chip--active');
                    styleInput.value = chip.getAttribute('data-label') || '';
                    renderPreview();
                });
            });
            // 新建时自动选中当前面板的第一个芯片，保证预览始终有内容、不会存出空样式
            if (!editing && !styleInput.value) {
                const firstChip = tabsEl.querySelector('.cs-tab-panel--active .cs-chip');
                if (firstChip) {
                    firstChip.classList.add('cs-chip--active');
                    styleInput.value = firstChip.getAttribute('data-label') || '';
                }
            }
        }

        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');

        // --- 预览渲染 ---
        // 辅助：在容器内渲染图标预览（内置图标用 SVG，emoji/文字直接文本，空值显示灰色加号）
        const renderIconPreview = (container, val) => {
            if (!container) return;
            container.classList.toggle('is-empty', !val);
            container.innerHTML = '';
            if (!val) {
                container.innerHTML = '<svg style="width:13px;height:13px;opacity:.4;"><use xlink:href="#iconAdd"></use></svg>';
                return;
            }
            const ns = 'http://www.w3.org/2000/svg';
            const isBuiltin = /^icon[A-Z]/.test(val);
            if (isBuiltin) {
                const svg = document.createElementNS(ns, 'svg');
                svg.setAttribute('style', 'width:18px;height:18px;');
                svg.setAttribute('viewBox', '0 0 24 24');
                const use = document.createElementNS(ns, 'use');
                use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#' + val);
                use.setAttribute('href', '#' + val);
                svg.appendChild(use);
                container.appendChild(svg);
            } else if (val.includes('/') || val.includes('.')) {
                // 动态图标路径（如 api/icon/getDynamicIcon?...）用 <img> 渲染
                const img = document.createElement('img');
                const src = val.startsWith('http') || val.startsWith('//') ? val : '/' + val;
                img.src = src;
                img.alt = '';
                img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;';
                container.appendChild(img);
            } else {
                container.textContent = val;
            }
        };

        // 图标预览方块（同时承担值存储：dataset.icon = 当前 emoji）
        const iconPrevEl = el.querySelector('#cs-d-icon-prev');
        const setIconVal = (v) => {
            const val = v || '';
            iconPrevEl.dataset.icon = val;
            renderIconPreview(iconPrevEl, val);
        };
        const refreshIconPreview = () => renderIconPreview(iconPrevEl, (iconPrevEl.dataset.icon || '').trim());
        setTimeout(refreshIconPreview, 50);
        // 预览方块本身也可点击 → 弹 emoji 选择器
        iconPrevEl.addEventListener('click', () => {
            self._pickEmojiIcon((iconPrevEl.dataset.icon || '').trim(), function (picked) {
                setIconVal(picked);
            }, iconPrevEl);
        });

        const renderPreview = () => {
            const label = styleInput.value;
            if (!previewContainer) return;
            if (!label) {
                previewContainer.innerHTML = `<div class="cs-dlg__preview-empty">${self.getText('customNeedStyle', '请先选择基础样式')}</div>`;
                return;
            }
            const defaults = self.styleDefaults[label] || { icon: '', title: label };
            const rawIconVal = (iconPrevEl.dataset.icon || '').trim() || defaults.icon;
            const titleVal = titleInput.value.trim() || defaults.title;

            // 内置图标（iconXxx）CSS content:attr() 无法渲染为 SVG，会显示原始名文本
            // 所以预览时对内置图标不传 custom-deco-card-icon，让 CSS 用默认 emoji fallback
            const isBuiltinIcon = /^icon[A-Z]/.test(rawIconVal);
            const iconAttr = isBuiltinIcon ? '' : rawIconVal;

            const baseKey = self.getCardKeyByLabel(label);
            if (baseKey && baseKey.startsWith('callout')) {
                // 原生 Callout 皮肤：渲染真实 Callout DOM，否则皮肤选择器命中不了
                previewContainer.innerHTML = self._calloutPreviewHtml(label, rawIconVal, titleVal);
                return;
            }
            if (baseKey && baseKey.endsWith('ListCard')) {
                // 列表看板皮肤：渲染真实 NodeList > NodeListItem 结构
                previewContainer.innerHTML = self._listPreviewHtml(label);
                return;
            }

            previewContainer.innerHTML =
                '<div class="protyle-wysiwyg"><div custom-deco-style="' + escapeAttr(label) + '"' +
                (iconAttr ? ' custom-deco-card-icon="' + escapeAttr(iconAttr) + '"' : '') +
                (titleVal ? ' custom-deco-card-title="' + escapeAttr(titleVal) + '"' : '') +
                ' style="padding:12px 14px;" data-type="NodeParagraph">&nbsp;</div></div>';
        };

        setTimeout(renderPreview, 50);
        titleInput.addEventListener('input', renderPreview);

        // 在弹窗内直接新建分组，并自动选中
        const newGroupBtn = el.querySelector('#cs-d-newgroup');
        if (newGroupBtn) newGroupBtn.addEventListener('click', () => {
            self.openGroupDialog(null, async (g) => {
                if (!self.customFolders) self.customFolders = [];
                const newId = 'grp_' + Date.now();
                self.customFolders.push({ id: newId, name: g.name, icon: g.icon || '📁' });
                await self.saveData('customFolders', self.customFolders);
                showMessage(self.getText('folderCreated', '已新建分组：') + g.name);
                if (folderSelect) {
                    folderSelect.innerHTML = self._buildFolderOptionsHtml(newId);
                    folderSelect.value = newId;
                }
                // 同步刷新后台设置面板（若存在）
                if (self._settingRootEl && self._settingRootEl.isConnected) self.renderCustomStyleManager(self._settingRootEl);
            });
        });

        // 保存
        el.querySelector('#cs-d-save').addEventListener('click', async () => {
            const name = nameInput.value.trim();
            const style = styleInput.value;
            const icon = (iconPrevEl.dataset.icon || '').trim();
            const title = titleInput.value.trim();
            const folderId = folderSelect ? folderSelect.value : '';

            if (!name) { showMessage(self.getText('customNeedName', '请填写名称')); nameInput.focus(); return; }
            if (!style) {
                showMessage(self.getText('customNeedStyle', '请先选择基础样式'));
                const styleField = el.querySelector('#cs-d-style-field');
                if (styleField) {
                    styleField.classList.add('cs-dlg__field--error');
                    setTimeout(() => styleField.classList.remove('cs-dlg__field--error'), 1200);
                }
                return;
            }

            const rec = { id: editing ? editing.id : ('cs_' + Date.now()), name, style, icon, title, folderId: folderId || null };
            if (editing) { const idx = self.customStyles.findIndex(c => c.id === editing.id); if (idx >= 0) self.customStyles[idx] = rec; }
            else self.customStyles.push(rec);

            await self.saveData('customStyles', self.customStyles);
            showMessage(self.getText('customSaved', '已保存自定义样式：') + name);
            dialog.destroy();

            // 重渲染设置面板内容以刷新列表
            if (self._settingRootEl && self._settingRootEl.isConnected) {
                self.renderCustomStyleManager(self._settingRootEl);
            }
        });

        // 取消
        const cancelBtn = el.querySelector('#cs-d-cancel');
        if (cancelBtn) cancelBtn.addEventListener('click', () => dialog.destroy());
    }

    // ========== 设置面板渲染：思源原生风格（左侧分类导航 + 右侧内容区）==========
    renderCustomStyleManager(element) {
        const self = this;
        const allStyles = this.customStyles || [];
        const totalCount = allStyles.length;

        // ---- 左侧分类栏 HTML ----
        const categories = [
            { id: 'general', label: '通用', icon: 'iconSettings' },
            { id: 'styles', label: '自定义样式', icon: 'iconSparkles' },
            { id: 'groups', label: '分组管理', icon: 'iconFolder' },
            { id: 'visibility', label: '样式显隐', icon: 'iconEye' }
        ];
        const catHtml = categories.map(c => {
            const isActive = c.id === this._activeSettingsCategory;
            return `<button class="cs-settings-cat-item${isActive ? ' active' : ''}" data-cat="${c.id}">
                <svg class="cs-settings-cat-icon"><use xlink:href="#${c.icon}"></use></svg>
                <span>${c.label}</span>
            </button>`;
        }).join('');

        // ---- 右侧内容区：根据激活分类渲染 ----
        let mainHtml = '';
        if (this._activeSettingsCategory === 'general') {
            mainHtml = this._renderGeneralSettings();
        } else if (this._activeSettingsCategory === 'groups') {
            mainHtml = this._renderGroupSettings();
        } else if (this._activeSettingsCategory === 'visibility') {
            mainHtml = this._renderVisibilitySettings();
        } else {
            mainHtml = this._renderStylesSettings(element);
        }

        // ---- 整体布局（左右分栏）----
        const html = `
            <div id="cs-root" class="cs-settings-layout">
                <aside class="cs-settings-sidebar">
                    <div class="cs-settings-sidebar-header">
                        <svg class="cs-settings-sidebar-header-icon"><use xlink:href="#iconSettings"></use></svg>
                        <span>设置</span>
                    </div>
                    <input type="text" class="cs-settings-sidebar-search" id="cs-settings-search" placeholder="搜索">
                    ${catHtml}
                </aside>
                <div class="cs-settings-main" id="cs-settings-main">
                    ${mainHtml}
                </div>
            </div>`;

        element.innerHTML = html;

        // ====== 交互绑定 ======

        // 分类切换
        element.querySelectorAll('.cs-settings-cat-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const catId = btn.getAttribute('data-cat');
                if (catId === self._activeSettingsCategory) return;
                self._activeSettingsCategory = catId;
                self.renderCustomStyleManager(element);
            });
        });

        // 分类内容事件绑定
        if (this._activeSettingsCategory === 'general') {
            this._bindGeneralSettings(element);
        } else if (this._activeSettingsCategory === 'groups') {
            this._bindGroupSettings(element);
        } else if (this._activeSettingsCategory === 'visibility') {
            this._bindVisibilitySettings(element);
        } else {
            // 自定义样式管理：绑定卡片网格事件
            this._bindStylesSettings(element);
        }

        // 侧栏全局搜索绑定
        this._bindSettingsSearch(element);
    }

    // ---------- 渲染「通用」分类内容 ----------
    _renderGeneralSettings() {
        return `
            <div class="cs-settings-group">
                <div class="cs-settings-section-title">预览</div>
                <div class="cs-settings-group-card">
                    <div class="cs-settings-group-body">
                        <div class="cs-settings-item">
                            <div class="cs-settings-item-text">
                                <div class="cs-settings-item-title">${this.getText('previewToggle', '悬停预览')}</div>
                                <div class="cs-settings-item-desc">${this.getText('previewDesc', '鼠标悬停在样式项上时，是否实时显示样式效果预览')}</div>
                            </div>
                            <div class="cs-settings-item-ctrl">
                                <label class="cs-switch">
                                    <input type="checkbox" id="cs-toggle-preview" ${this.showPreview ? 'checked' : ''}>
                                    <span class="cs-switch-slider"></span>
                                </label>
                            </div>
                        </div>
                        <div class="cs-settings-item">
                            <div class="cs-settings-item-text">
                                <div class="cs-settings-item-title">${this.getText('showCustomMenuToggle', '显示自定义样式')}</div>
                                <div class="cs-settings-item-desc">${this.getText('showCustomMenuDesc', '是否在右键菜单中显示「自定义」样式入口（关闭后仍可通过顶栏按钮进入管理器）')}</div>
                            </div>
                            <div class="cs-settings-item-ctrl">
                                <label class="cs-switch">
                                    <input type="checkbox" id="cs-toggle-custom-menu" ${this.showCustomMenu ? 'checked' : ''}>
                                    <span class="cs-switch-slider"></span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    }

    _bindGeneralSettings(element) {
        const self = this;
        const previewToggle = element.querySelector('#cs-toggle-preview');
        if (previewToggle) {
            previewToggle.addEventListener('change', async (e) => {
                self.showPreview = e.target.checked;
                try {
                    await self.saveData('showPreview', self.showPreview);
                } catch (err) { /* 忽略保存失败 */ }
                showMessage(self.getText(e.target.checked ? 'previewOn' : 'previewOff',
                    e.target.checked ? '已开启悬停预览' : '已关闭悬停预览'));
            });
        }
        // 右键菜单「自定义样式」显示开关
        const customMenuToggle = element.querySelector('#cs-toggle-custom-menu');
        if (customMenuToggle) {
            customMenuToggle.addEventListener('change', async (e) => {
                self.showCustomMenu = e.target.checked;
                try {
                    await self.saveData('showCustomMenu', self.showCustomMenu);
                } catch (err) { /* 忽略保存失败 */ }
                showMessage(self.getText(e.target.checked ? 'showCustomMenuOn' : 'showCustomMenuOff',
                    e.target.checked ? '已显示自定义样式入口' : '已隐藏自定义样式入口'));
            });
        }
    }

    // ---------- 渲染「分组管理」分类内容 ----------
    _renderGroupSettings() {
        const folders = this.customFolders || [];
        const styles = this.customStyles || [];

        // 每个分组的样式数量
        const countMap = {};
        styles.forEach(s => {
            const fid = s.folderId || '__none__';
            countMap[fid] = (countMap[fid] || 0) + 1;
        });

        let rowsHtml = '';
        if (folders.length === 0) {
            rowsHtml = `
                <div class="cs-empty-state">
                    <div class="cs-empty-illustration">📁</div>
                    <div class="cs-empty-title">${this.getText('groupEmptyTitle', '还没有任何分组')}</div>
                    <div class="cs-empty-desc">${this.getText('groupEmptyHint2', '点击右上角「新建分组」开始整理你的样式')}</div>
                </div>`;
        } else {
            rowsHtml = folders.map((g, idx) => {
                const cnt = countMap[g.id] || 0;
                return `
                    <div class="cs-group-chip" data-gid="${g.id}" style="animation-delay:${idx * 40}ms;" title="${cnt} ${this.getText('customCountUnit', '个样式')}">
                        <span class="cs-group-chip__icon">${this._renderIconHtml(g.icon) || '📁'}</span>
                        <span class="cs-group-chip__name">${this._escapeAttr(g.name)}</span>
                        <span class="cs-group-chip__count">${cnt}</span>
                        <span class="cs-group-chip__actions">
                            <button class="cs-group-row__act" data-g-edit="${g.id}" title="${this.getText('edit', '编辑')}">
                                <svg style="width:13px;height:13px;"><use xlink:href="#iconEdit"></use></svg>
                            </button>
                            <button class="cs-group-row__act cs-group-row__act--del" data-g-del="${g.id}" title="${this.getText('delete', '删除')}">
                                <svg style="width:13px;height:13px;"><use xlink:href="#iconTrashcan"></use></svg>
                            </button>
                        </span>
                    </div>`;
            }).join('');
        }

        return `
            <div class="cs-settings-group">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0 0 10px 4px;">
                    <div class="cs-settings-section-title" style="margin:0;">${this.getText('groupManage', '分组管理')}</div>
                    <button class="cs-action-btn cs-action-btn--primary" id="cs-btn-newgroup2" title="${this.getText('customGroup', '新建分组')}">
                        <svg style="width:15px;height:15px;"><use xlink:href="#iconAdd"></use></svg>
                        <span>${this.getText('customGroup', '新建分组')}</span>
                    </button>
                </div>
                <div class="cs-settings-group-card" style="padding:12px 16px;">
                    <div class="cs-group-chip-list">
                        ${rowsHtml}
                    </div>
                </div>
            </div>`;
    }

    // ---------- 渲染「样式显隐」分类内容（开关行式：状态一目了然） ----------
    _renderVisibilitySettings() {
        const hiddenSet = new Set(this.hiddenStyles || []);
        const allStyles = CARD_ITEMS || [];
        const customStyles = this.customStyles || [];

        // 单个显隐行（图标 + 名称 + 开关）
        const itemRow = (key, label, icon, isHidden) => `
                                <div class="cs-visibility-item${isHidden ? ' cs-visibility-item--hidden' : ''}" data-vs-key="${this._escapeAttr(key)}">
                                    <span class="cs-visibility-item__icon">${this._renderIconHtml(icon) || ''}</span>
                                    <span class="cs-visibility-item__label">${this._escapeAttr(label)}</span>
                                    <label class="cs-switch cs-switch--sm">
                                        <input type="checkbox" class="cs-vs-toggle" data-vs-key="${this._escapeAttr(key)}" ${!isHidden ? 'checked' : ''}>
                                        <span class="cs-switch-slider"></span>
                                    </label>
                                </div>`;

        // 分组头部（名称 + 计数 + 批量操作）
        const header = (label, visible, total) => `
                            <div class="cs-visibility-group__header">
                                <span class="cs-visibility-group__name">${this._escapeAttr(label)}</span>
                                <span class="cs-visibility-group__right">
                                    <span class="cs-visibility-group__count">${visible}/${total} ${this.getText('visible', '显示')}</span>
                                    <button class="cs-vs-bulk" data-vs-bulk="show">${this.getText('bulkShow', '全部显示')}</button>
                                    <button class="cs-vs-bulk" data-vs-bulk="hide">${this.getText('bulkHide', '全部隐藏')}</button>
                                </span>
                            </div>
                            <div class="cs-visibility-items">`;

        // 按菜单层级分组内置样式
        const structure = this.getMenuStructure();
        let sectionsHtml = '';

        for (const block of structure) {
            for (const cat of (block.children || [])) {
                for (const sg of (cat.subGroups || [])) {
                    const items = allStyles.filter(item => sg.filter(item.label, item.key));
                    if (!items.length) continue;
                    const groupLabel = this.getText(sg.labelKey, sg.labelKey);
                    const visibleItems = items.filter(i => !hiddenSet.has(i.key));

                    sectionsHtml += `
                        <div class="cs-visibility-group">
                            ${header(groupLabel, visibleItems.length, items.length)}`;
                    for (const item of items) {
                        sectionsHtml += itemRow(item.key, item.label, item.icon, hiddenSet.has(item.key));
                    }
                    sectionsHtml += `
                            </div>
                        </div>`;
                }
            }
        }

        // 自定义样式
        if (customStyles.length) {
            const visibleCustom = customStyles.filter(s => !hiddenSet.has(s.id));
            sectionsHtml += `
                <div class="cs-visibility-group">
                    ${header(this.getText('styleVisibilityCustom', '自定义样式'), visibleCustom.length, customStyles.length)}`;
            for (const cs of customStyles) {
                sectionsHtml += itemRow(cs.id, cs.name, cs.icon, hiddenSet.has(cs.id));
            }
            sectionsHtml += `
                    </div>
                </div>`;
        }

        return `
            <div class="cs-settings-group">
                <div class="cs-settings-section-title">${this.getText('styleVisibilityTitle', '样式显隐')}</div>
                <div class="cs-settings-group-card" style="padding:16px 20px;">
                    <div style="font-size:12.5px; opacity:.6; margin-bottom:12px; line-height:1.5;">
                        ${this.getText('styleVisibilityDesc', '控制右键菜单中哪些样式项显示或隐藏')}
                    </div>
                    <input type="text" class="cs-settings-sidebar-search" id="cs-vs-search" placeholder="${this.getText('styleVisibilitySearch', '搜索样式...')}" style="width:100%; margin-bottom:12px;">
                    <div id="cs-visibility-list">
                        ${sectionsHtml}
                    </div>
                </div>
            </div>`;
    }

    _bindGroupSettings(element) {
        const self = this;
        const ngBtn = element.querySelector('#cs-btn-newgroup2');
        if (ngBtn) ngBtn.addEventListener('click', () => {
            self.openGroupDialog(null, (g) => self.createGroup(g.name, g.icon));
        });

        // 编辑分组
        element.querySelectorAll('[data-g-edit]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-g-edit');
                const f = (self.customFolders || []).find(x => x.id === id);
                if (!f) return;
                self.openGroupDialog(f, (g) => {
                    self.renameGroup(id, g.name, g.icon);
                    self.renderCustomStyleManager(element);
                });
            });
        });

        // 点击芯片 = 编辑分组（按钮除外）
        element.querySelectorAll('.cs-group-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                if (e.target.closest('[data-g-edit]') || e.target.closest('[data-g-del]')) return;
                const id = chip.getAttribute('data-gid');
                const f = (self.customFolders || []).find(x => x.id === id);
                if (!f) return;
                self.openGroupDialog(f, (g) => {
                    self.renameGroup(id, g.name, g.icon);
                    self.renderCustomStyleManager(element);
                });
            });
        });

        // 删除分组（含确认）
        element.querySelectorAll('[data-g-del]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-g-del');
                const f = (self.customFolders || []).find(x => x.id === id);
                const name = f ? f.name : '';
                const dlg = new Dialog({
                    title: self.getText('deleteGroupConfirmTitle', '删除分组'),
                    width: '360px',
                    content: `<div style="padding:20px 24px;">
                        <div style="font-size:13px; line-height:1.6; color:var(--b3-text-color);">
                            ${self.getText('deleteGroupConfirmText', '确定要删除分组')}
                            「<strong style="color:var(--b3-text-color);">${self._escapeAttr(name)}</strong>」
                            ${self.getText('deleteGroupConfirmText2', '吗？分组下的样式会移到「未分类」。')}
                        </div>
                        <div class="fn__flex" style="justify-content:flex-end; gap:8px; margin-top:20px;">
                            <button class="b3-button b3-button--cancel" id="cs-gdel-cancel">${self.getText('cancel', '取消')}</button>
                            <button class="b3-button b3-button--outline" id="cs-gdel-ok" style="padding:6px 20px; font-weight:600;">${self.getText('delete', '删除')}</button>
                        </div>
                    </div>`
                });
                const confirmDel = async () => {
                    dlg.destroy();
                    await self.deleteGroup(id);
                    showMessage(self.getText('groupDeleted', '已删除分组'));
                    self.renderCustomStyleManager(element);
                };
                dlg.element.querySelector('#cs-gdel-ok').addEventListener('click', confirmDel);
                dlg.element.querySelector('#cs-gdel-cancel').addEventListener('click', () => dlg.destroy());
            });
        });

        // 入场动画
        const rows = element.querySelectorAll('.cs-group-chip');
        rows.forEach((row, i) => {
            row.style.opacity = '0';
            row.style.transform = 'translateY(8px)';
            setTimeout(() => {
                row.style.transition = 'opacity .25s ease, transform .25s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
                setTimeout(() => {
                    row.style.transition = '';
                    row.style.transform = '';
                    row.style.opacity = '';
                }, 300);
            }, 40 + i * 40);
        });
    }

    // ---------- 绑定「样式显隐」分类交互（开关行式 + 批量操作） ----------
    _bindVisibilitySettings(element) {
        const self = this;

        const persist = async () => {
            try { await self.saveData('hiddenStyles', self.hiddenStyles); } catch (err) { /* 忽略 */ }
        };
        // 更新分组头部的 x/y 计数
        const updateCount = (group) => {
            const items = group.querySelectorAll('.cs-visibility-item');
            const visibleCount = Array.from(items).filter(el => !el.classList.contains('cs-visibility-item--hidden')).length;
            const countEl = group.querySelector('.cs-visibility-group__count');
            if (countEl) countEl.textContent = `${visibleCount}/${items.length} ${self.getText('visible', '显示')}`;
        };

        // 显隐开关绑定
        element.querySelectorAll('.cs-vs-toggle').forEach(toggle => {
            toggle.addEventListener('change', async (e) => {
                const key = e.target.getAttribute('data-vs-key');
                if (!key) return;
                const itemEl = e.target.closest('.cs-visibility-item');
                if (e.target.checked) {
                    // 显示：从 hiddenStyles 移除
                    self.hiddenStyles = (self.hiddenStyles || []).filter(k => k !== key);
                } else {
                    // 隐藏：加入 hiddenStyles
                    if (!self.hiddenStyles.includes(key)) self.hiddenStyles.push(key);
                }
                await persist();
                if (itemEl) itemEl.classList.toggle('cs-visibility-item--hidden', !e.target.checked);
                const group = itemEl ? itemEl.closest('.cs-visibility-group') : null;
                if (group) updateCount(group);
            });
        });

        // 分组批量显示/隐藏
        element.querySelectorAll('[data-vs-bulk]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const group = btn.closest('.cs-visibility-group');
                if (!group) return;
                const hide = btn.getAttribute('data-vs-bulk') === 'hide';
                group.querySelectorAll('.cs-visibility-item').forEach(itemEl => {
                    const key = itemEl.getAttribute('data-vs-key');
                    if (!key) return;
                    itemEl.classList.toggle('cs-visibility-item--hidden', hide);
                    const cb = itemEl.querySelector('.cs-vs-toggle');
                    if (cb) cb.checked = !hide;
                    if (hide) {
                        if (!self.hiddenStyles.includes(key)) self.hiddenStyles.push(key);
                    } else {
                        self.hiddenStyles = (self.hiddenStyles || []).filter(k => k !== key);
                    }
                });
                await persist();
                updateCount(group);
            });
        });

        // 搜索过滤（隐藏无结果的分组）
        const searchInput = element.querySelector('#cs-vs-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const q = (e.target.value || '').trim().toLowerCase();
                element.querySelectorAll('.cs-visibility-item').forEach(item => {
                    const label = (item.querySelector('.cs-visibility-item__label') || {}).textContent || '';
                    item.style.display = (!q || label.toLowerCase().includes(q)) ? '' : 'none';
                });
                element.querySelectorAll('.cs-visibility-group').forEach(group => {
                    const hasVisible = Array.from(group.querySelectorAll('.cs-visibility-item')).some(el => el.style.display !== 'none');
                    group.style.display = hasVisible ? '' : 'none';
                });
            });
        }
    }

    // ---------- 侧栏全局搜索 ----------
    _bindSettingsSearch(element) {
        const self = this;
        const searchInput = element.querySelector('#cs-settings-search');
        if (!searchInput) return;

        // 防抖：避免每次按键都重新渲染
        let timer = null;

        const doSearch = () => {
            const q = (searchInput.value || '').trim();
            const mainEl = element.querySelector('#cs-settings-main');
            if (!mainEl) return;

            if (!q) {
                // 搜索清空，恢复当前分类视图
                self._restoreCategoryView(element);
                return;
            }
            mainEl.innerHTML = self._renderSearchResults(q);

            // 绑定搜索结果中的通用开关（悬停预览 / 显示自定义样式）
            mainEl.querySelectorAll('.cs-search-toggle').forEach(toggle => {
                toggle.addEventListener('change', async (e) => {
                    const itemRow = e.target.closest('[data-search-key]');
                    const key = itemRow ? itemRow.getAttribute('data-search-key') : '';
                    if (key === 'preview') {
                        self.showPreview = e.target.checked;
                        try { await self.saveData('showPreview', self.showPreview); } catch (err) { /* ignore */ }
                        showMessage(self.getText(e.target.checked ? 'previewOn' : 'previewOff',
                            e.target.checked ? '已开启悬停预览' : '已关闭悬停预览'));
                    } else if (key === 'customMenu') {
                        self.showCustomMenu = e.target.checked;
                        try { await self.saveData('showCustomMenu', self.showCustomMenu); } catch (err) { /* ignore */ }
                        showMessage(self.getText(e.target.checked ? 'showCustomMenuOn' : 'showCustomMenuOff',
                            e.target.checked ? '已显示自定义样式入口' : '已隐藏自定义样式入口'));
                    }
                });
            });

            // 绑定搜索结果中的显隐开关（样式显示/隐藏）
            mainEl.querySelectorAll('.cs-search-vs-toggle').forEach(toggle => {
                toggle.addEventListener('change', async (e) => {
                    const vsKey = e.target.getAttribute('data-vs-key');
                    if (!vsKey) return;
                    if (e.target.checked) {
                        self.hiddenStyles = (self.hiddenStyles || []).filter(k => k !== vsKey);
                    } else {
                        if (!self.hiddenStyles.includes(vsKey)) self.hiddenStyles.push(vsKey);
                    }
                    try { await self.saveData('hiddenStyles', self.hiddenStyles); } catch (err) { /* ignore */ }
                    // 更新该项视觉
                    const itemRow = e.target.closest('[data-vs-key]');
                    if (itemRow) {
                        itemRow.classList.toggle('cs-settings-item--dimmed', !e.target.checked);
                    }
                });
            });
        };

        searchInput.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(doSearch, 180);
        });

        // 回车时也立即触发
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                clearTimeout(timer);
                doSearch();
            }
        });
    }

    _restoreCategoryView(element) {
        let html = '';
        if (this._activeSettingsCategory === 'general') {
            html = this._renderGeneralSettings();
        } else if (this._activeSettingsCategory === 'groups') {
            html = this._renderGroupSettings();
        } else if (this._activeSettingsCategory === 'visibility') {
            html = this._renderVisibilitySettings();
        } else {
            html = this._renderStylesSettings(element);
        }
        const mainEl = element.querySelector('#cs-settings-main');
        if (mainEl) mainEl.innerHTML = html;

        // 重新绑定当前分类的事件
        if (this._activeSettingsCategory === 'general') {
            this._bindGeneralSettings(element);
        } else if (this._activeSettingsCategory === 'groups') {
            this._bindGroupSettings(element);
        } else if (this._activeSettingsCategory === 'visibility') {
            this._bindVisibilitySettings(element);
        } else {
            this._bindStylesSettings(element);
        }
    }

    _renderSearchResults(query) {
        const q = query.toLowerCase();
        const allItems = [];   // 所有匹配项（扁平列表，按类型区分渲染）

        // ---- 1. 通用设置项（带真实开关）----
        const generalDefs = [
            { id: 'cs-search-preview', key: 'preview', label: this.getText('previewToggle', '悬停预览'), desc: this.getText('previewDesc', '鼠标悬停在样式项上时，是否实时显示样式效果预览'), checked: !!this.showPreview, type: 'toggle' },
            { id: 'cs-search-custommenu', key: 'customMenu', label: this.getText('showCustomMenuToggle', '显示自定义样式'), desc: this.getText('showCustomMenuDesc', '是否在右键菜单中显示「自定义」样式入口（关闭后仍可通过顶栏按钮进入管理器）'), checked: !!this.showCustomMenu, type: 'toggle' }
        ];
        generalDefs.forEach(def => {
            if (def.label.toLowerCase().includes(q) || def.desc.toLowerCase().includes(q)) {
                allItems.push({ ...def, icon: 'iconSettings', section: this.getText('blockGeneral', '通用') });
            }
        });

        // ---- 2. 样式显隐项（带真实显隐开关）----
        const hiddenSet = new Set(this.hiddenStyles || []);
        const allCards = CARD_ITEMS || [];
        const customStyles = this.customStyles || [];
        const structure = this.getMenuStructure();

        for (const block of structure) {
            for (const cat of (block.children || [])) {
                for (const sg of (cat.subGroups || [])) {
                    const items = allCards.filter(item => sg.filter(item.label, item.key));
                    items.forEach(m => {
                        if (m.label.toLowerCase().includes(q) || m.key.toLowerCase().includes(q)) {
                            allItems.push({
                                id: 'cs-vs-s-' + m.key,
                                vsKey: m.key,
                                label: m.label,
                                desc: m.key,
                                icon: m.icon || 'iconSparkles',
                                checked: !hiddenSet.has(m.key),
                                type: 'visibility',
                                section: this.getText('styleVisibilityTitle', '样式显隐')
                            });
                        }
                    });
                }
            }
        }
        // 自定义样式的显隐
        customStyles.forEach(cs => {
            if ((cs.name || '').toLowerCase().includes(q)) {
                allItems.push({
                    id: 'cs-vs-c-' + cs.id,
                    vsKey: cs.id,
                    label: cs.name,
                    desc: this.getText('styleVisibilityCustom', '自定义样式'),
                    icon: cs.icon || 'iconSparkles',
                    checked: !hiddenSet.has(cs.id),
                    type: 'visibility',
                    section: this.getText('styleVisibilityTitle', '样式显隐')
                });
            }
        });

        // ---- 3. 分组管理：分组名称（信息行，无开关）----
        const folders = this.customFolders || [];
        folders.forEach(f => {
            if ((f.name || '').toLowerCase().includes(q)) {
                allItems.push({
                    label: f.name,
                    desc: this.getText('groupManage', '分组管理'),
                    icon: f.icon || 'iconFolder',
                    type: 'info',
                    section: this.getText('groupManage', '分组管理')
                });
            }
        });

        // ---- 4. 自定义样式：名称（信息行，无开关）----
        customStyles.forEach(cs => {
            if ((cs.name || '').toLowerCase().includes(q)) {
                // 避免和显隐里重复（同一个自定义样式可能同时命中两处）
                const already = allItems.some(it => it.type === 'visibility' && it.vsKey === cs.id);
                if (!already) {
                    allItems.push({
                        label: cs.name,
                        desc: cs.style ? this.getText('customBaseStyle', '基础样式') + ': ' + cs.style : '',
                        icon: cs.icon || 'iconSparkles',
                        type: 'info',
                        section: this.getText('blockCustom', '自定义样式')
                    });
                }
            }
        });

        // ---- 无结果 ----
        if (!allItems.length) {
            return `
                <div class="cs-search-empty">
                    <div class="cs-search-empty__icon">
                        <svg style="width:48px;height:48px;opacity:.25;"><use xlink:href="#iconSearch"></use></svg>
                    </div>
                    <div class="cs-search-empty__text">${this.getText('noSearchResult', '未找到匹配的设置项')}</div>
                    <div class="cs-search-empty__hint">${this.getText('noSearchHint', '尝试更换关键词，或检查是否有空格/错别字')}</div>
                </div>`;
        }

        // ---- 渲染：使用 .cs-settings-item 风格（无图标，和正常设置项完全一致）----
        const itemsHtml = allItems.map(item => {
            const textHtml = `
                <div class="cs-settings-item-text">
                    <div class="cs-settings-item-title">${this._escapeAttr(item.label)}</div>
                    <div class="cs-settings-item-desc">${this._escapeAttr(item.desc)}</div>
                </div>`;

            if (item.type === 'toggle') {
                // 通用开关项
                return `
                    <div class="cs-settings-item" data-search-type="toggle" data-search-key="${item.key}">
                        ${textHtml}
                        <div class="cs-settings-item-ctrl">
                            <label class="cs-switch">
                                <input type="checkbox" class="cs-search-toggle" id="${item.id}" ${item.checked ? 'checked' : ''}>
                                <span class="cs-switch-slider"></span>
                            </label>
                        </div>
                    </div>`;
            } else if (item.type === 'visibility') {
                // 显隐开关项
                return `
                    <div class="cs-settings-item${item.checked ? '' : ' cs-settings-item--dimmed'}" data-search-type="visibility" data-vs-key="${item.vsKey}">
                        ${textHtml}
                        <div class="cs-settings-item-ctrl">
                            <label class="cs-switch">
                                <input type="checkbox" class="cs-search-vs-toggle" id="${item.id}" data-vs-key="${item.vsKey}" ${item.checked ? 'checked' : ''}>
                                <span class="cs-switch-slider"></span>
                            </label>
                        </div>
                    </div>`;
            } else {
                // 信息行（无开关，如分组名）
                return `
                    <div class="cs-settings-item" data-search-type="info">
                        ${textHtml}
                        <div class="cs-settings-item-ctrl">
                            <span class="cs-settings-item__section-tag">${this._escapeAttr(item.section)}</span>
                        </div>
                    </div>`;
            }
        }).join('');

        return `
            <div class="cs-settings-group">
                <div class="cs-settings-group-card">
                    <div class="cs-settings-group-body">
                        ${itemsHtml}
                    </div>
                </div>
            </div>`;
    }

    // ---------- 渲染「自定义样式」分类内容 ----------
    _renderStylesSettings(element) {
        const allStyles = this.customStyles || [];
        const totalCount = allStyles.length;
        const groups = this._getStylePanelGroups();

        const activeGroupId = this._csActiveGroup || '__all__';
        // 首次渲染时同步 _csActiveGroup，确保后续标签切换有正确的基准值
        if (!this._csActiveGroup) this._csActiveGroup = activeGroupId;
        const activeGroup = groups.find(g => g.id === activeGroupId) || groups[0];
        const activeItems = activeGroup?.items || [];

        // 分组标签栏
        let tabsHtml = '';
        for (const g of groups) {
            const isNone = g.id === '__none__';
            if (!g.items.length && isNone) continue;
            const isActive = g.id === activeGroupId;
            const isEmpty = !g.items.length;
            const icon = this._groupIconSvg(isNone ? '🗂️' : (g.icon || '📁'), { size: 14 });
            tabsHtml += `
                <button class="cs-tab-pill${isActive ? ' cs-tab-pill--active' : ''}${isEmpty ? ' cs-tab-pill--empty' : ''}" data-gid="${g.id}">
                    ${icon}
                    <span class="cs-tab-pill__name">${this._escapeAttr(g.name)}</span>
                    <span class="cs-tab-pill__count">${g.items.length}</span>
                </button>`;
        }

        // 内容区（列表式布局，参考市场/插件列表风格）
        let contentHtml = '';
        if (totalCount === 0) {
            contentHtml = `
                <div class="cs-empty-state">
                    <div class="cs-empty-illustration">✨</div>
                    <div class="cs-empty-title">${this.getText('customEmpty', '暂无自定义样式')}</div>
                    <div class="cs-empty-desc">${this.getText('customEmptyHint', '点击右上角「新增」创建你的第一个样式')}</div>
                    <button class="b3-button b3-button--outline cs-empty-btn" id="cs-btn-new-empty">
                        <svg style="width:14px;height:14px;"><use xlink:href="#iconAdd"></use></svg>
                        ${this.getText('customAdd', '新增自定义样式')}
                    </button>
                </div>`;
        } else if (activeItems.length === 0) {
            contentHtml = `
                <div class="cs-empty-state">
                    <div class="cs-empty-illustration">📂</div>
                    <div class="cs-empty-title">${this.getText('groupEmpty', '该分组暂无样式')}</div>
                    <div class="cs-empty-desc">${this.getText('groupEmptyHint', '切换到其他分组或新建一个样式')}</div>
                </div>`;
        } else {
            contentHtml = `<div class="cs-style-list">`;
            activeItems.forEach((cs, idx) => {
                contentHtml += this._renderStyleRow(cs, idx);
            });
            contentHtml += `</div>`;
        }

        return `
            <div class="cs-settings-group">
                <div class="cs-settings-group-card" style="padding:16px 20px 20px;">
                    <div class="cs-styles-toolbar">
                        <div class="cs-styles-toolbar-left">
                            <span class="cs-styles-toolbar-title">${this.getText('customManage', '自定义块样式')}</span>
                            ${totalCount > 0 ? `<span class="cs-header__badge">${totalCount}</span>` : ''}
                        </div>
                        <div class="cs-styles-toolbar-right">
                            <button class="cs-action-btn" id="cs-btn-newgroup" title="${this.getText('customGroup', '新建分组')}">
                                <svg style="width:15px;height:15px;"><use xlink:href="#iconAdd"></use></svg>
                                <span>${this.getText('customGroup', '分组')}</span>
                            </button>
                            <button class="cs-action-btn cs-action-btn--primary" id="cs-btn-new" title="${this.getText('customAdd', '新增自定义样式')}">
                                <svg style="width:15px;height:15px;"><use xlink:href="#iconAdd"></use></svg>
                                <span>${this.getText('customAdd', '新增')}</span>
                            </button>
                        </div>
                    </div>
                    ${groups.some(g => g.items.length) ? `
                    <nav class="cs-tabs-bar" id="cs-tabs-bar">
                        <div class="cs-tabs-track">
                            ${tabsHtml}
                        </div>
                    </nav>` : ''}
                    <div class="cs-content" id="cs-content" style="flex:1;overflow-y:auto;padding-top:4px;">
                        ${contentHtml}
                    </div>
                </div>
            </div>`;
    }

    _bindStylesSettings(element) {
        const self = this;

        // 新建分组
        const ngBtn = element.querySelector('#cs-btn-newgroup');
        if (ngBtn) ngBtn.addEventListener('click', () => {
            self.openGroupDialog(null, (g) => self.createGroup(g.name, g.icon));
        });

        // 新增按钮（顶部 + 空状态）
        element.querySelectorAll('#cs-btn-new, #cs-btn-new-empty').forEach(btn => {
            if (btn) btn.addEventListener('click', () => self.openStyleDialog(null));
        });

        // 分组标签切换
        element.querySelectorAll('.cs-tab-pill').forEach(tab => {
            tab.addEventListener('click', () => {
                const gid = tab.getAttribute('data-gid');
                if (gid === self._csActiveGroup) return;
                // 更新激活状态：先移除所有标签的 active 类，再给当前点击的加上
                element.querySelectorAll('.cs-tab-pill').forEach(t => t.classList.remove('cs-tab-pill--active'));
                tab.classList.add('cs-tab-pill--active');
                self._csActiveGroup = gid;
                const contentEl = element.querySelector('#cs-content');
                if (contentEl) {
                    contentEl.style.opacity = '0';
                    contentEl.style.transform = 'translateY(6px)';
                    setTimeout(() => {
                        // 只刷新内容区，不重建整个面板
                        self._refreshStylesContent(element);
                        const newContent = element.querySelector('#cs-content');
                        if (newContent) {
                            newContent.style.opacity = '0';
                            newContent.style.transform = 'translateY(6px)';
                            requestAnimationFrame(() => {
                                newContent.style.transition = 'opacity .25s ease, transform .25s ease';
                                newContent.style.opacity = '1';
                                newContent.style.transform = 'translateY(0)';
                            });
                        }
                    }, 120);
                }
                return;
            });
        });

        // 内容区事件（卡片 / 悬停预览 / 入场动画）单独绑定，避免刷新内容时重复绑定工具栏与分类标签
        this._bindStylesContentEvents(element);
    }

    // 内容区事件：仅绑定 #cs-content 内部的可变部分（卡片 / 悬停预览 / 入场动画）
    _bindStylesContentEvents(element) {
        const self = this;

        // 卡片编辑 / 删除 / 点击
        element.querySelectorAll('[data-cs-edit]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                self.openStyleDialog(btn.getAttribute('data-cs-edit'));
            });
        });
        element.querySelectorAll('[data-cs-del]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-cs-del');
                const cs = (self.customStyles || []).find(c => c.id === id);
                const name = cs ? cs.name : '';
                const dlg = new Dialog({
                    title: self.getText('customDeleteConfirmTitle', '删除自定义样式'),
                    width: '360px',
                    content: `<div style="padding:20px 24px;">
                        <div style="font-size:13px; line-height:1.6; color:var(--b3-text-color);">
                            ${self.getText('customDeleteConfirmText', '确定要删除')}
                            「<strong style="color:var(--b3-text-color);">${self._escapeAttr(name)}</strong>」
                            ${self.getText('customDeleteConfirmText2', '吗？此操作不可撤销。')}
                        </div>
                        <div class="fn__flex" style="justify-content:flex-end; gap:8px; margin-top:20px;">
                            <button class="b3-button b3-button--cancel" id="cs-del-cancel">${self.getText('customCancel', '取消')}</button>
                            <button class="b3-button b3-button--outline" id="cs-del-ok" style="padding:6px 20px; font-weight:600;">${self.getText('customDelete', '删除')}</button>
                        </div>
                    </div>`
                });
                const confirmDel = async () => {
                    dlg.destroy();
                    self.customStyles = (self.customStyles || []).filter(c => c.id !== id);
                    await self.saveData('customStyles', self.customStyles);
                    showMessage(self.getText('customDeleted', '已删除自定义样式'));
                    self.renderCustomStyleManager(element);
                };
                dlg.element.querySelector('#cs-del-ok').addEventListener('click', confirmDel);
                dlg.element.querySelector('#cs-del-cancel').addEventListener('click', () => dlg.destroy());
            });
        });
        element.querySelectorAll('[data-cs-move]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                self._openMoveToGroupMenu(btn.getAttribute('data-cs-move'), btn, () => self.renderCustomStyleManager(element));
            });
        });
        element.querySelectorAll('.cs-style-row').forEach(row => {
            row.addEventListener('click', (e) => {
                if (e.target.closest('[data-cs-edit]') || e.target.closest('[data-cs-del]') || e.target.closest('[data-cs-move]')) return;
                self.openStyleDialog(row.getAttribute('data-cs-id'));
            });
        });

        // 悬停预览浮层（严格跟随「悬停预览」开关）
        let hoverPreview = document.getElementById('cs-hover-preview');
        if (!hoverPreview) {
            hoverPreview = document.createElement('div');
            hoverPreview.id = 'cs-hover-preview';
            hoverPreview.className = 'b3-dialog__content';
            hoverPreview.style.cssText = 'position:fixed; z-index:9999; width:420px; max-width:90vw; padding:8px 14px; box-shadow:0 6px 20px rgba(0,0,0,.14); border-radius:8px; background:var(--b3-theme-background); border:1px solid var(--b3-border-color); pointer-events:none; opacity:0; transition:opacity .15s,transform .15s; display:none; transform:scale(.96);';
            document.body.appendChild(hoverPreview);
        }

        element.querySelectorAll('.cs-style-row').forEach(row => {
            row.addEventListener('mouseenter', () => {
                if (!self.showPreview) return;
                const label = row.getAttribute('data-cs-style') || '';
                const ico = row.getAttribute('data-cs-icon') || '';
                const ttl = row.getAttribute('data-cs-title') || '';
                if (!label) return;
                const isBuiltin = /^icon[A-Z]/.test(ico);
                const iconAttr = (ico && !isBuiltin) ? ico : '';
                const titleAttr = ttl || label;
                const hoverKey = self.getCardKeyByLabel(label);
                if (hoverKey && hoverKey.startsWith('callout')) {
                    // 原生 Callout 皮肤：渲染真实 Callout DOM，否则皮肤选择器命中不了
                    hoverPreview.innerHTML = self._calloutPreviewHtml(label);
                } else if (hoverKey && hoverKey.endsWith('ListCard')) {
                    hoverPreview.innerHTML = self._listPreviewHtml(label);
                } else {
                    hoverPreview.innerHTML =
                        '<div class="protyle-wysiwyg">' +
                        '<div custom-deco-style="' + self._escapeAttr(label) + '"' +
                        (iconAttr ? ' custom-deco-card-icon="' + self._escapeAttr(iconAttr) + '"' : '') +
                        (titleAttr ? ' custom-deco-card-title="' + self._escapeAttr(titleAttr) + '"' : '') +
                        ' style="padding:10px 14px;" data-type="NodeParagraph">&nbsp;</div>' +
                        '</div>';
                }
                const rect = row.getBoundingClientRect();
                hoverPreview.style.display = 'block';
                const pw = hoverPreview.offsetWidth, ph = hoverPreview.offsetHeight;
                let left = rect.left + (rect.width - pw) / 2;
                if (left < 8) left = 8;
                if (left + pw > window.innerWidth - 8) left = window.innerWidth - pw - 8;
                let top = rect.bottom + 8;
                if (top + ph > window.innerHeight - 8) {
                    top = rect.top - ph - 8;
                }
                if (top < 8) top = 8;
                hoverPreview.style.left = left + 'px';
                hoverPreview.style.top = top + 'px';
                requestAnimationFrame(() => { hoverPreview.style.opacity = '1'; hoverPreview.style.transform = 'scale(1) translateY(0)'; });
            });
            row.addEventListener('mouseleave', () => {
                hoverPreview.style.opacity = '0';
                hoverPreview.style.transform = 'scale(.96)';
                setTimeout(() => { if (hoverPreview.style.opacity === '0') hoverPreview.style.display = 'none'; }, 160);
            });
        });

        // 入场动画（淡入 + 轻微上移，结束后清理内联样式）
        const rows = element.querySelectorAll('.cs-style-row');
        rows.forEach((row, i) => {
            row.style.opacity = '0';
            row.style.transform = 'translateY(8px)';
            setTimeout(() => {
                row.style.transition = 'opacity .25s ease, transform .25s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
                setTimeout(() => {
                    row.style.transition = '';
                    row.style.transform = '';
                    row.style.opacity = '';
                }, 300);
            }, 40 + i * 35);
        });
    }

    // 仅刷新「自定义样式」分类的内容区（不重建侧栏）
    _refreshStylesContent(element) {
        const allStyles = this.customStyles || [];
        const groups = this._getStylePanelGroups();
        const activeGroupId = this._csActiveGroup || '__all__';
        const activeGroup = groups.find(g => g.id === activeGroupId) || groups[0];
        const activeItems = activeGroup?.items || [];

        let contentHtml = '';
        if (allStyles.length === 0) {
            contentHtml = `
                <div class="cs-empty-state">
                    <div class="cs-empty-illustration">✨</div>
                    <div class="cs-empty-title">${this.getText('customEmpty', '暂无自定义样式')}</div>
                    <div class="cs-empty-desc">${this.getText('customEmptyHint', '点击右上角「新增」创建你的第一个样式')}</div>
                    <button class="b3-button b3-button--outline cs-empty-btn" id="cs-btn-new-empty">
                        <svg style="width:14px;height:14px;"><use xlink:href="#iconAdd"></use></svg>
                        ${this.getText('customAdd', '新增自定义样式')}
                    </button>
                </div>`;
        } else if (activeItems.length === 0) {
            contentHtml = `
                <div class="cs-empty-state">
                    <div class="cs-empty-illustration">📂</div>
                    <div class="cs-empty-title">${this.getText('groupEmpty', '该分组暂无样式')}</div>
                    <div class="cs-empty-desc">${this.getText('groupEmptyHint', '切换到其他分组或新建一个样式')}</div>
                </div>`;
        } else {
            contentHtml = `<div class="cs-style-list">`;
            activeItems.forEach((cs, idx) => {
                contentHtml += this._renderStyleRow(cs, idx);
            });
            contentHtml += `</div>`;
        }

        const contentEl = element.querySelector('#cs-content');
        if (contentEl) contentEl.innerHTML = contentHtml;

        // 重新绑定内容区事件（仅内容区，工具栏/分类标签不重复绑定）
        this._bindStylesContentEvents(element);
    }

    // 渲染单条样式（紧凑芯片，多列自动换行，同「样式选择」芯片风格）
    _renderStyleRow(cs, index) {
        const icon = cs.icon || '✨';
        // 根据图标/名称生成一个稳定的柔和背景色
        const hue = this._stringHue(cs.name + cs.id);
        const bgLight = `hsl(${hue}, 70%, 96%)`;
        const accentColor = `hsl(${hue}, 65%, 45%)`;
        const folder = (this.customFolders || []).find(f => f.id === cs.folderId);
        const groupText = folder ? folder.name : this.getText('unsorted', '未分类');
        const tip = this.getText('folderLabel', '归属分组') + '：' + groupText
            + ' · ' + this.getText('customBaseStyle', '基础样式') + '：' + (cs.style || '');

        return `
            <div class="cs-style-row" data-cs-id="${cs.id}" data-cs-style="${cs.style}" data-cs-icon="${cs.icon || ''}" data-cs-title="${cs.title || ''}"
                 style="--cs-accent:${accentColor}; --cs-bg-light:${bgLight}; animation-delay:${index * 40}ms;" title="${this._escapeAttr(tip)}">
                <span class="cs-style-row__icon">${this._renderIconHtml(icon) || '✨'}</span>
                <span class="cs-style-row__name">${this._escapeAttr(cs.name)}</span>
                <span class="cs-style-row__actions">
                    <button class="cs-group-row__act" data-cs-move="${cs.id}" title="${this.getText('moveToGroup', '移动到分组')}">
                        <svg style="width:13px;height:13px;"><use xlink:href="#iconFolder"></use></svg>
                    </button>
                    <button class="cs-group-row__act" data-cs-edit="${cs.id}" title="${this.getText('customEdit', '编辑')}">
                        <svg style="width:13px;height:13px;"><use xlink:href="#iconEdit"></use></svg>
                    </button>
                    <button class="cs-group-row__act cs-group-row__act--del" data-cs-del="${cs.id}" title="${this.getText('customDelete', '删除')}">
                        <svg style="width:13px;height:13px;"><use xlink:href="#iconTrashcan"></use></svg>
                    </button>
                </span>
            </div>`;
    }

    // 卡片快捷「移动到分组」菜单（原生 Menu，免打开编辑弹窗）
    _openMoveToGroupMenu(id, anchorEl, onMoved) {
        const cs = (this.customStyles || []).find(c => c.id === id);
        if (!cs || !anchorEl) return;
        const folders = this.customFolders || [];

        const move = async (folderId) => {
            cs.folderId = folderId || null;
            await this.saveData('customStyles', this.customStyles);
            const target = folderId ? (folders.find(f => f.id === folderId)?.name || '') : this.getText('unsorted', '未分类');
            showMessage(this.getText('movedToGroup', '已移动到分组：') + target);
            if (onMoved) onMoved();
        };

        const menu = new Menu('cs-move-group');
        menu.addItem({
            label: this.getText('unsorted', '未分类'),
            icon: 'iconFolder',
            current: !cs.folderId,
            click: () => move('')
        });
        for (const f of folders) {
            menu.addItem({
                label: f.name,
                icon: 'iconFolder',
                current: cs.folderId === f.id,
                click: () => move(f.id)
            });
        }
        menu.addSeparator();
        // 菜单里直接新建分组并移入
        menu.addItem({
            label: '+ ' + this.getText('addFolder', '新建分组'),
            icon: 'iconAdd',
            click: () => {
                this.openGroupDialog(null, async (g) => {
                    if (!this.customFolders) this.customFolders = [];
                    const newId = 'grp_' + Date.now();
                    this.customFolders.push({ id: newId, name: g.name, icon: g.icon || '📁' });
                    await this.saveData('customFolders', this.customFolders);
                    cs.folderId = newId;
                    await this.saveData('customStyles', this.customStyles);
                    showMessage(this.getText('folderCreated', '已新建分组：') + g.name);
                    if (onMoved) onMoved();
                });
            }
        });
        const rect = anchorEl.getBoundingClientRect();
        menu.open({ x: rect.left, y: rect.bottom + 4 });
    }

    // 辅助：将图标值渲染为 HTML（Emoji 字符原样输出，动态图标路径用 <img> 渲染）
    _renderIconHtml(iconValue) {
        const v = (iconValue || '').trim();
        if (!v) return '';
        // 含 / 或 . 的视为路径/URL（动态图标如 api/icon/getDynamicIcon?...）
        if (v.includes('/') || v.includes('.')) {
            // 相对路径补全
            const src = v.startsWith('http') || v.startsWith('//') ? v : '/' + v;
            return `<img src="${this._escapeAttr(src)}" alt="" style="width:100%;height:100%;object-fit:contain;display:block;">`;
        }
        // 内置图标（如 iconSettings、iconFolder、iconSparkles 等）渲染为 SVG <use>
        if (/^icon[A-Z]/.test(v)) {
            return `<svg style="width:1em;height:1em;vertical-align:text-bottom;fill:currentColor;"><use xlink:href="#${this._escapeAttr(v)}"></use></svg>`;
        }
        // 其他（emoji 等）原样返回
        return this._escapeAttr(v);
    }

    // 辅助：根据字符串生成色相值（用于卡片图标背景色）
    _stringHue(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
        return Math.abs(hash % 360);
    }

    // ========== 二级：自定义块父按钮 → 分组（引述/普通/图片/未分类）→ 各预设项 ==========
    createCustomParentButton(blockId) {
        const btn = document.createElement("button");
        btn.className = "b3-menu__item";
        const iconColor = this.getColorForString('custom', 60, 50);
        btn.innerHTML = `<svg class="b3-menu__icon" style="color: ${iconColor};"><use xlink:href="#iconDecoLayers"></use></svg>
                         <span class="b3-menu__label">${this.getText('blockCustom', '自定义')}</span>
                         <svg class="b3-menu__icon b3-menu__icon--small"><use xlink:href="#iconRight"></use></svg>`;

        const subMenu = document.createElement("div");
        subMenu.className = "b3-menu__submenu";
        const itemsContainer = document.createElement("div");
        itemsContainer.className = "b3-menu__items";

        const groups = this._getGroupedByFolder();
        const hiddenSet = new Set(this.hiddenStyles || []);
        let anyGroup = false;

        for (const g of groups) {
            // 过滤掉被「样式显示控制」隐藏的自定义样式
            g.items = (g.items || []).filter(cs => !hiddenSet.has(cs.id));
            if (!g.items.length) continue;
            anyGroup = true;

            const isNone = g.id === '__none__';
            const iconHtml = this._groupIconSvg(isNone ? '🗂️' : (g.icon || '📁'), { size: 14, cls: 'b3-menu__icon' });
            const groupBtn = document.createElement("button");
            groupBtn.className = "b3-menu__item";
            groupBtn.innerHTML = `${iconHtml}<span class="b3-menu__label">${this._escapeAttr(g.name)}</span>
                                <svg class="b3-menu__icon b3-menu__icon--small"><use xlink:href="#iconRight"></use></svg>`;

            const groupSub = document.createElement("div");
            groupSub.className = "b3-menu__submenu";
            const groupItems = document.createElement("div");
            groupItems.className = "b3-menu__items";
            g.items.forEach(cs => groupItems.appendChild(this.createCustomStyleItem(blockId, cs)));
            groupSub.appendChild(groupItems);
            groupBtn.appendChild(groupSub);
            itemsContainer.appendChild(groupBtn);
        }

        if (!anyGroup) {
            const empty = document.createElement("button");
            empty.className = "b3-menu__item";
            empty.setAttribute('disabled', 'true');
            empty.innerHTML = `<span class="b3-menu__label" style="opacity:.5;">${this.getText('customEmpty', '暂无自定义样式')}</span>`;
            itemsContainer.appendChild(empty);
        }

        // 管理入口
        const manage = document.createElement("button");
        manage.className = "b3-menu__item";
        manage.innerHTML = `<svg class="b3-menu__icon"><use xlink:href="#iconSettings"></use></svg>
                            <span class="b3-menu__label">${this.getText('customManage', '管理自定义样式')}</span>`;
        manage.onclick = (e) => { e.stopPropagation(); this.openSetting(); };
        itemsContainer.appendChild(manage);

        subMenu.appendChild(itemsContainer);
        btn.appendChild(subMenu);
        return btn;
    }

    // ========== 三级：自定义预设项（一键套用） ==========
    createCustomStyleItem(blockId, cs) {
        const item = document.createElement("button");
        item.className = "b3-menu__item";
        item.innerHTML = `<span class="b3-menu__icon">${cs.icon || '✨'}</span>
                          <span class="b3-menu__label">${cs.name}</span>`;

        // 悬停预览
        item.addEventListener('mouseenter', () => this._showMenuHoverPreview(item, cs.style, cs.icon || '', cs.title || ''));
        item.addEventListener('mouseleave', () => this._hideMenuHoverPreview());

        item.onclick = async (e) => {
            e.stopPropagation();
            this._hideMenuHoverPreview();
            const attrs = {
                "custom-deco-style": cs.style,
                "custom-deco-card-icon": cs.icon || '',
                "custom-deco-card-title": cs.title || ''
            };
            const targetId = this._resolveListStyleTargetId(blockId, cs.style);
            await this.setAttrs(targetId, attrs);
            showMessage(this.getText('customApplied', '已套用自定义样式：') + cs.name);
        };

        return item;
    }

    createRemoveStyleItem(blockId) {
        const item = document.createElement("button");
        item.className = "b3-menu__item";
        item.innerHTML = `<svg class="b3-menu__icon" style="color: var(--b3-color-red, #e74c3c);"><use xlink:href="#iconTrashcan"></use></svg>
                          <span class="b3-menu__label">${this.getText('removeStyle', '移除样式')}</span>`;
        item.onclick = async (e) => {
            e.stopPropagation();
            await this.removeCardStyles(blockId);
        };
        return item;
    }

    // ============================================================================
    //  批量设置样式：多选多个块 → 为每个块分别指定样式 → 一次性应用
    //  入口只在「选中 ≥2 个块」时出现在块右键菜单最顶部。
    // ============================================================================

    // 取当前被选中的块元素。
    // 主路径：多选时思源会给每个入选块挂 .protyle-wysiwyg--select；
    // 兜底：个别版本/场景不挂类名时，从文本选区反推跨过的块。
    // 返回按文档顺序排列、并剔除「被更外层选中块包含」的顶层块。
    _getSelectedBlockEls() {
        let els = Array.from(document.querySelectorAll('.protyle-wysiwyg--select[data-node-id]'));

        if (els.length < 2) {
            try {
                const sel = window.getSelection();
                if (sel && sel.rangeCount && !sel.isCollapsed) {
                    const range = sel.getRangeAt(0);
                    const node = range.commonAncestorContainer;
                    const nodeEl = node.nodeType === 1 ? node : node.parentElement;
                    const scope = nodeEl && nodeEl.closest ? nodeEl.closest('.protyle-wysiwyg') : null;
                    if (scope) {
                        const fromRange = [];
                        scope.querySelectorAll('[data-node-id]').forEach(n => {
                            if (range.intersectsNode(n)) fromRange.push(n);
                        });
                        if (fromRange.length > els.length) els = fromRange;
                    }
                }
            } catch (e) { /* 选区不可用则忽略，走下面的单块回退 */ }
        }

        if (!els.length) {
            const one = document.querySelector('.protyle-wysiwyg--hl[data-node-id]');
            return one ? [one] : [];
        }

        // 只保留最外层被选中的块，避免父块+子块重复出现
        const set = new Set(els);
        return els.filter(el => {
            let p = el.parentElement;
            while (p && !(p.classList && p.classList.contains('protyle-wysiwyg'))) {
                if (set.has(p)) return false;
                p = p.parentElement;
            }
            return true;
        });
    }

    // 块内容预览（一行）
    _blockPreviewText(el) {
        let t = '';
        try { t = el.innerText || el.textContent || ''; } catch (e) { t = ''; }
        t = t.replace(/\s+/g, ' ').trim();
        return t.length > 46 ? t.slice(0, 46) + '…' : t;
    }

    // 块类型标签（只用于面板上提示用户，不限制可选样式）
    _blockKindLabel(el) {
        const dt = el.getAttribute('data-type') || '';
        if (dt === 'NodeBlockquote') return this.getText('blockQuote', '引述块');
        if (dt === 'NodeCallout') return this.getText('blockCallout', 'Callout块');
        if (dt === 'NodeImage' || el.querySelector('.img, [data-type="NodeImage"]')) return this.getText('blockImage', '图片相关');
        if (dt === 'NodeHeading') return '标题';
        if (dt === 'NodeCodeBlock') return '代码块';
        if (dt === 'NodeTable') return this.getText('blockTable', '表格块');
        if (dt === 'NodeTabs') return this.getText('blockTab', '页签块');
        if (dt === 'NodeThematicBreak') return '分割线';
        if (dt === 'NodeList' || dt === 'NodeListItem') return this.getText('blockList', '列表块');
        return this.getText('blockNormal', '普通块');
    }

    // 把当前选中的块「拍平」成纯数据，供面板使用。
    // 关键：必须在菜单收起之前调用——菜单关闭时思源会清掉块的选中态。
    _describeSelectedBlocks() {
        return this._getSelectedBlockEls().map(el => ({
            id: el.getAttribute('data-node-id'),
            text: this._blockPreviewText(el) || this.getText('bulkEmptyBlock', '(空块)'),
            kind: this._blockKindLabel(el),
            title: el.getAttribute('custom-deco-card-title') || ''
        })).filter(r => r.id);
    }

    // 构建样式树：一级「引述块 / 普通块 / 自定义样式」→ 二级分类 → 三级具体样式。
    // 层级直接复用 getMenuStructure()，与右键菜单完全同源；
    // 被「样式显隐」隐藏的样式不出现在树里。
    _buildBulkStyleTree() {
        const hiddenSet = new Set(this.hiddenStyles || []);
        const cards = this.getAllCardItems();
        const tree = [];

        this.getMenuStructure().forEach(parent => {
            const l1 = {
                id: 'g:' + parent.id,
                name: this.getText(parent.labelKey, parent.id),
                icon: parent.icon,
                children: []
            };

            (parent.children || []).forEach(cat => {
                const seen = new Set();
                const items = [];
                (cat.subGroups || []).forEach(group => {
                    cards.forEach(item => {
                        if (hiddenSet.has(item.key)) return;
                        if (!group.filter(item.label, item.key)) return;
                        if (seen.has(item.label)) return;
                        seen.add(item.label);
                        items.push({
                            id: 'b:' + item.label,
                            kind: 'builtin',
                            key: item.key,
                            name: item.label,
                            styleLabel: item.label
                        });
                    });
                });
                if (!items.length) return;
                l1.children.push({
                    id: 'g:' + parent.id + '/' + cat.id,
                    name: this.getText(cat.labelKey, cat.id),
                    icon: cat.icon,
                    items
                });
            });

            if (l1.children.length) tree.push(l1);
        });

        // 自定义样式：按用户分组（文件夹）归类
        if ((this.customStyles || []).length) {
            const l1 = {
                id: 'g:__custom__',
                // 注意：别用 customManage（那个键的值是插件名「轻饰笔记」），这里要的是分组名
                name: this.getText('customStyleGroup', '自定义样式'),
                icon: '#iconDecoSparkle',
                children: []
            };
            this._getGroupedByFolder().forEach(group => {
                if (!group.items || !group.items.length) return;
                l1.children.push({
                    id: 'g:__custom__/' + group.id,
                    name: group.name,
                    icon: group.icon,
                    items: group.items.map(cs => ({
                        id: 'c:' + (cs.id || cs.name || cs.style),
                        kind: 'custom',
                        key: cs.style,
                        name: cs.name,
                        styleLabel: cs.style,
                        icon: cs.icon || '',
                        title: cs.title || ''
                    }))
                });
            });
            if (l1.children.length) tree.push(l1);
        }

        return tree;
    }

    // 把样式树拍平成一维列表（搜索、按 id 反查用）
    _collectBulkStyles() {
        const out = [];
        this._buildBulkStyleTree().forEach(l1 => {
            l1.children.forEach(l2 => {
                l2.items.forEach(it => out.push(it));
            });
        });
        return out;
    }

    // 层级图标渲染：'#iconQuote' / 'iconQuote' / emoji / 图片路径都吃得下
    _bulkIconHtml(icon) {
        const v = String(icon == null ? '' : icon).replace(/^#/, '');
        return v ? this._renderIconHtml(v) : '';
    }

    // 这些样式靠 ::before 自己渲染装饰，不写图标和标题（与 createCardItem 的判断保持一致）。
    // 抽成单独方法是为了让「批量设置」和「AI 样式清单」共用同一套规则，避免两处走偏。
    // callout 开头的是原生 Callout 皮肤：Callout 自带图标与标题，同样不写
    _styleSkipsIconTitle(key) {
        const k = key || '';
        return k.endsWith('QuoteCard') || k.includes('WhisperCard') || k.endsWith('ImageCard')
            || k.startsWith('topLine') || k.startsWith('polka') || k.startsWith('titleBar')
            || k.endsWith('MarkCard') || k.startsWith('callout') || k.endsWith('TableCard')
            || k.endsWith('DividerCard') || k.endsWith('ListCard');
    }

    // 列表样式（看板 / 时间轴 / 思维导图 / 表格）作用在整张 NodeList 上：如果右键/批量选中的是列表项或其内部段落，
    // 自动上溯到所属列表块，保证整张列表一起变样式，而不是只改其中一项。
    _isListStyleRef(ref) {
        return typeof ref === 'string' && (ref.endsWith('ListCard') || ref === '看板' || ref.startsWith('看板·') || ref === '时间轴' || ref === '思维导图' || ref === '表格');
    }

    _resolveListStyleTargetId(blockId, styleRef) {
        if (!this._isListStyleRef(styleRef)) return blockId;
        const el = document.querySelector(`[data-node-id="${blockId}"]`);
        if (!el) return blockId;
        if (el.matches('.list[data-type="NodeList"]')) return blockId;
        const li = el.closest('.li[data-type="NodeListItem"]');
        const list = li && li.closest('.list[data-type="NodeList"]');
        if (list && list.getAttribute('data-node-id')) return list.getAttribute('data-node-id');
        return blockId;
    }

    // 由样式项推导要写入的块属性。
    // 注意：这里的判断条件与 createCardItem 保持一致（那边逻辑未动，避免影响单块路径）。
    _bulkStyleAttrs(entry, existingTitle) {
        const attrs = { "custom-deco-style": entry.styleLabel };

        if (entry.kind === 'custom') {
            attrs["custom-deco-card-icon"] = entry.icon || '';
            attrs["custom-deco-card-title"] = entry.title || '';
            return attrs;
        }

        const key = entry.key || '';
        const skipIconTitle = this._styleSkipsIconTitle(key);

        if (!skipIconTitle) {
            const defaults = this.styleDefaults ? this.styleDefaults[entry.styleLabel] : null;
            if (defaults) {
                attrs["custom-deco-card-icon"] = defaults.icon || '';
                if (!existingTitle) attrs["custom-deco-card-title"] = defaults.title || '';
            }
        }

        if (key === 'diaryChatWhisperCard') {
            const now = new Date();
            const p2 = (n) => String(n).padStart(2, '0');
            attrs["custom-deco-card-date"] =
                `${now.getFullYear()}-${p2(now.getMonth() + 1)}-${p2(now.getDate())} ${p2(now.getHours())}:${p2(now.getMinutes())}`;
        }

        return attrs;
    }

    // ============================================================================
    //  AI / MCP 对接层
    //  设计前提：本插件是"声明式"的 —— 样式就是块属性，谁写都生效。
    //  所以对外只做两件事：
    //    A. 把「有哪些样式、各自适合什么块」导出成机器可读的 JSON，供外部 MCP / AI 读取；
    //    B. 把插件能力挂到 window.siyuan.deco，供思源内部的其他插件（含 AI 插件）直接调用。
    //  AI 想给块套样式，最省的路径其实是直接调内核 /api/attr/setBlockAttrs，不经过这里。
    // ============================================================================

    // 生成 AI 用的样式清单（纯数据，不含任何 DOM）
    _buildAiCatalog() {
        const tree = this._buildBulkStyleTree();
        const styles = [];

        tree.forEach(l1 => {
            // quote = 引述样式（只适合引述块）／callout = Callout 皮肤（只对原生 Callout 块生效）
            // ／table = 表格皮肤／divider = 分割线皮肤／tab = 页签块皮肤／list = 列表皮肤（看板 / 时间轴 / 思维导图 / 表格）
            // ／block = 普通块样式／any = 用户自定义，不限定
            const blockType = l1.id === 'g:quoteBlock' ? 'quote'
                : (l1.id === 'g:calloutBlock' ? 'callout'
                : (l1.id === 'g:tableBlock' ? 'table'
                : (l1.id === 'g:dividerBlock' ? 'divider'
                : (l1.id === 'g:tabBlock' ? 'tab'
                : (l1.id === 'g:listBlock' ? 'list'
                : (l1.id === 'g:__custom__' ? 'any' : 'block'))))));
            l1.children.forEach(l2 => {
                l2.items.forEach(it => {
                    const defaults = this.styleDefaults ? this.styleDefaults[it.styleLabel] : null;
                    const skip = it.kind === 'custom' ? false : this._styleSkipsIconTitle(it.key || '');
                    const icon = it.kind === 'custom' ? (it.icon || '') : ((defaults && defaults.icon) || '');
                    const defTitle = it.kind === 'custom' ? (it.title || '') : ((defaults && defaults.title) || '');

                    styles.push({
                        name: it.name,
                        group: [l1.name, l2.name],
                        kind: it.kind,
                        // 只是推荐，插件本身不校验块类型；写错了不会报错，只是视觉上不协调
                        blockType: blockType,
                        icon: icon,
                        defaultTitle: defTitle,
                        writesIcon: !skip && !!icon,
                        writesTitle: !skip
                    });
                });
            });
        });

        return {
            plugin: 'siyuan-deco',
            displayName: this.getText('cardview', '轻饰笔记'),
            schema: 1,
            generatedAt: new Date().toISOString(),
            // 写入块属性时用的键名
            attrs: {
                style: 'custom-deco-style',
                icon: 'custom-deco-card-icon',
                title: 'custom-deco-card-title',
                date: 'custom-deco-card-date'
            },
            // 直接说给 AI 听的使用要点
            notes: [
                '套用样式最少只需写 custom-deco-style，值取 styles[].name（样式中文名）。',
                'writesIcon / writesTitle 为 true 时，通常要一并写入 attrs.icon 与 attrs.title，值可用该样式自己的 icon / defaultTitle；用户自己改过的标题不要覆盖。',
                'Callout / 表格 / 分割线 / 页签 / 列表（看板、时间轴、思维导图、表格）这几类皮肤只写 custom-deco-style，不要写图标和标题。',
                '列表样式（看板 / 时间轴 / 思维导图 / 表格）要写在列表块（NodeList，SQL b.type = "l"）的属性上，不要写到列表项（b.type = "i"）上。',
                '普通卡片样式的主力是段落；不要给代码块、表格、超级块套普通卡片，列表/标题也需谨慎。',
                '写入用思源内核 API：POST /api/attr/setBlockAttrs，body 为 { id, attrs }。清空样式就把 custom-deco-* 属性全部写成空字符串。',
                '批量写入逐个块调用即可；块 ID 可以用 /api/query/sql 查（表 blocks，字段 id / type / subtype）。'
            ],
            // blockType 的取值含义（SQL 里 blocks.type 用的是短类型码，不是 NodeXxx 全名）
            blockTypeHint: {
                quote: '引述样式，只适合引述块（SQL: b.type = "b"）',
                callout: 'Callout 皮肤，只对原生 Callout 块生效（SQL: b.type = "callout"，subtype 为 NOTE/TIP/IMPORTANT/WARNING/CAUTION）。皮肤不写图标和标题 —— Callout 自带',
                table: '表格皮肤，只对表格块生效（SQL: b.type = "t"）。皮肤不写图标和标题 —— 表格没有这两个概念',
                divider: '分割线皮肤，只对分割线块生效（输入 --- 生成，SQL: b.type = "tb"）。皮肤不写图标和标题',
                tab: '页签块皮肤，只对原生页签块生效（NodeTabs，思源 3.8+）。皮肤不写图标和标题',
                list: '列表皮肤（看板 / 时间轴 / 思维导图 / 表格），只对列表块 NodeList 生效（SQL: b.type = "l"）。看板：顶层列表项成为一列（第一段为列头，自动轮换浅色），该项下嵌套的子列表项成为列内卡片，卡片内继续嵌套的子项同样是同款卡片，逐级缩进 12px；时间轴：顶层列表项成为时间轴节点（彩色圆环 + 加粗标题，按顺序轮换六色），其下嵌套的子列表项是同色系的浅色小卡片，可继续嵌套；思维导图：顶层列表项成为左起的主干主题（彩色胶囊），其下嵌套的子列表向右生长为同色分支树，连接线对齐每个节点首行，可继续嵌套；表格：把多级列表画成保留层级的树形表格，有子项的列表项占左列并纵向跨满右侧所有子行（父格文字垂直居中），子列表在右边逐行展开，没有子项的末级项横向铺满剩余宽度，原生序号 / 符号照常显示；都不写图标和标题',
                block: '普通块样式，主力是段落；标题、列表项需谨慎；代码块、表格、超级块不要套',
                any: '用户自定义样式，不限定块类型'
            },
            styles
        };
    }

    // 把清单写到 data/storage/petal/siyuan-deco/ai-styles.json
    // （saveData 的文件名就是 key 本身，所以 key 里带上扩展名）
    // 说明：曾经想再镜像一份到 data/public 走 HTTP 直取，**实测行不通** ——
    // 思源没有 /public/ 这条路由（404），/assets/ 和 /plugins/ 都要鉴权。
    // 所以清单只留这一份正本，读取方式见 README「让 AI 帮你排版」一节。
    // AI 清单的内容签名。generatedAt 每次构建都不同，比对前必须剔除，
    // 否则签名永远不相等，这条守卫等于没写。
    _aiCatalogSignature(catalog) {
        if (!catalog || typeof catalog !== 'object') return '';
        const copy = Object.assign({}, catalog);
        delete copy.generatedAt;
        return JSON.stringify(copy);
    }

    async exportAiCatalog(force) {
        try {
            const catalog = this._buildAiCatalog();

            // onload 与每次保存样式后都会调到。只有内容真的变了才落盘 ——
            // 往 petal 写一次就向其它前端实例广播一次，
            // 无谓写盘正是「重载 ⇄ 写盘」乒乓的燃料，伺服图标因此一直闪。
            if (!force) {
                let cur = null;
                try {
                    cur = await this.loadData('ai-styles.json');
                } catch (e) {
                    cur = null;
                }
                if (cur && this._aiCatalogSignature(cur) === this._aiCatalogSignature(catalog)) {
                    return true;
                }
            }

            await this.saveData('ai-styles.json', catalog);
            return true;
        } catch (e) {
            console.warn('[CardStyleWorkshop] 导出 AI 样式清单失败', e);
            return false;
        }
    }

    // 按样式中文名反查样式项（拿内部结构，含 key，供属性推导用）
    _findBulkStyleEntryByName(name) {
        const n = String(name == null ? '' : name).trim();
        if (!n) return null;
        return this._collectBulkStyles().find(it => it.name === n) || null;
    }

    // 读某个块当前套的样式
    async _apiGetStyle(blockId) {
        const r = await this.callSiyuanAPI('/api/attr/getBlockAttrs', { id: blockId });
        if (!r || r.code !== 0 || !r.data) return null;
        const d = r.data;
        return {
            id: blockId,
            style: d['custom-deco-style'] || null,
            icon: d['custom-deco-card-icon'] || '',
            title: d['custom-deco-card-title'] || '',
            date: d['custom-deco-card-date'] || ''
        };
    }

    // 给一个块套样式（opts 可覆盖 icon / title）
    async _apiSetStyle(blockId, name, opts) {
        const o = opts || {};
        const entry = this._findBulkStyleEntryByName(name);
        if (!entry) throw new Error('未知样式：' + name);
        const targetId = this._resolveListStyleTargetId(blockId, entry.key);

        // 查一下块现有标题，避免把用户自己改过的标题覆盖掉（与右键菜单同一套规则）
        const cur = await this._apiGetStyle(targetId);
        const attrs = this._bulkStyleAttrs(entry, cur ? (cur.title || '') : '');

        if (o.icon !== undefined) attrs['custom-deco-card-icon'] = o.icon == null ? '' : String(o.icon);
        if (o.title !== undefined) attrs['custom-deco-card-title'] = o.title == null ? '' : String(o.title);

        await this.setAttrs(targetId, attrs);
        return { id: targetId, style: entry.name, attrs };
    }

    // 批量套样式：[{ id, style, icon?, title? }]
    async _apiBatchSetStyles(list) {
        const out = { total: 0, ok: 0, failed: [] };
        if (!Array.isArray(list)) return out;
        out.total = list.length;

        for (const it of list) {
            const id = it && (it.id || it.blockId);
            const style = it && (it.style || it.name);
            if (!id || !style) {
                out.failed.push({ id: id || '', style: style || '', reason: '缺少 id 或 style' });
                continue;
            }
            try {
                await this._apiSetStyle(id, style, it);
                out.ok += 1;
            } catch (e) {
                out.failed.push({ id, style, reason: String((e && e.message) || e) });
            }
        }
        return out;
    }

    // 挂 window.siyuan.deco，并广播一个事件方便其它插件发现
    _installAiApi() {
        const self = this;
        const api = {
            plugin: 'siyuan-deco',
            schema: 1,
            listStyles: () => self._buildAiCatalog().styles,
            describeStyle: (name) => self._findBulkStyleEntryByName(name),
            getStyle: (blockId) => self._apiGetStyle(blockId),
            setStyle: (blockId, name, opts) => self._apiSetStyle(blockId, name, opts),
            removeStyle: (blockId) => self.removeCardStyles(blockId),
            batchSetStyles: (list) => self._apiBatchSetStyles(list),
            exportCatalog: () => self.exportAiCatalog(),
            getCatalog: () => self._buildAiCatalog()
        };

        try {
            if (!window.siyuan) window.siyuan = {};
            window.siyuan.deco = api;
            this._decoApi = api;
            window.dispatchEvent(new CustomEvent('siyuan-deco-ready', { detail: api }));
        } catch (e) {
            console.warn('[CardStyleWorkshop] 挂载 AI API 失败', e);
        }
    }

    // 自定义样式 / 分组一变，就顺手刷新磁盘上的 AI 清单（避免 AI 读到过期数据）
    _wrapSaveDataForAiCatalog() {
        if (this._origSaveData) return;
        this._origSaveData = this.saveData.bind(this);
        this.saveData = async (key, data) => {
            const r = await this._origSaveData(key, data);
            if (key === 'customStyles' || key === 'customFolders') {
                this.exportAiCatalog().catch(() => { /* 不打扰用户 */ });
            }
            return r;
        };
    }

    // ============================================================================
    //  AI Skill：把操作说明"安装"进思源的 skill 库
    //  思源 3.7+ 自带 MCP 服务器 + skill 机制：
    //    · skill 存在 data/storage/ai/agent/skills/<名字>/SKILL.md
    //    · 内置 MCP 的 skill 工具能 list / load 它
    //  但实测：插件目录里的 skills/ 思源**不会**自动读取（这点和 task-horizon 一样），
    //  所以插件启动时主动把自带的 SKILL.md 写过去一次。
    //  之后 AI 就能 `skill load siyuan-deco-styling` 拿到操作说明，
    //  再用内置的 sql / attr / file 工具干活 —— 插件不需要注册任何工具。
    // ============================================================================

    _pluginFilePath(rel) {
        const name = this.name || 'siyuan-deco';
        return 'data/plugins/' + name + '/' + rel;
    }

    // 读工作区内文件（getFile 返回的是原始文本，不是 JSON，所以不能走 callSiyuanAPI）
    async _getWorkspaceFileText(relPath) {
        try {
            const token = (window.siyuan && window.siyuan.config && window.siyuan.config.api && window.siyuan.config.api.token) || '';
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = 'Token ' + token;
            const res = await fetch('/api/file/getFile', {
                method: 'POST', headers, body: JSON.stringify({ path: relPath }),
            });
            if (!res.ok) return null;
            return await res.text();
        } catch (e) {
            return null;
        }
    }

    // 写工作区内文件。注意：putFile 只吃 multipart，不能用 callSiyuanAPI（那个会 JSON 化 body）
    async _putWorkspaceFile(relPath, text, mime) {
        try {
            const form = new FormData();
            form.append('path', relPath);
            form.append('isDir', 'false');
            form.append('modTime', String(Date.now()));
            form.append('file', new Blob([text], { type: mime || 'text/plain' }), relPath.split('/').pop());

            const token = (window.siyuan && window.siyuan.config && window.siyuan.config.api && window.siyuan.config.api.token) || '';
            const headers = {};
            if (token) headers['Authorization'] = 'Token ' + token;

            const res = await fetch('/api/file/putFile', { method: 'POST', headers, body: form });
            const r = await res.json().catch(() => null);
            return !!(r && r.code === 0);
        } catch (e) {
            return false;
        }
    }

    async _installAiSkill() {
        const SKILL_DIR = 'siyuan-deco-styling';
        const SRC = this._pluginFilePath('skills/' + SKILL_DIR + '/SKILL.md');
        const DST = 'data/storage/ai/agent/skills/' + SKILL_DIR + '/SKILL.md';
        try {
            const text = await this._getWorkspaceFileText(SRC);
            if (!text) {
                console.warn('[CardStyleWorkshop] 读不到自带 SKILL.md，跳过 AI Skill 安装：', SRC);
                return false;
            }

            // 目标文件内容已经一致就跳过写入：
            // onload 每次都重写同一份文件纯属多余 IO，而「加载即写盘」正是
            // 伺服下插件图标闪烁的燃料之一。
            const cur = await this._getWorkspaceFileText(DST);
            if (cur && cur === text) return true;

            const ok = await this._putWorkspaceFile(DST, text, 'text/markdown');
            if (!ok) console.warn('[CardStyleWorkshop] AI Skill 安装失败（不影响插件其它功能）');
            return ok;
        } catch (e) {
            console.warn('[CardStyleWorkshop] 安装 AI Skill 出错', e);
            return false;
        }
    }

    // 右键菜单里的「批量设置样式」入口
    createBulkMenuButton(count) {
        const btn = document.createElement("button");
        btn.id = "North-BulkStyle-Top";
        btn.className = "b3-menu__item";
        btn.innerHTML = `<svg class="b3-menu__icon north-menu-icon"><use xlink:href="#iconDecoSparkle"></use></svg>
                         <span class="b3-menu__label">${this.getText('bulkSet', '批量设置样式')}</span>
                         <span class="cs-bulk-menu-count">${count}</span>`;

        btn.onclick = (e) => {
            e.stopPropagation();
            // 先抓选中块，再收菜单——菜单关闭会清掉块的选中态
            const rows = this._describeSelectedBlocks();
            try { window.siyuan?.menus?.menu?.remove(); } catch (err) { /* 菜单已关则忽略 */ }
            setTimeout(() => this.openBulkStyleDialog(rows), 0);
        };

        return btn;
    }

    // ========== 批量设置面板 ==========
    openBulkStyleDialog(rows) {
        const self = this;
        const list = Array.isArray(rows) && rows.length ? rows : this._describeSelectedBlocks();
        if (!list.length) {
            showMessage(this.getText('bulkNoBlock', '请先在编辑器中选中要设置的块'));
            return;
        }

        const state = list.map((r, i) => ({
            id: r.id,
            index: i + 1,
            text: r.text || this.getText('bulkEmptyBlock', '(空块)'),
            kind: r.kind || '',
            title: r.title || '',
            entry: null
        }));

        const tip = this.getText('bulkTip', '已选中 {n} 个块，可为每个块分别指定样式').replace('{n}', String(state.length));

        // 高度跟着行数走：只有两三个块时不至于撑出一大块空白（一行按两行文本估 78px）
        const wantH = 186 + state.length * 78;
        const dlgH = Math.max(300, Math.min(720, window.innerHeight - 24, wantH));

        const dlg = new Dialog({
            title: this.getText('bulkSet', '批量设置样式'),
            width: Math.min(560, window.innerWidth - 24) + "px",
            height: dlgH + "px",
            destroyCallback: () => this._closeBulkPicker(),
            content: `<div class="cs-bulk">
                <div class="cs-bulk__bar">
                    <div class="cs-bulk__bar-desc">${tip}</div>
                    <div class="cs-bulk__quick">
                        <button class="cs-bulk__quick-clear" id="cs-bulk-quick-clear" title="${this.getText('bulkClearAll', '清除全部样式')}">${this.getText('bulkClearAll', '清除全部样式')}</button>
                        <button class="cs-bulk__quick-pick" id="cs-bulk-quick-pick">
                            <span class="cs-bulk__quick-label">${this.getText('bulkQuickPick', '统一选择样式')}</span>
                            <svg class="cs-bulk__caret"><use xlink:href="#iconRight"></use></svg>
                        </button>
                        <button class="cs-action-btn cs-action-btn--primary cs-bulk__quick-apply" id="cs-bulk-quick-apply" disabled>${this.getText('bulkApplyAll', '应用到全部')}</button>
                    </div>
                </div>
                <div class="cs-bulk__body">
                    <div class="cs-bulk__card" id="cs-bulk-list"></div>
                </div>
                <div class="cs-bulk__footer">
                    <span class="cs-bulk__foot-hint" id="cs-bulk-hint"></span>
                    <button class="cs-bulk__btn cs-bulk__btn--cancel" id="cs-bulk-cancel">${this.getText('cancel', '取消')}</button>
                    <button class="cs-bulk__btn cs-bulk__btn--ok" id="cs-bulk-ok" disabled>${this.getText('bulkApply', '应用')}</button>
                </div>
            </div>`
        });

        const root = dlg.element;
        const listEl = root.querySelector('#cs-bulk-list');
        const okBtn = root.querySelector('#cs-bulk-ok');
        const hintEl = root.querySelector('#cs-bulk-hint');
        const quickApplyBtn = root.querySelector('#cs-bulk-quick-apply');
        const quickPickBtn = root.querySelector('#cs-bulk-quick-pick');
        const quickClearBtn = root.querySelector('#cs-bulk-quick-clear');
        let quickEntry = null;

        const clearEntry = () => ({
            id: '__clear__',
            kind: 'clear',
            name: this.getText('bulkClearStyle', '清除样式')
        });

        const refreshFooter = () => {
            const n = state.filter(r => r.entry).length;
            okBtn.disabled = n === 0;
            okBtn.textContent = n
                ? this.getText('bulkApply', '应用') + '（' + n + '）'
                : this.getText('bulkApply', '应用');
            hintEl.textContent = n
                ? (state.filter(r => r.entry && r.entry.kind === 'clear').length === n
                    ? this.getText('bulkProgressClear', '已标记清除 {n} 个块的样式').replace('{n}', String(n))
                    : this.getText('bulkProgress', '已为 {n}/{total} 个块选择样式')
                        .replace('{n}', String(n)).replace('{total}', String(state.length)))
                : this.getText('bulkProgressEmpty', '点右侧按钮，为每个块选择样式');
            // 全部行都标记为「清除样式」时高亮按钮，让当前意图一眼可见
            quickClearBtn.classList.toggle('is-active',
                n > 0 && state.every(r => r.entry && r.entry.kind === 'clear'));
        };

        const renderList = () => {
            listEl.innerHTML = state.map((r, i) => `
                <div class="cs-bulk__row${r.entry ? ' is-set' : ''}">
                    <span class="cs-bulk__idx">${r.index}</span>
                    <div class="cs-bulk__meta">
                        <div class="cs-bulk__text">${this._escapeAttr(r.text)}</div>
                        <span class="cs-bulk__kind">${this._escapeAttr(r.kind)}</span>
                    </div>
                    <button class="cs-bulk__pick${r.entry ? ' is-set' : ''}${r.entry && r.entry.kind === 'clear' ? ' is-clear' : ''}" data-idx="${i}">
                        <span class="cs-bulk__pick-name">${r.entry ? this._escapeAttr(r.entry.name) : this.getText('bulkUnset', '未修改')}</span>
                        <svg class="cs-bulk__caret"><use xlink:href="#iconRight"></use></svg>
                    </button>
                </div>`).join('');

            listEl.querySelectorAll('.cs-bulk__pick').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const i = Number(btn.getAttribute('data-idx'));
                    self._openBulkPicker(btn, state[i].entry ? state[i].entry.id : '', (entry) => {
                        state[i].entry = entry;
                        renderList();
                        refreshFooter();
                    });
                });
            });
        };

        renderList();
        refreshFooter();

        // 「清除全部样式」→ 所有行标记为清除，再点「应用」统一移除
        quickClearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const entry = clearEntry();
            state.forEach(r => { r.entry = entry; });
            quickEntry = null;
            quickPickBtn.querySelector('.cs-bulk__quick-label').textContent =
                self.getText('bulkQuickPick', '统一选择样式');
            quickApplyBtn.disabled = true;
            renderList();
            refreshFooter();
        });

        // 「统一选择样式」→ 再把同一个样式刷到所有行
        quickPickBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            self._openBulkPicker(quickPickBtn, quickEntry ? quickEntry.id : '', (entry) => {
                quickEntry = entry;
                quickPickBtn.querySelector('.cs-bulk__quick-label').textContent =
                    entry ? entry.name : self.getText('bulkQuickPick', '统一选择样式');
                quickApplyBtn.disabled = !entry;
            });
        });

        quickApplyBtn.addEventListener('click', () => {
            if (!quickEntry) return;
            state.forEach(r => { r.entry = quickEntry; });
            renderList();
            refreshFooter();
        });

        root.querySelector('#cs-bulk-cancel').addEventListener('click', () => dlg.destroy());

        okBtn.addEventListener('click', async () => {
            const todo = state.filter(r => r.entry);
            if (!todo.length) {
                showMessage(this.getText('bulkNone', '还没有为任何块选择样式'));
                return;
            }
            dlg.destroy();
            const sets = todo.filter(r => r.entry.kind !== 'clear');
            const clears = todo.filter(r => r.entry.kind === 'clear');
            for (const r of sets) {
                const targetId = self._resolveListStyleTargetId(r.id, r.entry.key);
                await self.setAttrs(targetId, self._bulkStyleAttrs(r.entry, r.title));
            }
            for (const r of clears) {
                await self.removeCardStyles(r.id, true);
            }
            if (sets.length && clears.length) {
                showMessage(this.getText('bulkAppliedMixed', '已设置 {set} 个块，清除 {clear} 个块')
                    .replace('{set}', String(sets.length)).replace('{clear}', String(clears.length)));
            } else if (clears.length) {
                showMessage(this.getText('bulkCleared', '已清除样式：') + clears.length + ' 个块');
            } else {
                showMessage(this.getText('bulkApplied', '已批量设置样式：') + sets.length + ' 个块');
            }
        });
    }

    // ========== 样式选择浮层（搜索 + 分组列表）==========
    _bulkPickerState = null;

    _closeBulkPicker() {
        const st = this._bulkPickerState;
        if (!st) return;
        try { st.el.remove(); } catch (e) { /* 已移除 */ }
        document.removeEventListener('mousedown', st.onDoc, true);
        window.removeEventListener('resize', st.onMove, true);
        window.removeEventListener('scroll', st.onMove, true);
        this._bulkPickerState = null;
    }

    _positionBulkPicker(el, anchorEl) {
        if (!anchorEl || !document.body.contains(anchorEl)) return;
        const r = anchorEl.getBoundingClientRect();
        const w = el.offsetWidth, h = el.offsetHeight;
        let left = r.right - w;
        if (left < 8) left = 8;
        if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
        let top = r.bottom + 6;
        if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 6);
        el.style.left = left + 'px';
        el.style.top = top + 'px';
    }

    _openBulkPicker(anchorEl, currentId, onPick) {
        const self = this;

        // 同一个按钮再点一次 = 收起浮层（开/收同一个入口，避免"关不掉"）
        if (this._bulkPickerState && this._bulkPickerState.anchorEl === anchorEl) {
            this._closeBulkPicker();
            return;
        }
        this._closeBulkPicker();

        const tree = this._buildBulkStyleTree();
        const flat = this._collectBulkStyles();

        const el = document.createElement('div');
        el.className = 'cs-bulk-picker';
        el.innerHTML = `<div class="cs-bulk-picker__search">
                            <input type="text" placeholder="${this._escapeAttr(this.getText('bulkSearchStyle', '搜索样式...'))}">
                        </div>
                        <div class="cs-bulk-picker__list"></div>
                        <div class="cs-bulk-picker__foot">
                            <button class="cs-bulk-picker__clear">${this.getText('bulkClear', '取消选择')}</button>
                        </div>`;

        const listEl = el.querySelector('.cs-bulk-picker__list');
        const input = el.querySelector('input');

        el.querySelector('.cs-bulk-picker__clear').addEventListener('click', (e) => {
            e.stopPropagation();
            this._closeBulkPicker();
            onPick(null);
        });

        // 展开态：默认全部折叠，点一下才展开（和思源文档树的手感一致）
        const expanded = new Set();

        const render = (q) => {
            const kw = String(q || '').trim().toLowerCase();
            const hit = (s) => String(s == null ? '' : s).toLowerCase().indexOf(kw) >= 0;
            const clearLabel = this.getText('bulkClearStyle', '清除样式');

            // 「清除样式」常驻列表顶部：可单块清除，也可配合顶部「统一选择样式」批量清除
            const wantClear = !kw || hit(clearLabel) || hit('清除') || hit('移除') || hit('默认');
            const clearHtml = wantClear
                ? `<button class="cs-bulk-tree__item cs-bulk-tree__leaf cs-bulk-tree__leaf--clear${currentId === '__clear__' ? ' is-active' : ''}" data-id="__clear__">
                        <span class="cs-bulk-tree__icon"><svg style="width:14px;height:14px;"><use xlink:href="#iconTrashcan"></use></svg></span>
                        <span class="cs-bulk-tree__name">${this._escapeAttr(clearLabel)}</span>
                    </button>`
                : '';

            const bindLeaves = () => {
                listEl.querySelectorAll('.cs-bulk-tree__leaf').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const id = btn.getAttribute('data-id');
                        self._closeBulkPicker();
                        if (id === '__clear__') {
                            onPick({ id: '__clear__', kind: 'clear', name: clearLabel });
                            return;
                        }
                        onPick(flat.find(x => x.id === id) || null);
                    });
                });
            };

            // 搜索时只保留命中的叶子（命中父级名称则该分支整体保留），并把路径全部展开
            const visible = [];
            tree.forEach(l1 => {
                const l1Hit = !!kw && hit(l1.name);
                const cats = l1.children.map(l2 => {
                    const l2Hit = l1Hit || (!!kw && hit(l2.name));
                    const items = !kw ? l2.items : l2.items.filter(it => l2Hit || hit(it.name));
                    return { data: l2, items };
                }).filter(x => x.items.length).map(x => Object.assign({}, x.data, { items: x.items }));
                if (cats.length) visible.push({ id: l1.id, name: l1.name, icon: l1.icon, children: cats });
            });

            if (!visible.length) {
                listEl.innerHTML = clearHtml || `<div class="cs-bulk-picker__empty">${this.getText('noSearchResult', '未找到匹配的设置项')}</div>`;
                bindLeaves();
                return;
            }

            const leafHtml = (it) => `<button class="cs-bulk-tree__item cs-bulk-tree__leaf${it.id === currentId ? ' is-active' : ''}" data-id="${this._escapeAttr(it.id)}">
                                            <span class="cs-bulk-tree__name">${this._escapeAttr(it.name)}</span>
                                        </button>`;

            let html = clearHtml;
            for (const l1 of visible) {
                const l1Open = !!kw || expanded.has(l1.id);
                const total = l1.children.reduce((n, c) => n + c.items.length, 0);
                let l2Html = '';
                for (const l2 of l1.children) {
                    const l2Open = !!kw || expanded.has(l2.id);
                    l2Html += `<div class="cs-bulk-tree__node${l2Open ? '' : ' is-collapsed'}">
                            <button class="cs-bulk-tree__item cs-bulk-tree__row cs-bulk-tree__row--l2" data-node="${this._escapeAttr(l2.id)}">
                                <svg class="cs-bulk-tree__caret"><use xlink:href="#iconRight"></use></svg>
                                <span class="cs-bulk-tree__icon">${this._bulkIconHtml(l2.icon)}</span>
                                <span class="cs-bulk-tree__name">${this._escapeAttr(l2.name)}</span>
                                <span class="cs-bulk-tree__count">${l2.items.length}</span>
                            </button>
                            <div class="cs-bulk-tree__children">${l2.items.map(leafHtml).join('')}</div>
                        </div>`;
                }
                html += `<div class="cs-bulk-tree__node${l1Open ? '' : ' is-collapsed'}">
                        <button class="cs-bulk-tree__item cs-bulk-tree__row cs-bulk-tree__row--l1" data-node="${this._escapeAttr(l1.id)}">
                            <svg class="cs-bulk-tree__caret"><use xlink:href="#iconRight"></use></svg>
                            <span class="cs-bulk-tree__icon">${this._bulkIconHtml(l1.icon)}</span>
                            <span class="cs-bulk-tree__name">${this._escapeAttr(l1.name)}</span>
                            <span class="cs-bulk-tree__count">${total}</span>
                        </button>
                        <div class="cs-bulk-tree__children">${l2Html}</div>
                    </div>`;
            }
            listEl.innerHTML = html;

            // 一级 / 二级：点整行折叠展开
            listEl.querySelectorAll('[data-node]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = btn.getAttribute('data-node');
                    if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
                    render(input.value);
                });
            });
            // 三级：点中即选中（含顶部的「清除样式」）
            bindLeaves();
        };
        render('');

        document.body.appendChild(el);

        const onDoc = (e) => {
            if (el.contains(e.target)) return;
            // 点的是「唤起它的那个按钮」时不在这里关：让按钮自己的 click 去走收起逻辑，
            // 否则 mousedown 先关、click 又立刻重开，看着就像永远关不掉。
            if (anchorEl && anchorEl.contains && anchorEl.contains(e.target)) return;
            self._closeBulkPicker();
        };
        const onMove = () => {
            if (!document.body.contains(anchorEl)) { self._closeBulkPicker(); return; }
            self._positionBulkPicker(el, anchorEl);
        };
        this._bulkPickerState = { el, onDoc, onMove, anchorEl };

        this._positionBulkPicker(el, anchorEl);

        // 延后一帧再挂外部点击监听，避免吞掉「打开浮层」这一次点击
        setTimeout(() => {
            document.addEventListener('mousedown', onDoc, true);
            window.addEventListener('resize', onMove, true);
            window.addEventListener('scroll', onMove, true);
            input.focus();
        }, 0);

        input.addEventListener('input', () => render(input.value));
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') { e.stopPropagation(); self._closeBulkPicker(); return; }
            if (e.key === 'Enter') {
                e.preventDefault();
                const first = listEl.querySelector('.cs-bulk-tree__leaf');
                if (first) first.click();
            }
        });
    }

    // ========== 修改后的二级菜单生成方法（图标彩色） ==========
    createSecondaryGroupButton(blockId, group) {
        const btn = document.createElement("button");
        btn.className = "b3-menu__item";

        // 组内全部被「样式显隐」隐藏时，整组菜单不显示
        const hiddenSet = new Set(this.hiddenStyles || []);
        const hasVisible = this.getAllCardItems().some(item => !hiddenSet.has(item.key) && group.filter(item.label, item.key));
        if (!hasVisible) return null;

        // 为二级菜单生成独特颜色
        const iconColor = this.getColorForString(group.id, 75, 60); // 饱和75%，明度60%

        btn.innerHTML = `<svg class="b3-menu__icon" style="color: ${iconColor};"><use xlink:href="${group.icon}"></use></svg>
                         <span class="b3-menu__label">${this.getText(group.labelKey)}</span>
                         <svg class="b3-menu__icon b3-menu__icon--small"><use xlink:href="#iconRight"></use></svg>`;
        btn.appendChild(this.createTertiaryMenu(blockId, group.filter));
        return btn;
    }

    // ========== 修改后的三级菜单生成方法（图标彩色） ==========
    createCardItem(blockId, label, key) {
        const item = document.createElement("button");
        item.className = "b3-menu__item";

        // 为卡片生成独特颜色
        const iconColor = this.getColorForString(key, 80, 60); // 饱和度稍高，更鲜艳

        item.innerHTML = `<svg class="b3-menu__icon" style="color: ${iconColor};"><use xlink:href="#iconSparkles"></use></svg>
                          <span class="b3-menu__label">${label}</span>`;

        // 悬停预览
        const defaults = this.styleDefaults ? this.styleDefaults[label] : null;
        const previewIcon = defaults?.icon || '';
        const previewTitle = defaults?.title || '';
        item.addEventListener('mouseenter', () => this._showMenuHoverPreview(item, label, previewIcon, previewTitle));
        item.addEventListener('mouseleave', () => this._hideMenuHoverPreview());

        item.onclick = async (e) => {
            e.stopPropagation();
            this._hideMenuHoverPreview();

            const currentBlock = document.querySelector(`[data-node-id="${blockId}"]`);
            const existingTitle = currentBlock?.getAttribute('custom-deco-card-title') || '';

            const attrs = { "custom-deco-style": label };

            if (!key.endsWith('QuoteCard') && !key.includes('WhisperCard') && !key.endsWith('ImageCard') && !key.startsWith('topLine')
            && !key.startsWith('polka') && !key.startsWith('titleBar') && !key.endsWith('MarkCard') && !key.startsWith('callout')
            && !key.endsWith('TableCard') && !key.endsWith('DividerCard') && !key.endsWith('ListCard')) {
                if (defaults) {
                    attrs["custom-deco-card-icon"] = defaults.icon || '';
                    if (!existingTitle) {
                        attrs["custom-deco-card-title"] = defaults.title || '';
                    }
                }
            }

if (key === 'diaryChatWhisperCard') {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    attrs["custom-deco-card-date"] = `${year}-${month}-${day} ${hours}:${minutes}`;
}

            const targetId = this._resolveListStyleTargetId(blockId, key);
            await this.setAttrs(targetId, attrs);
        };

        return item;;
    }

    // 搜索结果条目：数据来自 _buildBulkStyleTree（内置 + 自定义统一），
    // 悬停预览与写入逻辑与 createCardItem / 批量设置保持一致。
    _createStyleSearchItem(blockId, entry) {
        const item = document.createElement("button");
        item.className = "b3-menu__item";

        const iconColor = this.getColorForString(entry.key || entry.styleLabel || entry.name || '', 80, 60);
        item.innerHTML = `<svg class="b3-menu__icon" style="color: ${iconColor};"><use xlink:href="#iconSparkles"></use></svg>
                          <span class="b3-menu__label">${this._escapeAttr(entry.name)}</span>`;

        const isCustom = entry.kind === 'custom';
        const defaults = isCustom
            ? { icon: entry.icon || '', title: entry.title || '' }
            : ((this.styleDefaults ? this.styleDefaults[entry.styleLabel] : null) || {});

        item.addEventListener('mouseenter', () => this._showMenuHoverPreview(
            item, entry.styleLabel, defaults.icon || '', defaults.title || ''));
        item.addEventListener('mouseleave', () => this._hideMenuHoverPreview());

        item.onclick = async (e) => {
            e.stopPropagation();
            this._hideMenuHoverPreview();

            const currentBlock = document.querySelector(`[data-node-id="${blockId}"]`);
            const existingTitle = currentBlock?.getAttribute('custom-deco-card-title') || '';
            const targetId = this._resolveListStyleTargetId(blockId, entry.key || entry.styleLabel);
            await this.setAttrs(targetId, this._bulkStyleAttrs(entry, existingTitle));
            if (isCustom) showMessage(this.getText('customApplied', '已套用自定义样式：') + entry.name);
        };

        return item;
    }

    // ========== 菜单项悬停预览（tooltip 浮层）==========
    _menuHoverEl = null;

    _getMenuHoverEl() {
        if (this._menuHoverEl) return this._menuHoverEl;
        const el = document.createElement('div');
        el.id = 'cs-menu-hover-preview';
        el.style.cssText = 'position:fixed; z-index:2147483647; width:420px; max-width:70vw; padding:16px 18px; box-shadow:0 8px 32px rgba(0,0,0,.2); border-radius:12px; background:var(--b3-theme-background); border:1px solid var(--b3-border-color); pointer-events:none; opacity:0; transition:opacity .15s ease; display:none;';
        document.body.appendChild(el);
        this._menuHoverEl = el;
        return el;
    }

    _showMenuHoverPreview(targetEl, styleLabel, icon, title) {
        if (!this.showPreview) return; // 预览开关关闭时直接返回
        const el = this._getMenuHoverEl();
        if (!styleLabel) return;
        const isBuiltin = /^icon[A-Z]/.test(icon);
        // 渲染图标
        let headHtml = '';
        if (icon && isBuiltin) {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('style', 'width:16px;height:16px;vertical-align:text-bottom;margin-right:6px;');
            svg.setAttribute('viewBox', '0 0 24 24');
            const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
            use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#' + icon);
            use.setAttribute('href', '#' + icon);
            svg.appendChild(use);
            const tmp = document.createElement('div'); tmp.appendChild(svg); headHtml = tmp.innerHTML;
        } else if (icon) {
            headHtml = '<span style="margin-right:6px;">' + icon + '</span>';
        }
        // 只传 custom-deco-style 让 CSS ::before 自动渲染图标+标题；内部只放占位符避免重复
        // 原生 Callout 皮肤例外：皮肤选择器要求 .callout 结构，需渲染真实的 Callout DOM 才有预览效果
        // 表格皮肤同理：需渲染真实的 NodeTable DOM 才有预览效果
        const previewKey = this.getCardKeyByLabel(styleLabel);
        const isCalloutSkin = !!(previewKey && previewKey.startsWith('callout'));
        const isTableSkin = !!(previewKey && previewKey.endsWith('TableCard'));
        const isDividerSkin = !!(previewKey && previewKey.endsWith('DividerCard'));
        const isTabSkin = !!(previewKey && previewKey.endsWith('TabCard'));
        const isListSkin = !!(previewKey && previewKey.endsWith('ListCard'));
        el.innerHTML = isCalloutSkin
            ? this._calloutPreviewHtml(styleLabel)
            : (isTableSkin
                ? this._tablePreviewHtml(styleLabel)
                : (isDividerSkin
                    ? this._dividerPreviewHtml(styleLabel)
                    : (isTabSkin
                        ? this._tabsPreviewHtml(styleLabel)
                        : (isListSkin
                            ? this._listPreviewHtml(styleLabel)
                            : '<div class="protyle-wysiwyg"><div custom-deco-style="' + styleLabel + '"' +
                              ' style="padding:14px 16px;border-radius:8px;" data-type="NodeParagraph">&nbsp;</div></div>'))));

        el.style.display = 'block';
        const rect = targetEl.getBoundingClientRect();
        const ew = el.offsetWidth, eh = el.offsetHeight;
        let left = rect.right + 10;
        if (left + ew > window.innerWidth - 6) left = rect.left - ew - 10;
        if (left < 6) left = 6;
        let top = rect.top;
        if (top + eh > window.innerHeight - 6) top = window.innerHeight - eh - 6;
        if (top < 6) top = 6;
        el.style.left = left + 'px';
        el.style.top = top + 'px';
        requestAnimationFrame(() => { el.style.opacity = '1'; });
    }

    _hideMenuHoverPreview() {
        const el = this._menuHoverEl;
        if (!el) return;
        el.style.opacity = '0';
        setTimeout(() => { if (el && el.style.opacity === '0') { el.style.display = 'none'; } }, 160);
    }

    // 原生 Callout 皮肤的预览：渲染思源真实的 Callout DOM 结构（class="callout" + callout-info/content），
    // 皮肤选择器才能命中。配色默认取 TIP（跟随思源自带的 --b3-callout-tip 类型色）；
    // 「轻标注」三款用 NOTE（蓝）+ 中文标题预览，底色款与脊款都能一眼看出形态差别，
    // 且它的图标由 CSS 遮罩重绘、原生 emoji 已隐去。
    _calloutPreviewHtml(styleLabel, icon, title) {
        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');
        const isLight = typeof styleLabel === 'string' && styleLabel.startsWith('Callout·轻标注');
        const ico = escapeAttr(icon || (isLight ? '📝' : '💡'));
        const ttl = escapeAttr(title || (isLight ? '笔记' : 'Tip'));
        return '<div class="protyle-wysiwyg"><div class="callout" data-type="NodeCallout" data-subtype="' + (isLight ? 'NOTE' : 'TIP') + '"' +
            ' custom-deco-style="' + escapeAttr(styleLabel) + '" style="padding:14px 16px;border-radius:8px;">' +
            '<div class="callout-info"><span class="callout-icon">' + ico + '</span>' +
            '<span class="callout-title">' + ttl + '</span></div>' +
            '<div class="callout-content"><div data-node-id="preview" data-type="NodeParagraph">' +
            '这是原生 Callout 块的皮肤预览，配色跟随 Callout 自身的类型色。</div></div>' +
            '</div></div>';
    }

    // 表格皮肤的预览：渲染思源真实的 NodeTable DOM 结构（div.table > table），
    // 皮肤选择器才能命中，悬停时直接看到表头配色与斑马纹效果
    _tablePreviewHtml(styleLabel) {
        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');
        return '<div class="protyle-wysiwyg"><div class="table" data-type="NodeTable"' +
            ' custom-deco-style="' + escapeAttr(styleLabel) + '">' +
            '<table><thead><tr><th>名称</th><th>类型</th><th>数值</th></tr></thead>' +
            '<tbody>' +
            '<tr><td>示例</td><td>A</td><td>25</td></tr>' +
            '<tr><td>示例</td><td>B</td><td>40</td></tr>' +
            '<tr><td>示例</td><td>C</td><td>90</td></tr>' +
            '</tbody></table></div></div>';
    }

    // 分割线皮肤的预览：渲染思源真实的 NodeThematicBreak DOM（div.hr > div），
    // 皮肤选择器才能命中，悬停时直接看到线条效果
    _dividerPreviewHtml(styleLabel) {
        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');
        return '<div class="protyle-wysiwyg"><div class="hr" data-type="NodeThematicBreak"' +
            ' custom-deco-style="' + escapeAttr(styleLabel) + '"><div></div></div></div>';
    }

    // 页签块皮肤的预览：渲染思源真实的 NodeTabs DOM（.tabs > .tabs-header + .tab-item），
    // 皮肤选择器才能命中，悬停时直接看到页签栏与选中态效果（静态 mock，不接交互）
    // 垂直侧边用 vertical mock，其余顶栏形态皮肤用 horizontal mock
    _tabsPreviewHtml(styleLabel) {
        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');
        const vertical = this.getCardKeyByLabel(styleLabel) === 'verticalSideTabCard';
        const orientation = vertical ? 'vertical' : 'horizontal';
        const labels = vertical ? ['账户', '通知设置', '安全中心'] : ['首页', '组件', '文档'];
        const body = vertical
            ? '垂直侧边皮肤预览：页签栏在左侧，选中项带渐变衬底与竖条光晕。'
            : '顶部页签皮肤预览：选中项的样式由当前皮肤决定。';
        const tab = (label, selected) =>
            '<button class="tabs-tab" type="button" role="tab" aria-selected="' + selected + '">' +
            '<span class="tabs-tab-label">' + label + '</span></button>';
        const item = (hidden, text) =>
            '<div class="tab-item" data-tabs-hidden="' + (hidden ? 'true' : 'false') + '">' +
            '<div class="tab-item-content"><div data-node-id="preview" data-type="NodeParagraph">' + text + '</div></div></div>';
        return '<div class="protyle-wysiwyg"><div class="tabs" data-type="NodeTabs" data-tabs-ready="true"' +
            ' data-tabs-orientation="' + orientation + '" custom-deco-style="' + escapeAttr(styleLabel) + '">' +
            '<div class="tabs-divider protyle-action"></div>' +
            '<div class="tabs-header protyle-action"><div class="tabs-list" role="tablist">' +
            tab(labels[0], 'true') + tab(labels[1], 'false') + tab(labels[2], 'false') +
            '</div></div>' +
            item(false, body) +
            item(true, '面板 2 的内容。') +
            item(true, '面板 3 的内容。') +
            '</div></div>';
    }

    // 列表块皮肤的预览：渲染真实的 NodeList > NodeListItem 结构。
    // 看板：三列各放一张卡片，窄浮层里也能看清分栏、浅色列头与卡片的层级关系；
    // 时间轴：三个节点 + 一组子卡片，能看清轨道、节点圆环与子项小卡片的从属关系；
    // 思维导图：两条主干 + 三级分支，能看清彩色胶囊、同色连接线与多级分支的从属关系；
    // 表格：保留多级层级的树形表格，父项纵向跨满右侧子行，子项在右边逐行展开，末级铺满剩余宽度，原生序号照常显示。
    _listPreviewHtml(styleLabel) {
        const escapeAttr = s => String(s || '').replace(/"/g, '&quot;').replace(/&/g, '&amp;');
        if (this.getCardKeyByLabel(styleLabel) === 'tableListCard') {
            const node = (id, mark, text, children) =>
                '<div class="li" data-node-id="' + id + '" data-type="NodeListItem" data-subtype="o" data-marker="' + mark + '">' +
                '<div class="protyle-action protyle-action--order" contenteditable="false">' + mark + '</div>' +
                '<div class="p" data-node-id="' + id + '-p" data-type="NodeParagraph"><div contenteditable="false">' + text + '</div><div class="protyle-attr" contenteditable="false">&#8203;</div></div>' +
                (children || '') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div>';
            const subList = (id, items) =>
                '<div class="list" data-node-id="' + id + '" data-type="NodeList" data-subtype="o">' +
                items.join('') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div>';
            return '<div class="protyle-wysiwyg"><div class="list" data-node-id="preview-table" data-type="NodeList" data-subtype="o"' +
                ' custom-deco-style="' + escapeAttr(styleLabel) + '" style="--tt-col: 116px; --tt-indent: 25px; --tt-pad-right: 10px; --tt-pad-y: 6px; --tt-line-h: 18px;">' +
                node('preview-tb-1', '1.', '需求梳理', subList('preview-tb-1-list', [
                    node('preview-tb-1a', '1)', '用户访谈'),
                    node('preview-tb-1b', '2)', '竞品分析', subList('preview-tb-1b-list', [
                        node('preview-tb-1b1', 'A.', '功能对比'),
                        node('preview-tb-1b2', 'B.', '价格对比')
                    ]))
                ])) +
                node('preview-tb-2', '2.', '方案设计', subList('preview-tb-2-list', [
                    node('preview-tb-2a', '1)', '原型评审'),
                    node('preview-tb-2b', '2)', '视觉走查')
                ])) +
                node('preview-tb-3', '3.', '开发联调', subList('preview-tb-3-list', [
                    node('preview-tb-3a', '1)', '前端联调'),
                    node('preview-tb-3b', '2)', '后端联调')
                ])) +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div></div>';
        }
        if (this.getCardKeyByLabel(styleLabel) === 'mindmapListCard') {
            const node = (id, text, children) =>
                '<div class="li" data-node-id="' + id + '" data-type="NodeListItem" data-subtype="u" data-marker="*">' +
                '<div class="protyle-action"><svg><use xlink:href="#iconDot"></use></svg></div>' +
                '<div class="p" data-node-id="' + id + '-p" data-type="NodeParagraph"><div contenteditable="false">' + text + '</div><div class="protyle-attr" contenteditable="false">&#8203;</div></div>' +
                (children || '') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div>';
            const subList = (id, items) =>
                '<div class="list" data-node-id="' + id + '" data-type="NodeList" data-subtype="u">' +
                items.join('') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div>';
            return '<div class="protyle-wysiwyg"><div class="list" data-node-id="preview-mindmap" data-type="NodeList" data-subtype="u"' +
                ' custom-deco-style="' + escapeAttr(styleLabel) + '">' +
                node('preview-mm-1', '学习路线', subList('preview-mm-1-list', [
                    node('preview-mm-1a', '编程基础', subList('preview-mm-1a-list', [
                        node('preview-mm-1a1', '变量与类型'),
                        node('preview-mm-1a2', '流程控制')
                    ])),
                    node('preview-mm-1b', '项目实战')
                ])) +
                node('preview-mm-2', '常用工具', subList('preview-mm-2-list', [
                    node('preview-mm-2a', '笔记软件'),
                    node('preview-mm-2b', '终端')
                ])) +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div></div>';
        }
        if (this.getCardKeyByLabel(styleLabel) === 'timelineListCard') {
            const node = (id, text, children) =>
                '<div class="li" data-node-id="' + id + '" data-type="NodeListItem" data-subtype="u" data-marker="*">' +
                '<div class="protyle-action"><svg><use xlink:href="#iconDot"></use></svg></div>' +
                '<div class="p" data-node-id="' + id + '-p" data-type="NodeParagraph"><div contenteditable="false">' + text + '</div><div class="protyle-attr" contenteditable="false">&#8203;</div></div>' +
                (children || '') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div>';
            const subList = (id, items) =>
                '<div class="list" data-node-id="' + id + '" data-type="NodeList" data-subtype="u">' +
                items.join('') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div>';
            return '<div class="protyle-wysiwyg"><div class="list" data-node-id="preview-timeline" data-type="NodeList" data-subtype="u"' +
                ' custom-deco-style="' + escapeAttr(styleLabel) + '">' +
                node('preview-tl-1', '需求评审') +
                node('preview-tl-2', '方案设计', subList('preview-tl-2-list', [node('preview-tl-2a', '交互走查'), node('preview-tl-2b', '视觉走查')])) +
                node('preview-tl-3', '开发联调') +
                '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
                '</div></div>';
        }
        const card = (id, text) =>
            '<div class="li" data-node-id="' + id + '" data-type="NodeListItem" data-subtype="t" data-task=" ">' +
            '<div class="protyle-action protyle-action--task"><svg><use xlink:href="#iconUncheck"></use></svg></div>' +
            '<div class="p" data-node-id="' + id + '-p" data-type="NodeParagraph"><div contenteditable="false">' + text + '</div></div>' +
            '<div class="protyle-attr" contenteditable="false">&#8203;</div>' +
            '</div>';
        const column = (id, title, cards) =>
            '<div class="li" data-node-id="' + id + '" data-type="NodeListItem" data-subtype="u">' +
            '<div class="protyle-action"><svg><use xlink:href="#iconDot"></use></svg></div>' +
            '<div class="p" data-node-id="' + id + '-title" data-type="NodeParagraph"><div contenteditable="false">' + title + '</div></div>' +
            '<div class="list" data-node-id="' + id + '-list" data-type="NodeList" data-subtype="t">' +
            cards.map((text, i) => card(id + '-card-' + i, text)).join('') +
            '</div>' +
            '</div>';
        return '<div class="protyle-wysiwyg"><div class="list" data-node-id="preview-board" data-type="NodeList" data-subtype="u"' +
            ' custom-deco-style="' + escapeAttr(styleLabel) + '" style="--kb-col-min: 100px;">' +
            column('preview-col-1', '计划', ['1.']) +
            column('preview-col-2', '进行中', ['1.']) +
            column('preview-col-3', '已完成', ['1.']) +
            '</div></div>';
    }

    // ========== 新增：基于字符串生成彩色HSL的方法 ==========
    getColorForString(str, saturation = 70, lightness = 60) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        const hue = Math.abs(hash % 360);
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    }

    createTertiaryMenu(blockId, filterFunc) {
        const subMenu = document.createElement("div");
        subMenu.className = "b3-menu__submenu";
        const itemsContainer = document.createElement("div");
        itemsContainer.className = "b3-menu__items";

        const hiddenSet = new Set(this.hiddenStyles || []);
        // 过滤并生成三级菜单项（可按需排序，此处保持原有顺序）
        this.getAllCardItems().forEach(item => {
            // 被「样式显示控制」隐藏的项不出现在右键菜单
            if (hiddenSet.has(item.key)) return;
            if (filterFunc(item.label, item.key)) {
                itemsContainer.appendChild(this.createCardItem(blockId, item.label, item.key));
            }
        });

        subMenu.appendChild(itemsContainer);
        return subMenu;
    }

    createSeparator() {
        const sep = document.createElement("button");
        sep.className = "b3-menu__separator";
        sep.setAttribute("data-id", "deco-separator");
        return sep;
    }

    getAllCardItems() {
        return CARD_ITEMS.map(item => ({ key: item.key, label: item.label }));
    }

    // ========== 自定义样式按「用户分组（文件夹）」归类 ==========
    _escapeAttr(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    // 渲染分组图标：内置图标名（iconXxx）渲染为思源 svg，其余（Emoji / 文字）按文本渲染
    _groupIconSvg(iconName, opts) {
        const o = opts || {};
        const sz = o.size || 16;
        const cls = o.cls ? ` class="${o.cls}"` : '';
        const isSvg = (iconName && typeof iconName === 'string' && /^icon[A-Z]/.test(iconName));
        if (isSvg) {
            const style = o.style || `width:${sz}px;height:${sz}px;flex:none;opacity:.8;`;
            return `<svg${cls} style="${style}"><use xlink:href="#${iconName}"></use></svg>`;
        }
        // 动态图标路径用 <img> 渲染，Emoji/文本原样输出
        if (iconName && typeof iconName === 'string' && (iconName.includes('/') || iconName.includes('.'))) {
            const src = iconName.startsWith('http') || iconName.startsWith('//') ? iconName : '/' + iconName;
            const style = o.style || `width:${sz}px;height:${sz}px;flex:none;object-fit:contain;`;
            return `<img${cls} src="${this._escapeAttr(src)}" alt="" style="${style}">`;
        }
        const text = (iconName && String(iconName).length) ? iconName : '📁';
        const style = o.style || `font-size:${sz}px;flex:none;opacity:.85;line-height:1;`;
        return `<span${cls} style="${style}">${this._escapeAttr(text)}</span>`;
    }

    // 返回有序数组：用户分组（按 customFolders 顺序）+ 末尾「未分类」
    // 管理面板专用：分组前加一个「全部」聚合组（不落库，仅用于列表渲染）
    _getStylePanelGroups() {
        const groups = this._getGroupedByFolder();
        return [
            { id: '__all__', name: this.getText('allTab', '全部'), icon: '📚', items: (this.customStyles || []).slice() },
            ...groups
        ];
    }

    _getGroupedByFolder() {
        const folders = this.customFolders || [];
        const result = [];
        const folderIds = new Set();
        for (const f of folders) {
            folderIds.add(f.id);
            result.push({ id: f.id, name: f.name, icon: f.icon || '📁', items: [] });
        }
        const noneGroup = { id: '__none__', name: this.getText('unsorted', '未分类'), items: [] };
        for (const cs of (this.customStyles || [])) {
            const fid = cs.folderId || '';
            if (fid && folderIds.has(fid)) {
                const g = result.find(r => r.id === fid);
                if (g) g.items.push(cs);
                else noneGroup.items.push(cs);
            } else {
                noneGroup.items.push(cs);
            }
        }
        result.push(noneGroup);
        return result;
    }

    _buildFolderOptionsHtml(selectedId) {
        const folders = this.customFolders || [];
        let html = '<option value="">— ' + this.getText('noFolder', '不归入分组') + ' —</option>';
        for (const f of folders) {
            const sel = f.id === selectedId ? ' selected' : '';
            html += `<option value="${f.id}"${sel}>${this._escapeAttr(f.name)}</option>`;
        }
        return html;
    }

    // ========== 分组的增删改 ==========
    // existing: { name, icon } | null（新建）；onConfirm 回调接收 { name, icon }
    openGroupDialog(existing, onConfirm) {
        const self = this;
        const isEdit = !!(existing && existing.name);
        const selIcon = (existing && existing.icon) || '📁';

        // 用 createElementNS 渲染图标（innerHTML 的 <use> 在 Dialog 内无法解析 symbol）
        function makeIconPreview(name, size) {
            const s = size || 18;
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('width', String(s));
            svg.setAttribute('height', String(s));
            svg.style.display = 'inline-block';
            svg.style.verticalAlign = 'middle';
            svg.style.flexShrink = '0';
            const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
            use.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#' + name);
            use.setAttribute('xlink:href', '#' + name);
            svg.appendChild(use);
            return svg;
        }

        function isBuiltinIcon(val) {
            return typeof val === 'string' && /^icon[A-Z]/.test(val);
        }

        function renderCurIcon(el, val) {
            el.innerHTML = '';
            if (isBuiltinIcon(val)) {
                el.appendChild(makeIconPreview(val, 18));
            } else if (val && (val.includes('/') || val.includes('.'))) {
                // 动态/自定义图标为路径：渲染为图片，而不是把路径当文本显示
                const img = document.createElement('img');
                img.src = val.startsWith('http') || val.startsWith('//') ? val : '/' + val;
                img.alt = '';
                img.style.cssText = 'width:18px;height:18px;object-fit:contain;display:block;border-radius:4px;flex:none;';
                el.appendChild(img);
            } else {
                el.textContent = val || '';
                el.style.fontSize = '16px';
            }
        }

        const dlg = new Dialog({
            title: isEdit ? this.getText('renameGroup', '重命名分组') : this.getText('addFolder', '新建分组'),
            width: "420px",
            content: `<div style="padding:20px 24px;">
                <label style="display:block; margin-bottom:6px; font-size:13px; font-weight:600;">${this.getText('folderName', '分组名称')}</label>
                <input id="cs-g-name" class="b3-text-field" type="text" value="${existing && existing.name ? this._escapeAttr(existing.name) : ''}" placeholder="${this.getText('folderNamePlaceholder', '如：工作、日记')}" style="width:100%;">
                <div style="display:flex; align-items:center; gap:10px; margin-top:16px;">
                    <span id="cs-g-cur-icon" style="font-size:12px; opacity:.6; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; display:inline-flex; align-items:center; min-height:20px;"></span>
                    <button id="cs-g-pick-btn" class="b3-button b3-button--outline" style="padding:5px 14px; font-size:12px;">${this.getText('changeIcon', '更换图标')}</button>
                </div>
                <div class="fn__flex" style="justify-content:flex-end; gap:8px; margin-top:18px;">
                    <button class="b3-button b3-button--cancel" id="cs-g-cancel">${this.getText('cancel', '取消')}</button>
                    <button class="b3-button b3-button--outline" id="cs-g-ok" style="padding:6px 20px; font-weight:600;">${this.getText('confirm', '确定')}</button>
                </div>
            </div>`
        });
        const el = dlg.element;
        const input = el.querySelector('#cs-g-name');
        const curIconEl = el.querySelector('#cs-g-cur-icon');
        let currentIcon = selIcon;

        // 初始渲染图标预览
        renderCurIcon(curIconEl, currentIcon);

        // 点击「更换图标」→ 弹出三 Tab 选择器
        el.querySelector('#cs-g-pick-btn').addEventListener('click', () => {
            self._pickEmojiIcon(currentIcon, function (picked) {
                currentIcon = picked;
                renderCurIcon(curIconEl, picked);
            }, el.querySelector('#cs-g-pick-btn'));
        });

        setTimeout(() => input.focus(), 30);
        const confirm = () => {
            const name = input.value.trim();
            if (!name) { showMessage(this.getText('needFolderName', '请填写分组名称')); return; }
            onConfirm({ name, icon: currentIcon });
            dlg.destroy();
        };
        el.querySelector('#cs-g-ok').addEventListener('click', confirm);
        el.querySelector('#cs-g-cancel').addEventListener('click', () => dlg.destroy());
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') confirm(); });
    }




    // ========== 图标选择：直接调用思源内核 openEmoji（去除内置图标，统一用 Emoji）==========

    // 将 openEmoji 返回的十六进制码点（或自定义图标路径）归一化为可存储的图标串
    _normalizeEmoji(v) {
        const s = (typeof v === 'string') ? v.trim() : '';
        if (!s) return '';
        if (s.includes('.') || s.includes('/')) return s; // 自定义/动态图标为路径，原样返回
        if (/^[0-9a-fA-F]+(-[0-9a-fA-F]+)*$/.test(s)) {
            const codes = s.split('-').map(c => parseInt(c, 16));
            if (codes.every(c => Number.isFinite(c))) {
                try { return String.fromCodePoint(...codes); } catch (e) { return s; }
            }
        }
        return s;
    }

    // 统一的图标选择器：优先使用思源内核 openEmoji；不可用时退回文本输入
    _pickEmojiIcon(currentValue, onPick, anchorEl) {
        const self = this;
        const cur = (currentValue || '').toString().trim();

        const fallback = () => self._showIconTextInput(cur, onPick);

        if (typeof openEmoji !== 'function') { fallback(); return; }

        let position = { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight / 2) };
        if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
            const r = anchorEl.getBoundingClientRect();
            position = { x: Math.round(r.left), y: Math.round(r.bottom) };
        }

        try {
            openEmoji({
                position: position,
                selectedCB: (emoji) => {
                    const v = self._normalizeEmoji(emoji);
                    if (onPick) onPick(v);
                },
                hideDynamicIcon: false,
                hideCustomIcon: true,
            });
        } catch (e) {
            console.warn('openEmoji 调用失败，退回文本输入', e);
            fallback();
        }
    }

    // openEmoji 不可用时的兜底：纯文本 / Emoji 输入
    _showIconTextInput(currentValue, onPick) {
        const self = this;
        const dlg = new Dialog({
            title: self.getText('setIconTitle', '设置图标'),
            width: '360px',
            content: '<div style="padding:16px;">' +
                '<label style="display:block;font-size:13px;opacity:.65;margin-bottom:8px;">' + self.getText('enterTextOrEmoji', '输入文字或 Emoji') + '</label>' +
                '<input id="ip-txt-fb" class="b3-text-field" type="text" value="' + self._escapeAttr(currentValue) + '" placeholder="' + self._escapeAttr(self.getText('textPlaceholder', '输入 Emoji 或文字')) + '" style="width:100%;font-size:14px;">' +
                '<div id="ip-txt-prev-fb" style="margin-top:14px;text-align:center;min-height:48px;font-size:36px;"></div>' +
                '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">' +
                    '<button class="b3-button b3-button--cancel" id="ip-fb-cancel">' + self.getText('cancel', '取消') + '</button>' +
                    '<button class="b3-button b3-button--outline" id="ip-fb-ok">' + self.getText('confirm', '确定') + '</button>' +
                '</div>' +
            '</div>'
        });
        const el = dlg.element;
        const ti = el.querySelector('#ip-txt-fb');
        const tp = el.querySelector('#ip-txt-prev-fb');
        const upd = () => { tp.textContent = ti.value.trim(); tp.style.opacity = ti.value.trim() ? '1' : '.2'; };
        ti.addEventListener('input', upd);
        upd();
        ti.focus();
        el.querySelector('#ip-fb-cancel').addEventListener('click', () => dlg.destroy());
        el.querySelector('#ip-fb-ok').addEventListener('click', () => { if (onPick) onPick(ti.value.trim()); dlg.destroy(); });
    }

    async createGroup(name, icon) {
        if (!this.customFolders) this.customFolders = [];
        this.customFolders.push({ id: 'grp_' + Date.now(), name, icon: icon || '📁' });
        await this.saveData('customFolders', this.customFolders);
        showMessage(this.getText('folderCreated', '已新建分组：') + name);
        if (this._settingRootEl && this._settingRootEl.isConnected) this.renderCustomStyleManager(this._settingRootEl);
    }

    async renameGroup(id, name, icon) {
        const f = (this.customFolders || []).find(x => x.id === id);
        if (!f) return;
        f.name = name;
        f.icon = icon || '📁';
        await this.saveData('customFolders', this.customFolders);
        showMessage(this.getText('groupRenamed', '已重命名分组'));
        if (this._settingRootEl && this._settingRootEl.isConnected) this.renderCustomStyleManager(this._settingRootEl);
    }

    async deleteGroup(id) {
        this.customFolders = (this.customFolders || []).filter(f => f.id !== id);
        this.customStyles = (this.customStyles || []).map(c => (c.folderId === id ? Object.assign({}, c, { folderId: null }) : c));
        await this.saveData('customFolders', this.customFolders);
        await this.saveData('customStyles', this.customStyles);
        showMessage(this.getText('groupDeleted', '已删除分组，样式已移至未分类'));
        if (this._settingRootEl && this._settingRootEl.isConnected) this.renderCustomStyleManager(this._settingRootEl);
    }

    // ========== 菜单数据结构（五级：轻饰笔记 → 块类型 → 细分类 → 组 → 卡片项） ==========
    getMenuStructure() {
        return [
            {
                id: "quoteBlock",
                labelKey: "blockQuote",
                icon: "#iconQuote",
                children: [
                    {
                        id: "quoteCategory",
                        labelKey: "categoryQuote",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "quoteBlock", labelKey: "quoteGroup", icon: "#iconQuote", filter: (label, key) => typeof key === 'string' && key.endsWith('QuoteCard') && typeof label === 'string' && label.endsWith('调引述') }
                        ]
                    },
                    {
                        id: "bubbleCategory",
                        labelKey: "categoryBubble",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "bubbleStyle", labelKey: "bubbleGroup", icon: "#iconQuote", filter: (label, key) => typeof key === 'string' && key.startsWith('bubble') }
                        ]
                    },
                    {
                        id: "outlineCategory",
                        labelKey: "categoryOutline",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "outlineStyle", labelKey: "outlineGroup", icon: "#iconQuote", filter: (label, key) => typeof key === 'string' && key.startsWith('outline') }
                        ]
                    },
                    {
                        id: "tintCategory",
                        labelKey: "categoryTint",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "tintStyle", labelKey: "tintGroup", icon: "#iconQuote", filter: (label, key) => typeof key === 'string' && key.startsWith('tint') }
                        ]
                    },
                    {
                        id: "bracketCategory",
                        labelKey: "categoryBracket",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "bracketStyle", labelKey: "bracketGroup", icon: "#iconQuote", filter: (label, key) => typeof key === 'string' && key.startsWith('bracket') }
                        ]
                    },
                    {
                        id: "thinCategory",
                        labelKey: "categoryThin",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "thinStyle", labelKey: "thinGroup", icon: "#iconQuote", filter: (label, key) => typeof key === 'string' && key.startsWith('thin') }
                        ]
                    },
                    {
                        id: "timelineCategory",
                        labelKey: "categoryTimeline",
                        icon: "#iconLayout",
                        subGroups: [
                            { id: "whisper", labelKey: "whisperGroup", icon: "#iconLayout", filter: (label, key) => key.startsWith('timeline') && key.includes('WhisperCard') && !key.includes('Thin') },
                            { id: "whisperThin", labelKey: "whisperThinGroup", icon: "#iconLayout", filter: (label, key) => key.includes('ThinWhisperCard') }
                        ]
                    },
                    {
                        id: "lineDecorCategory",
                        labelKey: "categoryLineDecor",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "topLineStyle", labelKey: "topLineGroup", icon: "#iconQuote", filter: (label, key) => key.startsWith('topLine') },
                            { id: "polkaStyle", labelKey: "polkaGroup", icon: "#iconSparkles", filter: (label, key) => key.startsWith('polka') },
                            { id: "titleBarStyle", labelKey: "titleBarGroup", icon: "#iconSparkles", filter: (label, key) => key.startsWith('titleBar') }
                        ]
                    }
                ]
            },
            {
                id: "calloutBlock",
                labelKey: "blockCallout",
                icon: "#iconDecoSparkle",
                children: [
                    {
                        id: "calloutSkinCategory",
                        labelKey: "categoryCalloutSkin",
                        icon: "#iconInfo",
                        subGroups: [
                            // 只匹配原生 Callout 皮肤（key 以 callout 开头）；
                            // 旧的 Callout-xxx 样式组（endsWith('CalloutCard')）仍留在「普通块」下，互不影响。
                            // 排除 calloutLight —— 它有自己的二级分类「轻标注」，不能在这里再出现一次
                            { id: "calloutSkinGroup", labelKey: "calloutSkinGroup", icon: "#iconInfo", filter: (label, key) => typeof key === 'string' && key.startsWith('callout') && !key.startsWith('calloutLight') }
                        ]
                    },
                    {
                        // 「轻标注」三款形态：衬底 / 左脊 / 顶脊，形态互斥，各自完整覆盖 11 类
                        id: "calloutLightCategory",
                        labelKey: "categoryCalloutLight",
                        icon: "#iconDecoBrush",
                        subGroups: [
                            { id: "calloutLightGroup", labelKey: "calloutLightGroup", icon: "#iconDecoBrush", filter: (label, key) => typeof key === 'string' && key.startsWith('calloutLight') }
                        ]
                    }
                ]
            },
            {
                id: "normalBlock",
                labelKey: "blockNormal",
                icon: "#iconSparkles",
                children: [
                    {
                        id: "excerptCategory",
                        labelKey: "excerptGroup",
                        icon: "#iconQuote",
                        subGroups: [
                            { id: "excerptGroup", labelKey: "excerptGroup", icon: "#iconQuote", filter: (label, key) => key.endsWith('ExcerptCard') }
                        ]
                    },
                    {
                        id: "normalCardCategory",
                        labelKey: "categoryNormalCard",
                        icon: "#iconSparkles",
                        subGroups: [
                            { id: "cardStyle", labelKey: "creativeGroup", icon: "#iconSparkles", filter: (label, key) => key.endsWith('CreativeCard') },
                            { id: "gradientCardGroup", labelKey: "gradientCardGroup", icon: "#iconSparkles", filter: (label, key) => key.endsWith('GradientCard') },
                            { id: "journalCard", labelKey: "journalCardGroup", icon: "#iconSparkles", filter: (label, key) => key.endsWith('JournalCard') },
                            { id: "terminalGroup", labelKey: "terminalGroup", icon: "#iconTerminal", filter: (label, key) => key.endsWith('TerminalCard') },
                            { id: "noticeGroup", labelKey: "noticeGroup", icon: "#iconInfo", filter: (label, key) => key.endsWith('NoticeCard') },
                            { id: "gradientTop", labelKey: "gradientTopGroup", icon: "#iconSparkles", filter: (label, key) => key.endsWith('GradientTopCard') },
                            { id: "calloutGroup", labelKey: "calloutGroup", icon: "#iconInfo", filter: (label, key) => key.endsWith('CalloutCard') }
                        ]
                    },
                    {
                        id: "chatBubbleCategory",
                        labelKey: "categoryChatBubble",
                        icon: "#iconSparkles",
                        subGroups: [
                            { id: "chatWhisper", labelKey: "chatWhisperGroup", icon: "#iconSparkles", filter: (label, key) => key.endsWith('ChatWhisperCard') }
                        ]
                    },
                    {
                        id: "stickyCategory",
                        labelKey: "categorySticky",
                        icon: "#iconSparkles",
                        subGroups: [
                            { id: "postItGroup",   labelKey: "postItGroup",   icon: "#iconSparkles", filter: (label, key) => key.endsWith('PostCard') },
                            { id: "morandiGroup",  labelKey: "morandiGroup",  icon: "#iconSparkles", filter: (label, key) => key.endsWith('MorandiCard') },
                            { id: "markerGroup",   labelKey: "markerGroup",   icon: "#iconSparkles", filter: (label, key) => key.endsWith('MarkCard') },
                            { id: 'cloudGroup', labelKey: 'cloudGroup', icon: '#iconSparkles', filter: (label, key) => key.endsWith('CloudCard') }
                        ]
                    }
                ]
            },
            {
                // 列表块：一级入口（NodeList），flat: true 直接把列表样式（看板 / 时间轴 / 思维导图）平铺出来
                id: "listBlock",
                labelKey: "blockList",
                icon: "#iconList",
                flat: true,
                children: [
                    {
                        id: "listBoardCategory",
                        labelKey: "listBoardGroup",
                        icon: "#iconLayout",
                        subGroups: [
                            { id: "listBoard", labelKey: "listBoardGroup", icon: "#iconLayout", filter: (label, key) => typeof key === 'string' && key.endsWith('ListCard') }
                        ]
                    }
                ]
            },
            {
                id: "tableBlock",
                labelKey: "blockTable",
                icon: "#iconDecoTable",
                children: [
                    {
                        id: "tableCategory",
                        labelKey: "categoryTable",
                        icon: "#iconDecoTable",
                        // 三级分组：经典款 / 彩色款 / 边框款 / 白底款 / 斑马款（多组时菜单自动多一层子菜单）
                        subGroups: [
                            // 经典款：蓝底白字 + 斑马纹的原点款
                            { id: "gridClassic", labelKey: "gridClassicGroup", icon: "#iconDecoTable", filter: (label, key) => key === 'classicBlueTableCard' },
                            // 彩色款：g3 前缀 14 色
                            { id: "gridColor", labelKey: "gridColorGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.startsWith('g3') },
                            // 边框款：bd 前缀（横线 / 外框 / 素面）
                            { id: "gridBorder", labelKey: "gridBorderGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.startsWith('bd') },
                            // 白底款：hl 前缀（白底彩字表头）
                            { id: "gridHead", labelKey: "gridHeadGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.startsWith('hl') },
                            // 斑马款：zb 前缀（斑马纹开关变体）
                            { id: "gridZebra", labelKey: "gridZebraGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.startsWith('zb') }
                        ]
                    },
                    {
                        id: "threeLineCategory",
                        labelKey: "categoryThreeLine",
                        icon: "#iconDecoTable",
                        // 三级分组：经典款 / 彩色款 / 线稿款（多组时菜单自动多出一层子菜单）
                        subGroups: [
                            // 经典款：墨色系与结构变体（标准/深蓝/加粗/双线/古典）
                            { id: "threeLineBasic", labelKey: "threeLineBasicGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.endsWith('ThreeLineTableCard') && !key.startsWith('c3') && !key.includes('LineOnly') },
                            // 彩色款：c3 前缀的 15 色
                            { id: "threeLineColor", labelKey: "threeLineColorGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.startsWith('c3') },
                            // 线稿款：仅线条彩色
                            { id: "threeLineLineOnly", labelKey: "threeLineLineOnlyGroup", icon: "#iconDecoTable", filter: (label, key) => typeof key === 'string' && key.includes('LineOnly') }
                        ]
                    }
                ]
            },
            {
                // 分割线：一级入口，与表格块平级（排在表格块下面）
                // flat: true —— 只有一个分类时条目直接平铺进一级子菜单，不再套一层「分割线」标题
                id: "dividerBlock",
                labelKey: "blockDivider",
                icon: "#iconDecoDivider",
                flat: true,
                children: [
                    {
                        id: "dividerCategory",
                        labelKey: "categoryDivider",
                        icon: "#iconDecoDivider",
                        subGroups: [
                            // 分割线皮肤（NodeThematicBreak）；单组直接平铺条目
                            { id: "dividerStyle", labelKey: "dividerGroup", icon: "#iconDecoDivider", filter: (label, key) => typeof key === 'string' && key.endsWith('DividerCard') }
                        ]
                    }
                ]
            },
            {
                // 页签块：一级入口（NodeTabs，思源 3.8+ 原生页签块），与分割线平级
                // flat: true —— 只有一个分类时条目直接平铺进一级子菜单
                id: "tabBlock",
                labelKey: "blockTab",
                icon: "#iconLayout",
                flat: true,
                children: [
                    {
                        id: "tabCategory",
                        labelKey: "tabGroup",
                        icon: "#iconLayout",
                        subGroups: [
                            // 页签块皮肤（NodeTabs）；单组直接平铺条目
                            { id: "tabStyle", labelKey: "tabGroup", icon: "#iconLayout", filter: (label, key) => typeof key === 'string' && key.endsWith('TabCard') }
                        ]
                    }
                ]
            },
        ];
    }

    getText(key, fallback) {
        return TEXT[key] || fallback;
    }





onunload() {
    // 清掉数据变更防抖定时器，避免卸载后还去读数据
    if (this._petalChangedTimer) {
        clearTimeout(this._petalChangedTimer);
        this._petalChangedTimer = null;
    }
    this.state.observer?.disconnect();
    this._restoreObserver?.disconnect();
    if (this._interval) clearInterval(this._interval);
    if (this._onDocContextmenu) {
        document.removeEventListener('contextmenu', this._onDocContextmenu, true);
        this._onDocContextmenu = null;
    }
    if (this._onDocGutterClick) {
        document.removeEventListener('click', this._onDocGutterClick, true);
        this._onDocGutterClick = null;
    }
    if (this._boundHandleTitleClick) {
        document.removeEventListener('click', this._boundHandleTitleClick);
    }
    this.attrsCache.clear();

    // 移除运行时注入的时间轴样式
    if (this._timelineStyle && this._timelineStyle.parentNode) {
        this._timelineStyle.parentNode.removeChild(this._timelineStyle);
        this._timelineStyle = null;
    }

    // 撤掉对外 API（只撤自己挂的那个，别误删别人的）
    if (this._decoApi && typeof window !== 'undefined'
        && window.siyuan && window.siyuan.deco === this._decoApi) {
        try { delete window.siyuan.deco; } catch (e) { window.siyuan.deco = undefined; }
        this._decoApi = null;
    }
}

    uninstall() { this.onunload(); }
};
