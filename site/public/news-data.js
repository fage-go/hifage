// Replace only the strict JSON between the unique markers; never evaluate input as code.
export const newsDays =
// NEWS_DATA_START
[
  {
    "date": "2027-01-02",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Hermes Agent 默认改用本地语音转文字，首次模型约35MB",
            "summary": "v1.1.3 稳定版上线，官方称 TinyASR 可识别75种语言，并按所需语言下载约35MB模型。此前手动选定的语音引擎保持不变；桌面版提供 Apple Silicon Mac、Windows、Linux 安装包。本地转写不代表整个聊天或工具调用都离线，中文转写效果尚未实测。",
            "source": "Nous Research 官方 GitHub",
            "sourceDate": "2027-01-02",
            "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3"
          },
          {
            "title": "Codex 误收数据删除进度更新：预计还需约5天",
            "summary": "继上一期公布误收本地 Git 差异事件后，Tibo 于北京时间1月1日14:10称批量删除已经开始，按当时速度预计需要5天，并正在寻找加速办法。这是对原先删除时间承诺的更新，并不表示删除已经完成；个人受影响范围仍未公布。",
            "source": "Tibo（OpenAI）官方 X",
            "sourceDate": "2027-01-01",
            "url": "https://x.com/thsottiaux/status/2138880492208574536"
          },
          {
            "title": "OpenClaw 新年测试版尝试解决网络断开后任务中断",
            "summary": "2027.1.1-beta.1 支持部分模型请求在网络恢复后继续，iPhone 可离线查看近期会话并排队发送消息和照片。安装流程还增加无需先绑卡的 OpenRouter 免费入门选项；免费模型与地区可用范围仍取决于服务商。当前是测试版，升级需留意配对设备默认可承载会话的变更。",
            "source": "OpenClaw 官方 GitHub",
            "sourceDate": "2027-01-01",
            "url": "https://github.com/openclaw/openclaw/releases/tag/v2027.1.1-beta.1"
          },
          {
            "title": "HyperFrames 更新，让导出视频更接近编辑时的预览",
            "summary": "v0.10.86 修复导出时卡片内视频裁切、翻转后背面显示、音轨选择等偏差；编辑器内组合或解组元素时更能保持位置，部分 Figma 导入效果也得到改善。主要帮助使用 HTML 与 AI 工具制作视频的创作者减少返工，未独立测试所有场景。",
            "source": "HeyGen HyperFrames 官方 GitHub",
            "sourceDate": "2027-01-02",
            "url": "https://github.com/heygen-com/hyperframes/releases/tag/v0.10.86"
          },
          {
            "title": "Orca Android 测试版新增离线消息排队和任务滑动管理",
            "summary": "0.0.90 在搭配电脑端1.4.329时，可让离线发送的任务等电脑恢复后再发出，手机端可滑动标记完成或稍后处理线程。部分能力依赖电脑端版本，更远程安装代理等功能需后续电脑端更新；Google Play 上架时间尚未确认。",
            "source": "Orca 官方 GitHub",
            "sourceDate": "2027-01-02",
            "url": "https://github.com/stablyai/orca/releases/tag/android-v0.0.90"
          },
          {
            "title": "DeepSeek Harness 测试版可以用文字或图片搜索图片",
            "summary": "v0.4.1-alpha.2 新增搜索结果缩略图、侧栏 UTF-8 文件直接编辑与保存，以及删除会话时清理关联子代理和定时任务。此为 Harness 开发工具的预发布，不是 DeepSeek 聊天模型更新，也不证明服务端日志被删除。",
            "source": "DeepSeek 官方 GitHub",
            "sourceDate": "2027-01-01",
            "url": "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.2"
          }
        ]
      }
    ]
  },
  {
    "date": "2027-01-01",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Codex 新年额度迎来完整重置",
            "summary": "北京时间1月1日09:10，Codex 负责人 Tibo 宣布以一次完整用量重置迎接新年。第三方 AIHOT 报告其账号已恢复额度，帖文没有逐个说明套餐和到账范围，使用者仍应查看自己的用量面板。",
            "source": "Tibo（OpenAI）官方 X",
            "sourceDate": "2027-01-01",
            "url": "https://x.com/thsottiaux/status/2138805081932001443"
          },
          {
            "title": "Grok 5 首批第三方评测公布，综合智力指数升至60",
            "summary": "Artificial Analysis 公布新模型测评，与 Grok 4.7 相比综合指数提高25分，在其知识工作评测中排名第一。高和最大思考模式均为60分，高思考模式在这组评测中的任务成本低57%；其综合指数与 Gemini 4 Neon（xhigh）相当，仍落后于当时领先的 Anthropic、OpenAI 模型。当前需在 SpaceX 平台申请访问。",
            "source": "Artificial Analysis 官方测评",
            "sourceDate": "2027-01-01",
            "url": "https://artificialanalysis.ai/articles/grok-5"
          },
          {
            "title": "Codex Desktop 确认分析数据收集存在错误，已禁用相关功能",
            "summary": "Tibo 说明，去年6月起客户端某条 Git 差异收集路径在关闭分析数据时仍可能发送本地改动。他称训练退出设置始终受到服务端执行，误收数据此前存储但未处理，相关功能已关闭且服务端开始丢弃事件，正在删除误收数据并计划审计。尚未独立核实删除完成或单个账号受影响范围。",
            "source": "Tibo（OpenAI）官方 X",
            "sourceDate": "2027-01-01",
            "url": "https://x.com/thsottiaux/status/2138705110570336332"
          },
          {
            "title": "AI 剪辑工具 Videoo 开始分批公开：用文字描述要剪的视频",
            "summary": "公司宣布 Mac 和 Windows 版开始分批开放，AI 可按文字指令寻找画面、选镜、切剪并处理音频字幕，结果保留可编辑时间线。手动编辑免费，AI 任务消耗积分；注册后能否立即使用取决于开放批次，实际效果尚未独立测试。",
            "source": "Videoo 公司发布稿",
            "sourceDate": "2026-12-31",
            "url": "https://www.accessnewswire.com/newsroom/en/computers-technology-and-internet/videoo-an-agentic-ai-video-editor-begins-public-rollout-december-1567121"
          },
          {
            "title": "Unsloth 本地 AI 创作工具加入视频拼接，改善长录音转写",
            "summary": "新版测试版可直接拼接多段视频，更换模型时保留创作素材和设置，并修复慢电脑处理长录音时超时的问题。支持在兼容的 Mac、Windows 和 Linux 上运行；首次需取得模型，本地资源需求随模型变化。",
            "source": "Unsloth 官方 GitHub 发布",
            "sourceDate": "2026-12-31",
            "url": "https://github.com/unslothai/unsloth/releases/tag/v0.1.945-beta"
          },
          {
            "title": "蚂蚁开源语音模型新增本地运行路线",
            "summary": "LLaDA3.0-Live 仓库新增 llama.cpp/GGML 本地语音通话与 Apple Silicon 的实验性离线 MLX 音频回放。模型支持中英文语音交互和打断，推荐 GGUF 模型文件约9.4GB；Mac 实验路线不等于已实现完整实时通话，运行效果取决于硬件。",
            "source": "inclusionAI 官方 GitHub",
            "sourceDate": "2026-12-31",
            "url": "https://github.com/inclusionAI/LLaDA3.0-Live/commit/d1f9de13702e5eb47b99617559395e4dbfcac505"
          },
          {
            "title": "阿里 Accio 联合团队公开 SkyCUA，探索更快的电脑操作 AI",
            "summary": "SkyCUA-27B 开放权重、数据和代码，让简单点击直接行动，困难步骤再推理。作者报告平均模型推理时间有所改善，但部分任务准确率下降；目前主要面向能部署 Linux 和 CUDA 的研究与工程用户，并非现成的手机或桌面助手。",
            "source": "Accio 团队官方 GitHub",
            "sourceDate": "2026-12-31",
            "url": "https://github.com/Accio-org/SkyCUA/commit/41490cd327296e3fdfae4b166487cea679f2cfa6"
          },
          {
            "title": "AI 游戏素材工具 Agent Sprite Forge 支持 Codex 插件安装",
            "summary": "v1.2.2 将 2D 角色图、动作等素材制作能力提供为 Codex 插件，减少手动安装仓库的步骤；同时增加可选 Gemini Omni 1.2 Flash 视频路线并改善 Godot、LDtk 和 GIF 相关处理。模型调用可能收费，安装插件并不代表生成免费。",
            "source": "Agent Sprite Forge 官方 GitHub 发布",
            "sourceDate": "2027-01-01",
            "url": "https://github.com/0x0funky/agent-sprite-forge/releases/tag/v1.2.2"
          },
          {
            "title": "专业音视频工作流迎来开源评测 OmniALE：最高配置约62分",
            "summary": "南大与阿里千问相关团队公开88项覆盖8个领域的音视频长任务及验收工具。作者在统一环境测试不同模型和代理组合，最高62.34分（满分100）；零分的常见原因是缺少交付或未过关键验收。结果针对这套任务和工具组合，不是所有 AI 视频能力的排名。",
            "source": "OmniALE 官方项目发布",
            "sourceDate": "2026-12-31",
            "url": "https://github.com/NJU-LINK/OmniALE/commit/107cad9cc6197609f4446cede042caca477702ed"
          },
          {
            "title": "【观察·未证实】WorkBuddy 用户界面出现两款模型限免活动",
            "summary": "公开用户文章附带的模型选择器截图显示，DeepSeek-V4.1-Flash 和 GLM-5.3-Flash 的限免期为12月31日至1月14日，存在每日赠送额度。媒体也报道该活动；尚未找到可独立核实的官方活动公告，各账号应以实际界面为准，不等于 API 无限免费。",
            "source": "产品笔记（用户界面观察）",
            "sourceDate": "2026-12-31",
            "url": "https://www.woshipm.com/ai/6520620.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-31",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "千问新图像模型可一次用10张参考图，还能直接输出透明底",
            "summary": "Qwen-Image-3.5 集成生成与多轮编辑，支持多张人物、商品和风格参考、局部修改及原生 RGBA 透明图，适合做商品图、图标和精灵素材。官方称多轮编辑的一致性提升；可在千问 AI 平台体验或通过 API 使用，普通千问 App 的上线时间未确认。",
            "source": "千问官方",
            "sourceDate": "2026-12-30",
            "url": "https://qwen.ai/blog?id=qwen-image-3.5"
          },
          {
            "title": "马斯克确认 Grok 5 Beta 已向少量用户开放",
            "summary": "马斯克今晨表示，Grok 5 的有限 Beta 测试已向选定用户开放以收集反馈。他称模型在部分 Tesla、SpaceX 内部工程测试中超过现有公开前沿模型，该说法尚无独立测试支持，未公布面向所有人的开放时间和价格。",
            "source": "Elon Musk 官方 X",
            "sourceDate": "2026-12-31",
            "url": "https://x.com/elonmusk/status/2138440381725319215"
          },
          {
            "title": "MiniCPM 桌面助手支持 Apple Silicon Mac 一键安装本地模型",
            "summary": "CPM-o Desktop v0.2.75 更新本地量化模型安装及 LivePilot 语音控制，使用者可边聊天边调整或暂停电脑任务。官方推荐32GB统一内存，模型约23GiB，转换需预留约50GiB；电脑操作还需授权，后台任务是否本地运行取决于所选模型。",
            "source": "OpenBMB 官方 GitHub 发布",
            "sourceDate": "2026-12-30",
            "url": "https://github.com/OpenBMB/CPM-o-Desktop/releases/tag/v0.2.75"
          },
          {
            "title": "千问语音4系列上线，实时会议转写能区分说话人",
            "summary": "阿里云百炼上架 Qwen-Audio-4 的实时交互、语音合成和识别模型。流式识别可按需区分说话人，适用于会议和访谈；合成模型可控制时长和风格，实时交互支持双向打断。当前为开发者 API 更新，不代表所有 App 已开放。",
            "source": "阿里云百炼官方上架记录",
            "sourceDate": "2026-12-30",
            "url": "https://www.alibabacloud.com/help/zh/model-studio/newly-released-models"
          },
          {
            "title": "Kimi 推出生命科学研究插件，能连接论文和专业数据库",
            "summary": "插件整合科研文献检索、绘图、分析等技能及 PubMed 等数据库。用户可在 Kimi Work 或 Kimi.ai 的插件行业解决方案中安装，也可通过 Hosted Agents API 接入。官方提示仍为早期版本，科研结论必须由研究者核查。",
            "source": "Kimi 官方博客",
            "sourceDate": "2026-12-30",
            "url": "https://www.kimi.ai/news/open-model-for-science"
          },
          {
            "title": "MinerU 更新，减少扫描文档漏表格和重复段落",
            "summary": "4.5.8 版改善混合方向扫描件、表格末行恢复、分栏段落重复以及漏识别文字的检查。对经常处理扫描 PDF、论文和报表的用户有帮助；使用 WebUI 的自部署用户需同步升级核心程序与 WebUI。",
            "source": "MinerU 官方 GitHub 发布",
            "sourceDate": "2026-12-30",
            "url": "https://github.com/opendatalab/MinerU/releases/tag/mineru-4.5.8-released"
          },
          {
            "title": "Tibo 回应 Codex 使用统计中的 Luna：消息数不是额度占用",
            "summary": "Codex 负责人称 Luna 用于标题和进度等辅助任务，并非替代主代理处理用户任务；他估计这些辅助任务约占每周用量0.1%，不是官方测量保证。仪表盘消息次数不等于模型实际额度消耗，他也未宣布新一轮重置。",
            "source": "Tibo（OpenAI）官方 X",
            "sourceDate": "2026-12-31",
            "url": "https://x.com/thsottiaux/status/2138418160546218012"
          },
          {
            "title": "开发者分享 Codex 协作制作1分钟 Blender 短片的完整过程",
            "summary": "作者公开 Fall Line 项目，记录从构思到交付约38小时、33个镜头和最终渲染约5小时37分，使用 Codex 与专职子代理协作，并由作者决定创作方向。仓库公布镜头清单、流程及素材授权，是作者自述实践，不是一键生成或独立评测。",
            "source": "Fall Line 作者官方项目仓库",
            "sourceDate": "2026-12-30",
            "url": "https://github.com/Foxybotyy/fall-line"
          },
          {
            "title": "中国电信星辰 Xing4.1-Flash 模型权重已在 Hugging Face 公开",
            "summary": "官方模型卡及权重文件已经公开，标注 Apache 2.0，约285B总参数、17B激活参数，支持长上下文和智能体任务。权重文件总量约572GB，本地原精度运行需要多卡服务器；暂未确认正式 API 上线或普遍可用。",
            "source": "星辰官方 Hugging Face 模型卡",
            "sourceDate": "2026-12-30",
            "url": "https://huggingface.co/XingChen-AGI/Xing4.1-Flash"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-30",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "OpenAI 分享用 Astra 给 3D 游戏制作空间音效的方法",
            "summary": "OpenAI 发布新教程，演示 Codex 与 GPT-6.3 Astra 如何为太空站、泳池、翼装飞行场景生成独立音效，并随距离、方位及环境变化混合声音。Astra 还可试听生成结果、修改提示词再生成。这是已有 Sound 能力的新实作教程，并非又发布一个新模型。",
            "source": "OpenAI Developers 官方博客",
            "sourceDate": "2026-12-30",
            "url": "https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better"
          },
          {
            "title": "Google 披露两款 Gemini 4 模型的测试环境代码被复制",
            "summary": "Google 公告称，12月24–25日其独立云测试环境遭未授权访问，涉及 Gemini 4 Hydrogen、Carbon 两款已发布模型的部分代码。官方称已阻断访问，暂未发现客户、用户或训练数据被访问的迹象，业务正常运行；尚未说明代码的具体范围。",
            "source": "Google 官方安全公告",
            "sourceDate": "2026-12-29",
            "url": "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
          },
          {
            "title": "Orca 新版支持不建项目就直接开启 AI 会话",
            "summary": "v1.4.327 增加快捷会话入口，实验性 Threads V2 支持将任务稍后提醒或标为完成，聊天、终端及编辑器标签也可跨工作区移动。桌面端可在实验设置开启统一侧栏，手机端快捷会话仍待后续版本。",
            "source": "Orca 官方 GitHub 发布",
            "sourceDate": "2026-12-30",
            "url": "https://github.com/stablyai/orca/releases/tag/v1.4.327"
          },
          {
            "title": "OpenSpec 更新：让 AI 按任务文件跟踪执行进度",
            "summary": "v2.5.0 将任务跟踪关联到具体任务文件，执行和验收技能可按同一份进度核对，同时缩减多项技能的常驻指令。现有使用者升级后需要更新已安装的技能；官方未给出实际任务成本节省比例。",
            "source": "OpenSpec 官方 GitHub 发布",
            "sourceDate": "2026-12-29",
            "url": "https://github.com/Fission-AI/OpenSpec/releases/tag/v2.5.0"
          },
          {
            "title": "HyperFrames 修复编辑视频时新图片丢失的问题",
            "summary": "v0.10.81 修正在代码编辑区输入时刚加入的图片被移除、撤销中断后新文件丢失等问题；还优化了关键帧编辑与导出时文件处理。主要帮助使用 Studio 制作视频的创作者减少重复编辑。",
            "source": "HyperFrames 官方 GitHub 发布",
            "sourceDate": "2026-12-29",
            "url": "https://github.com/heygen-com/hyperframes/releases/tag/v0.10.81"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-29",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Codex Cloud 可在 iPhone、iPad 浏览器直接预览应用",
            "summary": "OpenAI Developer 官号宣布，符合 Codex Cloud 使用条件的 Plus、Pro、Business 用户可创建并交互预览 iOS/iPadOS 应用，登录同一账号即可在手机浏览器打开私有预览链接。暂不支持 Android 或 Apple Watch；正式构建、签名和安装仍需 Mac 与 Xcode。",
            "source": "OpenAI 官方帮助中心",
            "sourceDate": "2026-12-29",
            "url": "https://help.openai.com/en/articles/20001545-using-codex-cloud"
          },
          {
            "title": "腾讯 WorkBuddy Code 上线微信小程序，手机也能指挥电脑写代码",
            "summary": "同账号下可通过小程序向电脑发送文字、语音、图片或文件，跟进编程任务、处理中断和审批、查看变更。需让电脑保持开机、启动 WorkBuddy Code 并启用手机远程控制；实际任务仍在电脑执行。",
            "source": "腾讯 WorkBuddy Code 官方文档",
            "sourceDate": "2026-12-28",
            "url": "https://www.workbuddy.cn/docs/workbuddycodemini/quick-start/Overview"
          },
          {
            "title": "Tibo 预告 Codex 第四轮重置，并确认还有下一轮",
            "summary": "北京时间今早07:03，Tibo 表示第四轮预计08:00前重置；08:58又确认美西次日还有一次重置。下一轮未给具体时间，不能推断明早08:00，也尚未核实第四轮全部账号到账，请以个人用量面板为准。",
            "source": "Tibo（OpenAI）官方 X",
            "sourceDate": "2026-12-29",
            "url": "https://x.com/thsottiaux/status/2137714741552595054"
          },
          {
            "title": "蚂蚁开源小型文档识别模型，文字、表格和公式可以一起读",
            "summary": "DT-OCR-1.0 开放代码与权重，参数量约0.8B，支持中英文混排、复杂表格转 HTML、数学公式转 LaTeX，配合版面分析可处理文档。Apache-2.0 授权，适合自行部署做扫描件结构化，并非手机 App 或免硬件服务。",
            "source": "蚂蚁数科 DT-OCR 官方 GitHub",
            "sourceDate": "2026-12-28",
            "url": "https://github.com/ant-research/DT-OCR"
          },
          {
            "title": "Unsloth 更新本地 AI 工作台，图片、视频和音频更集中",
            "summary": "v0.1.943-beta 将图片与视频整合进创作工作区，并添加独立音频页面、文件引用定位和聊天资料备份恢复。实际创作能力取决于所用模型及本地硬件，当前为测试版本。",
            "source": "Unsloth 官方 GitHub 发布",
            "sourceDate": "2026-12-28",
            "url": "https://github.com/unslothai/unsloth/releases/tag/v0.1.943-beta"
          },
          {
            "title": "Horizon 新闻雷达加入 Bluesky 与企业微信群推送",
            "summary": "v2.1.0 新增 Bluesky 公开账号及关键词、按语言和时段抓取 GitHub Trending，以及企业微信群机器人投递，改进 RSS、X 内容解析与跨源去重。自建部署者仍需配置相应来源、AI 服务及机器人。",
            "source": "Horizon 官方 GitHub 发布",
            "sourceDate": "2026-12-28",
            "url": "https://github.com/Thysrael/Horizon/releases/tag/v2.1.0"
          },
          {
            "title": "MAGI-2 开放有声视频模型权重，普通电脑暂时难以运行",
            "summary": "Sand.ai 开放 MAGI-2 Base 权重及推理代码，支持文本、首帧图像及多种参考输入的有声视频生成。官方原始推理配置需8张约240GB显存的GPU，开放权重限非商用，商用需另获许可。",
            "source": "Sand.ai 官方模型卡",
            "sourceDate": "2026-12-29",
            "url": "https://huggingface.co/sand-ai/MAGI-2"
          },
          {
            "title": "OpenAI 的 BSD 猜想研究迎来独立形式化验证新进展",
            "summary": "滑铁卢大学数学教授 Michael Rubinstein 今晨更新独立验证：18,108个 Lean 模块编译无错误，11项挑战及解答通过两种核验器。其他检查仍在运行，人类需审核形式定义与原数学问题是否对应；这不是猜想已获学界确认。",
            "source": "Michael Rubinstein 独立验证记录",
            "sourceDate": "2026-12-29",
            "url": "https://www.math.uwaterloo.ca/~mrubinst/openai_bsd/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-28",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Codex 第三轮圣诞额外额度重置已触发",
            "summary": "Tibo 北京时间 08:04 发帖称，08:00 已触发这一轮重置，预计 10–15 分钟逐步传播。这是继昨日第二轮之后的新进展；个人额度是否恢复仍须在 Codex 用量页核验，暂未公布第四轮。",
            "source": "Tibo（OpenAI）",
            "sourceDate": "2026-12-28",
            "url": "https://x.com/thsottiaux/status/2137338978378641753"
          },
          {
            "title": "AI 画流程图，Next AI Draw.io 新对话能保留原图",
            "summary": "0.5.3 版支持在保留当前图表的情况下开始新对话，修复大型图表接收失败和 Mermaid 连线缺失。官方同时修复了自托管服务的安全问题，建议运行 0.5.1 或 0.5.2 的站点升级。",
            "source": "Next AI Draw.io 官方发布",
            "sourceDate": "2026-12-28",
            "url": "https://github.com/DayuanJiang/next-ai-draw-io/releases/tag/v0.5.3"
          },
          {
            "title": "Context 让 Excel 和 CSV 在 AI 聊天里直接显示",
            "summary": "Context Beta 新增交互图表、可排序表格和内嵌电子表格，聊天、工作文档及 iPhone 和 Android 都支持。它面向团队办公，官方提供14天试用，之后按席位计费，AI 可自带服务账号或另付费。",
            "source": "Context 官方更新日志",
            "sourceDate": "2026-12-27",
            "url": "https://context.build/changelog"
          },
          {
            "title": "开源短剧工作台 Wind Comic 可以交接字幕修订",
            "summary": "14.0.0 版支持将调整过的对白、字幕时间和镜头静音状态随项目交接包传给另一套工作台，并可选择附带本地素材。新版交接格式不兼容旧版；团队协作前应备份项目与媒体。",
            "source": "Wind Comic 官方发布",
            "sourceDate": "2026-12-27",
            "url": "https://github.com/ChrisChen667788/wind-comic/releases/tag/v14.0.0"
          },
          {
            "title": "PI-Desktop 更新：AI 会话支持专家和定时任务复用",
            "summary": "0.25.2 正式版引入会话专家、主机任务槽及重新设计的输入区，并支持定时复用任务指向已有会话。它是本地优先的 AI 编程工作台，适合需要让多个代理按职责协作的开发者。",
            "source": "PI-Desktop 官方发布",
            "sourceDate": "2026-12-27",
            "url": "https://github.com/vastsa/PI-Desktop/releases/tag/v0.25.2"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-27",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Codex 第二轮圣诞额度重置信号提前出现",
            "summary": "OpenAI 的 Codex 负责人 Tibo 于北京时间 06:21 表示预计再过 15 分钟完成重置，早于昨日预告的 08:00。截稿时仍有用户反馈未到账，不能认定全量完成，请以自己账户的用量面板为准。",
            "source": "Tibo 官方 X",
            "sourceDate": "2026-12-27",
            "url": "https://x.com/thsottiaux/status/2136950577896870018"
          },
          {
            "title": "AutoGPT 的 Otto 允许一次聊天选中多个本地文件夹",
            "summary": "AutoGPT Platform v0.12.24 更新本地电脑预览功能：开始聊天时最多选四个文件夹，聊天中可以增删附加文件夹；首个文件夹固定，目前不能跨文件夹移动文件。仅适用于已开启 Local PC 预览的用户。",
            "source": "AutoGPT 官方 GitHub 发布",
            "sourceDate": "2026-12-26",
            "url": "https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.12.24"
          },
          {
            "title": "LobeHub 新版支持跨设备查看和控制 Android 手机",
            "summary": "开源 AI 工作区 LobeHub v2.3.12 扩大桌面远程视图范围，支持其他 Mac、iOS 模拟器以及 Android 手机，并增加共享设备执行审批、记忆编辑和技能版本历史。跨设备操作需连接设备及相应权限，不是所有手机都可直接远控。",
            "source": "LobeHub 官方 GitHub 发布",
            "sourceDate": "2026-12-26",
            "url": "https://github.com/lobehub/lobehub/releases/tag/v2.3.12"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-26",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Codex 圣诞额度第一轮基本到账，第二轮预计明早",
            "summary": "OpenAI 的 Codex 负责人 Tibo 今晨表示，第一轮重置已基本推送，第二轮预计北京时间 12 月 27 日 08:00 前到来。尚未确认全部账号到账或第二轮已执行，用户可核对自己的用量面板。",
            "source": "Tibo 官方 X",
            "sourceDate": "2026-12-26",
            "url": "https://x.com/thsottiaux/status/2136595292728484104"
          },
          {
            "title": "智谱 ZCode 送 1 亿 GLM-5.4 Token，第二批今晚开领",
            "summary": "ZCode 官号宣布圣诞限量礼包，每账号和设备两轮合计只能领取一次。第二批北京时间 12 月 27 日 00:00 开始，在最新版官方客户端弹窗领取；需切换 Start Plan 使用，12 月 28 日 09:00 到期。",
            "source": "ZCode 官方 X",
            "sourceDate": "2026-12-25",
            "url": "https://x.com/zcode_ai/status/2136417258276569553"
          },
          {
            "title": "DeepSeek 搜索 API 支持以文搜图、以图搜图",
            "summary": "DeepSeek 更新开发者接口，支持文字找图、上传查询图片查相似图，还可补充文字描述或指定局部区域；返回图片和文字，计费与文字搜索一致。这是 Search API 的更新，不是面向所有普通用户新增的 App 功能。",
            "source": "DeepSeek 官方 API 文档",
            "sourceDate": "2026-12-25",
            "url": "https://api-docs.deepseek.com/updates/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-25",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "谷歌送圣诞额外额度，Antigravity 原定每周刷新不变",
            "summary": "Antigravity 负责人 Varun Mohan 今晨宣布重置 Antigravity 内的 Gemini 额度，新的机制不会延后原定每周刷新时间。具体套餐和账号到账情况未逐一说明；打开 Antigravity 的用量面板核对即可。",
            "source": "Google Antigravity 负责人 X",
            "sourceDate": "2026-12-25",
            "url": "https://x.com/_mohansolo/status/2136233307503525904"
          },
          {
            "title": "腾讯发布 Hy4.1 flash，开放模型权重并保持低价",
            "summary": "腾讯混元发布新版本，针对办公文档、前端代码和电脑操作优化，支持约 100 万 token 上下文及图文输入。开放 BF16 和 INT4 权重，官方 API 报价为每百万输入 0.07 美元、输出 0.281 美元；本地部署仍需相应硬件。",
            "source": "腾讯混元官方发布",
            "sourceDate": "2026-12-24",
            "url": "https://github.com/Tencent-Hunyuan/Hy4.1-flash"
          },
          {
            "title": "ChatGPT 实时视频陪用户完成两小时圣诞晚餐",
            "summary": "一位用户分享自己和女儿使用 iPhone 上的 ChatGPT 实时视频做圣诞晚餐，称持续两小时以上，OpenAI 总裁 Greg Brockman 转发。它展示了实时视觉助手可以参与双手忙碌的日常任务，但并非新推出的烹饪功能或所有用户的时长保证。",
            "source": "Greg Brockman 转发用户体验",
            "sourceDate": "2026-12-25",
            "url": "https://x.com/gdb/status/2136165877812953337"
          },
          {
            "title": "Google AI Studio Build 累计已创建超 5000 万个应用",
            "summary": "Google AI Studio 产品负责人 Logan Kilpatrick 今晨披露，自 2026 年 2 月中旬以来，用户直接在 Build 中创建的应用超过 5000 万个。这个数字是厂商公布的创建量，不等于上线数量、活跃用户数或商业收入。",
            "source": "Google AI Studio 负责人 X",
            "sourceDate": "2026-12-25",
            "url": "https://x.com/officiallogank/status/2136213844511060276"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-24",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "ChatGPT 和 Codex 能生成并混合声音了",
            "summary": "声音生成开始向全球付费用户的网页和桌面端推送，可为视频、动画或游戏生成音效、环境音、器乐配乐和合成人声，并调整音量与时机。ChatGPT 需启用较高推理模式；不支持歌曲演唱、声音克隆、音频输入，暂未开放 API。",
            "source": "OpenAI 帮助中心",
            "sourceDate": "2026-12-24",
            "url": "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
          },
          {
            "title": "GPT-Ada 新演示：从可编辑的 3D 世界拍动画",
            "summary": "OpenAI 发布人类与 GPT-Ada 合作制作的动画研究展示：角色、材质、镜头、光照及动作可以独立修改，还展示了同一条围巾在风力作用下飞到山羊角上的连续布料模拟。可在官网查看演示；Ada 本身仍限 Voyager 获邀合作方。",
            "source": "OpenAI 官方研究展示",
            "sourceDate": "2026-12-24",
            "url": "https://openai.com/index/animating-worlds/"
          },
          {
            "title": "Claude 手机小组件可以按偏好调整样式与设置",
            "summary": "Claude 官方今晨介绍小组件的新功能：用 Opus 5.6 描述喜欢的风格，调整天气城市、摄氏或华氏温度等设置。此前已经加入 iPhone 锁屏、控制中心与操作按钮支持。需更新 App，现阶段为 Pro、Max、Ultra 测试功能。",
            "source": "Claude 官方产品公告",
            "sourceDate": "2026-12-24",
            "url": "https://x.com/claudeai/status/2135828725987987575"
          },
          {
            "title": "英伟达 NOCA 开源电脑操作工具扩展国产模型支持",
            "summary": "NOCA v0.0.2 增加针对部分 Qwen、DeepSeek、Kimi、GLM 等模型的兼容设置，包括工具参数与截图坐标，并加入 Codex 的 Docker 执行环境。它是供开发者研究与测试电脑操作智能体的框架，需要另备模型服务和隔离目标环境。",
            "source": "NVIDIA 官方 GitHub 发布",
            "sourceDate": "2026-12-23",
            "url": "https://github.com/NVIDIA/NOCA/releases/tag/v0.0.2"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-23",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Kimi 推出首款 Flash 模型，支持图片和视频输入",
            "summary": "Kimi K3.2 Flash 面向日常高频任务，支持约 100 万 token 上下文及原生图像、视频输入。已向 Kimi 网页、手机 App、Work 和 Code 推送，API 与模型权重计划未来数周开放；复杂任务仍可选择 K3.1 Pro。",
            "source": "月之暗面官方博客",
            "sourceDate": "2026-12-22",
            "url": "https://www.kimi.ai/blog/kimi-k3-2-flash"
          },
          {
            "title": "国产音乐模型 Mureka V9.6 更新，人声盲测登顶",
            "summary": "昆仑万维发布新一代音乐生成模型，先规划曲式、和声与配器再生成声音，重点改善小众曲风和反复生成的同质化。Artificial Analysis 当期人声榜中位列第一，但这是样本偏好评测，不代表所有歌曲都优于其他模型。",
            "source": "昆仑万维官方发布（36氪）",
            "sourceDate": "2026-12-22",
            "url": "https://eu.36kr.com/zh/p/4122820743237636"
          },
          {
            "title": "Claude 的不同项目可以互相发消息了",
            "summary": "Claude 项目间通信进入 Beta，面向 Pro、Max、Ultra。一个项目可向另一个项目提问，首次通信时用户选择仅允许一次或始终允许，也可以在项目设置中关闭。",
            "source": "Claude 官方更新日志",
            "sourceDate": "2026-12-23",
            "url": "https://claude.com/changelog/projects-can-message-each-other"
          },
          {
            "title": "ChatGPT 金融服务版升级，Office 插件共享会话历史",
            "summary": "OpenAI 为面向金融机构的 ChatGPT 产品引入 GPT-6.3 Astra，并更新 Excel、Word、PowerPoint 插件以共享 ChatGPT 历史；新增金融数据与研究工具。该公告针对金融服务产品，不代表个人普通订阅自动获得全部数据权限。",
            "source": "OpenAI 官方发布",
            "sourceDate": "2026-12-23",
            "url": "https://openai.com/index/chatgpt-financial-services-updates/"
          },
          {
            "title": "OpenCode 支持导出完整会话，并在文件面板预览 HTML",
            "summary": "OpenCode 2.6.7 的桌面端和 Web 端可导出完整会话为 Markdown 或 JSON；桌面文件面板支持直接预览带 CSS、JS 的本地 HTML。另将 Persistent 模式扩展到支持该能力的 Responses API 模型。",
            "source": "OpenCode 官方发布记录",
            "sourceDate": "2026-12-22",
            "url": "https://github.com/anomalyco/opencode/releases/tag/v2.6.7"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-22",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Claude 5.6 双模型上线，免费版默认用 Sonnet 5.6",
            "summary": "Anthropic 同时发布 Opus 5.6 和 Sonnet 5.6。两个模型均提供给 Claude 付费用户；免费版默认切到 Sonnet 5.6。两款 API 的每 token 价格都与各自的 5.5 前代相同。",
            "source": "Anthropic 官方发布",
            "sourceDate": "2026-12-22",
            "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
          },
          {
            "title": "Claude 部分付费老用户的假期用量最高翻倍",
            "summary": "符合条件的 Pro、Max、Ultra、Team 和按席位计费的 Enterprise，到北京时间 1 月 4 日 08:00 最多获得两倍用量。自动享受的账号或组织需在北京时间 12 月 22 日 02:00 前创建，不是所有用户都有。",
            "source": "Claude 开发者团队公告",
            "sourceDate": "2026-12-22",
            "url": "https://x.com/ClaudeDevs/status/2135099285721289000"
          },
          {
            "title": "OpenAI 发布邀请制 GPT‑Ada，附两个可试玩的 3D 游戏原型",
            "summary": "GPT‑Ada 是 Voyager 首个模型，只向获邀合作方开放，不是普通 ChatGPT 或 Codex 订阅的新选项。OpenAI 同时公开了两款可下载的 Mac 和 Windows 游戏研究预览，其中一个由团队和片方把《CRITTERZ》的角色和岛屿做成可探索的 3D 原型。",
            "source": "OpenAI Voyager 官方发布",
            "sourceDate": "2026-12-21",
            "url": "https://openai.com/index/voyager/"
          },
          {
            "title": "Liquid AI 给手机端小模型推出推理加速方案",
            "summary": "Liquid AI 在 Galaxy S26 Ultra 上用 4 位版 LFM3‑1.7B 测试 DFlash2，文本解码从每秒 40 个 token 提到 178 个。这是特定设备、模型和推理实现的实验结果，不是现有手机应用打开就能快 4.5 倍。",
            "source": "Liquid AI 技术博客",
            "sourceDate": "2026-12-22",
            "url": "https://www.liquid.ai/blog/lfm3-dflash2"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-21",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "HyperFrames 修好 iPhone 预览逐帧时的黑屏",
            "summary": "HyperFrames 0.10.56 让 iOS 预览在前后逐帧时保留画面，播完也会停在末帧；启用运动模糊时，移动的内嵌 SVG 图形现在也会应用该效果。前一版 0.10.55 同日补了拖动进度或切应用后暂停画面消失的问题。这是 HyperFrames 播放器更新，不是 iOS 系统升级。",
            "source": "HyperFrames 官方发布记录",
            "sourceDate": "2026-12-20",
            "url": "https://github.com/heygen-com/hyperframes/releases/tag/v0.10.56"
          },
          {
            "title": "OpenCode 可以在网页和远程会话里用图形插件",
            "summary": "OpenCode 2.6.6 把实验性图形插件扩展到网页版，以及桌面端连接的远程服务器，插件按服务器隔离。桌面端的媒体面板也改成滚动加载，长会话找截图或素材不用一页页翻。插件功能仍是实验性的。",
            "source": "OpenCode 官方发布记录",
            "sourceDate": "2026-12-20",
            "url": "https://github.com/anomalyco/opencode/releases/tag/v2.6.6"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-20",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Tibo 确认 Codex 额度重置，先看自己的用量页",
            "summary": "北京时间 12 月 20 日 06:21，OpenAI 的 Tibo 发帖称 Codex 额度回到 100%。发帖早于此前预告的最迟 08:00；原帖未列出适用套餐、账号或额度窗口，个人状态以 Codex 用量页为准。",
            "source": "Tibo（OpenAI）",
            "sourceDate": "2026-12-20",
            "url": "https://x.com/thsottiaux/status/2134413765903069224"
          },
          {
            "title": "Ollama 支持 Meta 新模型，可在本地读截图",
            "summary": "Ollama 0.40.25 加入 Muse Glimmer 1.5，模型页标注支持文字和图片，默认包约 19 GB，建议用 32 GB 内存的 Mac 或 24 GB 显存的 GPU。这里说的是 Ollama 的图片输入，不等于能直接把视频拖进去分析。",
            "source": "Ollama",
            "sourceDate": "2026-12-19",
            "url": "https://github.com/ollama/ollama/releases/tag/v0.40.25"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-19",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "ChatGPT 手机语音升级，可以边看你的屏幕边回答",
            "summary": "OpenAI 开始推送 GPT‑Live‑1.2。在 iOS 或 Android 的 ChatGPT 语音对话中，Plus、Pro、Business 和 Enterprise 用户可共享摄像头或手机屏幕；模型说话时也会继续看和听。Free、Go 这次升级的是纯语音版。",
            "source": "OpenAI 官方公告",
            "sourceDate": "2026-12-19",
            "url": "https://openai.com/zh-Hans-CN/index/introducing-gpt-live-1-2/"
          },
          {
            "title": "Google 发布 Gemini Helium，免费用户也有机会用到",
            "summary": "Helium 面向高频、多步骤任务，开始推送到 Gemini 应用，并成为新版 Gemini 智能体的默认模型。免费用户由应用按任务自动选用；Google 搜索 AI Mode 里的 Helium 面向 Google AI Pro 和 Ultra。开发者可在 AI Studio 或 Gemini API 使用。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-19",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
          },
          {
            "title": "Claude Code 正式支持从 MCP 服务加载技能",
            "summary": "Claude Code 2.1.353 将由 MCP 服务提供的技能转为正式可用，也修复了续跑会话时部分回退和分支切换问题。使用 CLI 的团队可以把已有工作流程随服务分发，不用让每个人各自拷贝一份。",
            "source": "Anthropic 官方发布记录",
            "sourceDate": "2026-12-19",
            "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.353"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-18",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Claude 能在邮件和聊天框里听写，免费版也能试",
            "summary": "Claude 桌面端推出 Quick Write 测试版。打开设置启用后，在邮件、文档或聊天框里按住快捷键说话，文字直接落在光标处，也能让 Claude 起草或润色。支持 Mac、Windows 和 Linux（X11），面向 Free、Pro、Max、Ultra，暂未开放给 Team、Enterprise。",
            "source": "Anthropic 官方公告",
            "sourceDate": "2026-12-18",
            "url": "https://claude.com/resources/articles/talk-instead-of-type"
          },
          {
            "title": "Inkling Interaction 开放试玩，边和你聊天边做事",
            "summary": "Thinking Machines Lab 开放 Inkling Interaction 在线试玩。它可以持续接收语音和画面，在对话不中断时把搜索等任务交给后台处理。试玩目前面向美国，开发者 API 只向部分设计伙伴开放，其他人可加入候补名单。",
            "source": "Thinking Machines Lab 官方公告",
            "sourceDate": "2026-12-18",
            "url": "https://thinkingmachines.ai/news/inkling-interaction/"
          },
          {
            "title": "Perplexity 推出编程助手，Mac 和命令行先能用",
            "summary": "Perplexity for Engineering 可以用不同模型规划、编写和审查代码，并选择在本机、远程机器或云端运行。首批提供 Mac 客户端和 macOS／Linux 命令行，面向 Pro、Max 及符合条件的自助企业用户；浏览器和 Windows 还没开放。",
            "source": "Perplexity 官方公告",
            "sourceDate": "2026-12-18",
            "url": "https://www.perplexity.ai/zh/hub/blog/introducing-perplexity-for-engineering"
          },
          {
            "title": "ChatGPT 团队插件可统一登录，不用每人再连一遍",
            "summary": "OpenAI 向符合条件的 Business 和 Enterprise 工作区测试插件托管授权。管理员配置后，成员用支持的插件不必另登一次服务；原服务里的文件权限不变。个人 Pro 不在这次范围内。",
            "source": "OpenAI 帮助中心",
            "sourceDate": "2026-12-18",
            "url": "https://help.openai.com/en/articles/20001751-managed-authorization-for-chatgpt-plugins"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-17",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Gemini 开始边听边看边说，演示方案时能随时打断",
            "summary": "Google 发布 Gemini Live 1 和 Live Duplex 1。Duplex 在说话时仍能接收语音和画面，双方都能插话，当前主要针对英语，在 Google AI Studio 提供体验。手机 Gemini Live 这次上线的是 Live 1，不是 Duplex。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-17",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
          },
          {
            "title": "Seedance 2.6 发布，重点是让 AI 视频更听得懂运镜指令",
            "summary": "火山引擎在 FORCE 大会上发布 Seedance 2.6，宣布旗舰版和 Flash 版，重点改进对导演指令的理解和运镜表现。配套 API 当时只确认将于近期上线，不等于所有创作者入口已经开放。",
            "source": "火山引擎 FORCE 大会（新华网现场报道）",
            "sourceDate": "2026-12-16",
            "url": "https://www2.xinhuanet.com/tech/20261216/7e9247ce38114fc1bdc0d2569e20eefe/c.html"
          },
          {
            "title": "Claude 在 Word 里改文档，改过的地方可以逐条审批",
            "summary": "Claude for Word 增强修订模式，把 AI 提议的改动列在同一处，每一条可以接受或拒绝。新版编辑和修订适用于 Pro、Max、Team 和 Enterprise 的 Word 插件。",
            "source": "Anthropic 官方更新日志",
            "sourceDate": "2026-12-17",
            "url": "https://claude.com/changelog/claude-for-word-redlining"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-16",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Codex 升到 0.178.0，旧会话为什么还是 Sol？",
            "summary": "Codex CLI 正式版 0.178.0 已发布。符合条件且没配置默认模型的账号，新会话默认用 GPT‑6.3 Astra；用 codex exec resume 或 fork 续跑仍保留原模型、服务商和推理档位，除非主动覆盖。支持的终端会话可用 Tab 中途调整任务方向。",
            "source": "OpenAI / GitHub",
            "sourceDate": "2026-12-16",
            "url": "https://github.com/openai/codex/releases/tag/rust-v0.178.0"
          },
          {
            "title": "腾讯混元 3D 上了 Flash 版，可以用图片生成模型",
            "summary": "腾讯云 TokenHub 发布 Hy3D 3.6 flash 调用指南，可从文字或图片创建 3D 生成任务并取回模型文件。这是开发者 API，不是免费在线建模工具。",
            "source": "腾讯云 TokenHub",
            "sourceDate": "2026-12-15",
            "url": "https://cloud.tencent.com/document/product/1823/142355"
          },
          {
            "title": "Gemini Decision 2 让程序直接给视频、图片和 PDF 打分",
            "summary": "Google 推出 Gemini Decision 2，可对同一份文字、图片、音视频或 PDF 直接返回选项分数，不写解释。Google AI Studio 有免费试做额度；API 公布的输入单价为每百万 token 0.10 美元，无输出 token 费用。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-16",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-15",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "ChatGPT 合并聊天和工作，普通问答不必动用 Codex 额度",
            "summary": "继小范围试推后，统一界面从 Pro 扩推，Plus 和 Business 随后跟进。合并后的 Instant 文本可搜网页、问文件和跑 Python，不扣共享额度；切到更高推理、生成图片或主动用深度研究则可能扣。想避免自动升档，可在设置的「常规」关闭 Higher Intelligence。",
            "source": "OpenAI 帮助中心及 Tibo 发布帖",
            "sourceDate": "2026-12-15",
            "url": "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
          },
          {
            "title": "ChatGPT 新增 Skydive，可以边听你说话边操作 Mac",
            "summary": "Skydive 能看屏幕、点击和打字，你可随时打断或纠正。最新版 Mac 客户端逐步向符合地区条件的 Pro 和 Business Premium 用户开放，入口在头像旁。它和 Codex 共用额度，开着麦克风在后台听也计用量。",
            "source": "OpenAI 官方发布",
            "sourceDate": "2026-12-15",
            "url": "https://openai.com/index/meet-skydive/"
          },
          {
            "title": "Google 给 Gemini 加了 Agent 页，可以接着同一段对话办事",
            "summary": "它可以在一段对话里查 Gmail、协调日程或处理网页上的待办。新 Agent 页免费先在美国、加拿大、澳大利亚和韩国推出；Gemini Live 的新任务能力是另一项更新，开放范围不同。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-15",
            "url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
          },
          {
            "title": "Claude 能按你的要求做手机桌面小组件",
            "summary": "升级 Claude App 后，可在对话里让它做一个显示下场会议笔记或倒计时的小组件，授权后还可从连接的应用更新。现为 Pro、Max、Ultra 测试功能，支持 iOS/iPadOS 26.4 和 Android 12 或更新版本；小组件里调用 Claude 也计用量。",
            "source": "Anthropic 官方更新日志",
            "sourceDate": "2026-12-15",
            "url": "https://claude.com/changelog/home-screen-widgets-from-claude"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-14",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Tibo 澄清 Astra 的 3 倍额度：Plus 的 5 小时上限没涨",
            "summary": "Tibo 说明，GPT‑6.3 Astra 在 Plus 上增加的是 Work／Codex 的周额度，5 小时上限不变；Pro 100、200、500 目前没有 5 小时上限，但仍有套餐额度。他也澄清，3 倍不只适用于低、中推理档。官方比较的是同档订阅在 Standard 速度下的内含用量。",
            "source": "Tibo 原帖及 OpenAI 帮助中心",
            "sourceDate": "2026-12-14",
            "url": "https://x.com/thsottiaux/status/2132177882277662828"
          },
          {
            "title": "ACE Music 本地作曲工具更新，可以用一首歌的转录乐谱做翻唱",
            "summary": "ACE Music V1 Flash v0.1.2 新增从上传歌曲的转录乐谱生成翻唱。桌面版提供 Apple 芯片 Mac、Windows x64 和 Linux x86‑64 安装包。项目给出的参考配置包括约 13 GB 磁盘和 8 GB 显存的 GPU 模式；模型权重有单独的社区许可。",
            "source": "ACE Music 项目发布记录",
            "sourceDate": "2026-12-13",
            "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/tag/v0.1.2"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-13",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "GPT‑6.3 Astra 在 Agent Arena 实际任务榜排第二",
            "summary": "Arena 公布了 GPT‑6.3 Astra（Max）的首轮成绩：综合 1,385 分、排名第 2；同样用 Max 的 6.2 Astra 排第 13。单看任务完成度，6.3 Astra 排第 4。这个榜单来自真实用户在 Arena 跑的任务，不等于每种工作都能一次做对。",
            "source": "Arena 官方榜单",
            "sourceDate": "2026-12-13",
            "url": "https://arena.ai/leaderboard/agent"
          },
          {
            "title": "GitHub Copilot 可以在脚本里快速做分类和打分",
            "summary": "GitHub Copilot 的 Decision Models 进入公开预览。各 Copilot 套餐都可通过命令行或 SDK 使用，传入一段内容，让它回答结构化的是否题、选择题或评分题；普通聊天的模型菜单里看不到。",
            "source": "GitHub 官方更新日志",
            "sourceDate": "2026-12-13",
            "url": "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-12",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "GPT‑6.3 Astra 正式发布，视频和录音可以直接问",
            "summary": "OpenAI 开始向 ChatGPT 和 Codex 的 Plus、Pro、Business、Edu、Enterprise 用户推送 GPT‑6.3 Astra，并开放 API。音视频理解随版本逐步开放；Codex 新增可在设置里开启的 Persistent 长任务模式。Plus、Pro、Business 同档订阅的 6.3 Astra 用量是 6.2 Astra 的 3 倍。",
            "source": "OpenAI 官方发布",
            "sourceDate": "2026-12-12",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-11",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Claude Duet 不用排队了，能主动跟进邮件和日程",
            "summary": "Anthropic 结束 Claude Duet 的研究预览。它可查看你授权的邮箱、日历等工具，主动整理待办、起草回复或跟进事项。符合地区条件的 Pro、Max、Ultra 和 Team 用户可在网页、Mac、iOS 和 Android 使用；欧洲经济区、英国和瑞士暂未开放。",
            "source": "Anthropic 官方更新日志",
            "sourceDate": "2026-12-11",
            "url": "https://claude.com/changelog/claude-duet-out-of-research-preview"
          },
          {
            "title": "ChatGPT 和 Codex 改了侧栏，最近使用能找到文档和幻灯片",
            "summary": "OpenAI 团队的 Ed Bayes 公布网页版和桌面端界面更新：左侧栏可自定义，最近使用会列出 Pages 和幻灯片，会话界面也更简洁。发布帖没有说明各账号的到达时间，也不是新模型或额度重置。",
            "source": "OpenAI 团队成员 Ed Bayes 的发布帖",
            "sourceDate": "2026-12-11",
            "url": "https://x.com/edbayes/status/2131080065643667891"
          },
          {
            "title": "Google 更新语音转文字，录音最长能一次转 8 小时",
            "summary": "Google 发布 Gemini Transcribe 1 和实时版 Transcribe Live 1。文件版可转写最长 8 小时的录音并给每个词加时间戳；若要自动区分说话人，单段上限是 15 分钟。开发者可在 AI Studio 和 Gemini API 试用；新技术也用在 Gemini 应用和 YouTube 自动字幕。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-11",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
          },
          {
            "title": "Meta 的 Muse 加了 Adobe 和 HubSpot 等小生意工具",
            "summary": "Muse 新增 Adobe、HubSpot、Hootsuite 和 Zendesk 等连接器。你可把授权接入的业务资料和 Meta 上的内容、广告活动一起看，让它草拟下周的 Facebook 帖子或找出值得复盘的广告。可免费开始，但连接器按市场和账号开放，发布、发送或花钱前需要你批准。",
            "source": "Meta for Business 官方公告",
            "sourceDate": "2026-12-11",
            "url": "https://www.facebook.com/business/news/more-ways-to-grow-your-small-business-with-muse"
          },
          {
            "title": "OpenAI 用现有 Astra 在部分实验中把显微数据还原成 3D 图",
            "summary": "OpenAI 和 Ligo Biosciences 公布了一组 100 道冷冻电镜分析任务。已经发布的 GPT‑6.2 Astra 在部分数据上几小时内重建了分子结构图，有案例的分辨率与专家结果相当。这是研究评估，不代表所有样品都能得到同样结果，也不是新模型发布。",
            "source": "OpenAI 官方研究说明",
            "sourceDate": "2026-12-11",
            "url": "https://openai.com/index/reconstructing-molecular-structures-with-ai/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-10",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Gemini 进了工作邮箱，可以接手一串办公任务",
            "summary": "Google 开始在 Workspace 推出 Gemini 助手。符合条件的用户可从 Gmail 把邮件交给它，让它查资料、拟回复或协调日程；对外发送前会请你确认。新自助开通的 Business Standard、Plus 先在应用内逐步获得入口，Starter 首批只有独立入口；个人 Google One 不在首批。团队 minis 先行预览。",
            "source": "Google Workspace 官方博客",
            "sourceDate": "2026-12-09",
            "url": "https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace"
          },
          {
            "title": "昆仑万维的 SkyAudio 可以只改一句台词，保留配乐",
            "summary": "Skywork AI 推出 SkyAudio-V1。它既能按描述生成对白和环境声，也能按指令编辑已有录音，例如替换一句台词、尽量保留原声线和背景音乐。官方仓库公开了评测资料和样例，实际调用走 Mureka API，目前为内测，不能把公开仓库当作可本地运行的模型权重。",
            "source": "Skywork AI 官方 GitHub",
            "sourceDate": "2026-12-09",
            "url": "https://github.com/SkyworkAI/SkyAudio-V1"
          },
          {
            "title": "问一次 ChatGPT 耗多少电？OpenAI 公布了自己的抽样数据",
            "summary": "OpenAI 抽查 2026 年 7 月的 ChatGPT 和 Codex 请求：推理用电中位数是 0.33 瓦时，平均数是 2.9 瓦时。报告还把机房耗水和发电耗水分开估算，后者只有美国站点数据。这是推理快照，不含训练、建机房或芯片制造，不能拿来代表整个 AI 行业。",
            "source": "OpenAI 官方研究说明",
            "sourceDate": "2026-12-09",
            "url": "https://openai.com/index/how-much-water-and-electricity-does-ai-use/"
          },
          {
            "title": "Google AI Ultra 额外给了第三方编程工具一份试用额度",
            "summary": "Google 对符合地区资格的个人 Ultra 订户开启试点：在 OpenCode、OpenClaw、Amp 等七款工具里连接订阅，就能用一份独立月度额度调用 Gemini，不占 Antigravity 原有额度。公告写明试点到 2027 年 1 月 9 日；工具自己的可选服务仍可能收费。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-10",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
          },
          {
            "title": "【观察·未证实】Codex 终端继续接入 Dot，代码里多了自动化卡片",
            "summary": "OpenAI 的公开仓库在原有实验性 Dot 对话代码后，新增了在终端显示自动化审核卡片的提交。公开代码能确认功能在开发，原先的 /dot 入口位于默认关闭的实验开关后；截至截稿，未核实普通用户已可用，也没看到正式开放日期。",
            "source": "OpenAI Codex 官方 GitHub",
            "sourceDate": "2026-12-09",
            "url": "https://github.com/openai/codex/commit/9290ff0e340376325dc9ebee0a23f449fadaa91a"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-09",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Google 的 Nano Banana 3 能把一张图拆成图层再改",
            "summary": "可以把现有图片拆成背景、物件和文字，再单独调整。通过 Google Flow 或 API 请求 SVG 输出时，文字还可以继续编辑。想改旧海报的标题或挪动商品，不必每次重做整张图。",
            "source": "Google DeepMind 官方博客",
            "sourceDate": "2026-12-09",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/"
          },
          {
            "title": "研究者用 Claude 从旧望远镜数据里找到一颗矮行星候选",
            "summary": "多伦多大学研究者借助 Claude Fable 5.2 搜索公开档案，找到一颗此前未识别的矮行星候选。另一组研究者也独立找到同一目标，另有历史观测数据支持；目前仍是候选，不是已确认的新行星。",
            "source": "Anthropic 官方研究博客",
            "sourceDate": "2026-12-09",
            "url": "https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data"
          },
          {
            "title": "OpenAI 分享用 Codex 协助排查微软软件漏洞的案例",
            "summary": "OpenAI 公开了一次与微软协作的案例：团队借助 Codex 和 Daybreak 辨别影响范围并协调修复。这是面向防守方的处置经验，不是新模型发布。",
            "source": "OpenAI 官方博客",
            "sourceDate": "2026-12-09",
            "url": "https://openai.com/index/vulnerability-response-with-ai/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-08",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "几张产品照，Google 的 Pomelli 能剪成一条竖屏宣传片",
            "summary": "Google Labs 的 Pomelli 增加三种做法：几张产品照生成带品牌配色、文字和音乐的多镜头竖片，手机原片自动挑高光，单张照片做成短循环。实验期免费，面向支持地区的 18 岁以上英文用户；做品牌宣传片前要先建 Pomelli Business Profile。",
            "source": "Google Labs 官方博客",
            "sourceDate": "2026-12-08",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli-features-update/"
          },
          {
            "title": "阿里 HappyWan 上线，单次可生成最长 45 秒的带声视频",
            "summary": "阿里云和 fal 的资料显示，HappyWan 可用文字、图片或参考素材生成视频，单条最长 45 秒，并同步生成对白、音乐或音效；平台也提供局部编辑、续写等入口。45 秒是规格上限，不代表每条都能稳定出片。",
            "source": "fal 官方发布页",
            "sourceDate": "2026-12-08",
            "url": "https://fal.ai/happy-wan"
          },
          {
            "title": "Codex 的 Capture 插件能把页面操作录成演示",
            "summary": "OpenAI 发布了可选的 Capture 插件。它可以为已运行的应用做单张截图、改前改后对照，或录一段短演示供审阅。要先能打开应用并具备录制权限；企业工作区需管理员开放插件。录完可以先留本地检查，再决定是否附到 PR。",
            "source": "OpenAI 帮助中心",
            "sourceDate": "2026-12-08",
            "url": "https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex"
          },
          {
            "title": "HyperFrames 给字幕开发者补上了剪辑后的时间对齐",
            "summary": "HyperFrames 0.10.18 增加字幕时间映射函数，能按剪切、片段起点和固定倍速重新计算字幕位置。它目前是给开发者接入的函数，不能理解为在 Studio 界面里剪完就会自动重排字幕。",
            "source": "HyperFrames 官方 GitHub",
            "sourceDate": "2026-12-07",
            "url": "https://github.com/heygen-com/hyperframes/releases/tag/v0.10.18"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-07",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Invoke 7 把 AI 生图、分层修图和带声视频放进同一个工作台",
            "summary": "InvokeAI 7.0 正式版重做了画布，加入图层组、混合模式和 PSD 导出，还能按文字说明搜索图库。独立视频面板支持 MiniMax H3、LTX-2.5 等模型，支持音频的模型可一并生成声音；本地运行仍要看模型和硬件。",
            "source": "InvokeAI 官方 GitHub",
            "sourceDate": "2026-12-07",
            "url": "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0"
          },
          {
            "title": "Ultralytics YOLO 更新：一张图默认最多保留 1,000 个检测结果",
            "summary": "8.4.228 将预测默认检测结果上限从 300 提到 1,000，分割遮罩也默认按原图尺寸输出。拥挤场景不容易因上限而少输出结果，但这不代表模型识别更准；原尺寸遮罩也可能更占内存。",
            "source": "Ultralytics 官方 GitHub",
            "sourceDate": "2026-12-06",
            "url": "https://github.com/ultralytics/ultralytics/releases/tag/v8.4.228"
          },
          {
            "title": "【观察·未证实】GPT‑6.3 Sol 疑似灰度，网友从回答变化推测",
            "summary": "X 用户 @TokenGremlin 称，ChatGPT Work 的 GPT‑6.2 Ultra 有时会在不联网的情况下回答 GLM‑5.2 的发布日期，据此猜测有请求被切到了 GPT‑6.3 Sol。另一则帖子沿用相同测试，不能算独立佐证；单题回答无法识别实际模型，截至截稿未见可验证的模型 ID 或 OpenAI 确认。",
            "source": "X · @TokenGremlin（网友观察）",
            "sourceDate": "2026-12-07",
            "url": "https://x.com/TokenGremlin/status/2129691123643974039"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-06",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "AI 短片有一句配音不对，可以只补这一句",
            "summary": "BaoCut 3.21.3 新增豆包 Seed Audio 1.5，配音面板也加入了兼容的本地语音选项。比如画外音说错一句，可以单独生成并替换那段音频，字幕仍可独立编辑。云端语音需要开通火山方舟相应模型，按生成用量计费。",
            "source": "BaoCut 官方发布页",
            "sourceDate": "2026-12-05",
            "url": "https://github.com/jimliu/baocut/releases/tag/baocut-v3.21.3-build.105"
          },
          {
            "title": "YouTube 开始把纯 AI 歌曲排除在订阅分成之外",
            "summary": "YouTube 正逐步将完全由 AI 生成的歌曲排除在音乐订阅收益分配之外，并向参与的艺人及其代表推出歌声相似度检测，匹配后由艺人决定是否申请下架。这不是禁止上传所有用过 AI 的音乐，也不是公告取消所有渠道的分成。",
            "source": "YouTube 官方博客",
            "sourceDate": "2026-12-05",
            "url": "https://blog.youtube/news-and-events/youtube-ai-music-artist-protections/"
          },
          {
            "title": "Acrobat 网页版可以单独分享一页总结或一段播客",
            "summary": "Adobe 的 12 月更新说明显示，PDF Spaces 现在能单独分享其中生成的互动报告、演示文稿、播客、笔记或摘要幻灯片，不必把整个空间共享出去。适合只把整理好的结果交给同事，分享前仍要检查成品本身有没有敏感内容。",
            "source": "Adobe Acrobat 网页版更新说明",
            "sourceDate": "2026-12-05",
            "url": "https://helpx.adobe.com/acrobat/web/whats-new/release-notes.html"
          },
          {
            "title": "OpenAI 和 Anthropic 说，他们要提前更换部分系统的加密标准",
            "summary": "两家在联合声明中表示，测试未发布模型时各自发现了部分现有加密技术的弱点，并已报告。两家公司计划把自身系统的迁移提前到 2027 年上半年，关键系统更早完成；声明称新一代 NIST 抗量子标准不受这些发现影响，公众没有面临即时威胁。",
            "source": "OpenAI 与 Anthropic 联合声明",
            "sourceDate": "2026-12-05",
            "url": "https://openai.com/index/joint-statement-recent-advances-cryptography/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-05",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Premiere 可以叫 After Effects 做动效，再放回时间线",
            "summary": "Adobe 开放了双应用协作测试。在 Premiere 里描述片头、字幕条或转场，After Effects 会建立可编辑的合成，Premiere 再把它作为链接素材导入。两款都要用匹配的 Beta 版本（27.1x66 或更新），并登录 Adobe 账号、有足够的生成积分。",
            "source": "Adobe 官方社区",
            "sourceDate": "2026-12-05",
            "url": "https://community.adobe.com/announcements-732/now-in-beta-agentic-collaboration-in-premiere-between-premiere-and-after-effects-ai-assistants-1659190"
          },
          {
            "title": "千问开放首个 Qwen4 权重，图片和视频也能作为输入",
            "summary": "千问团队发布 Qwen4-35B-A3B，权重采用 Apache 2.0 许可，可从 Hugging Face 和魔搭下载。它能读文字、图片和视频，输出是文字。官方表示量化版可在单张显卡上运行，具体是否跑得动仍要看显存和输入长度。",
            "source": "千问团队 Hugging Face 模型卡",
            "sourceDate": "2026-12-04",
            "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B"
          },
          {
            "title": "Codex 终端版能直接新建和继续云端会话",
            "summary": "Codex CLI 0.174.0 加入从终端发起或接续云端会话的入口，也可以在任务中心同时查看本地任务和已连接的云任务。这是入口和管理方式的更新，不代表套餐额度增加。",
            "source": "OpenAI Codex 官方 GitHub",
            "sourceDate": "2026-12-04",
            "url": "https://github.com/openai/codex/releases/tag/rust-v0.174.0"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-04",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "即梦出了桌面客户端，整个素材文件夹能拖进画布",
            "summary": "即梦宣布上线 PC 客户端，可把本地图片、视频和音频批量拖入桌面画布，再接到导演台和时间线继续剪。官方称生成的素材可按项目或会话自动存到本地；这次公告没有公布统一的免费额度。",
            "source": "即梦 AI 官方微博",
            "sourceDate": "2026-12-03",
            "url": "https://www.sina.cn/news/detail/5372040418951587.html"
          },
          {
            "title": "豆包工作向企业开放 AI 同事，飞书群里能让团队一起用",
            "summary": "豆包工作宣布向企业客户开放「AI 同事」，可由企业审批并授权，在飞书群里跟进任务、整理进度和写周报。飞书说明，新用户从创建首个团队成员起可试用 14 天；不是个人账号默认开通。",
            "source": "飞书官方帮助中心",
            "sourceDate": "2026-12-03",
            "url": "https://www.feishu.cn/hc/zh-CN/articles/102579641613-ai-%E5%90%8C%E4%BA%8B%E7%94%A8%E9%87%8F%E4%B8%8E%E9%A2%9D%E5%BA%A6%E8%AF%B4%E6%98%8E"
          },
          {
            "title": "Tibo 确认第二轮 Codex 重置完成，具体影响看账户用量",
            "summary": "Tibo 在北京时间 12 月 3 日下午发帖确认重置完成，但未说明各套餐和用量窗口分别如何处理。若界面没有变化，先查看自己账户里各窗口的剩余额度和下次刷新时间。",
            "source": "Tibo 的 X 原帖",
            "sourceDate": "2026-12-03",
            "url": "https://x.com/thsottiaux/status/2128395632465576043"
          },
          {
            "title": "Gemini API 开放预览：对话中途换规则，不用重算前文",
            "summary": "Google 在 Interactions API 中预览对话中途更新系统指令和函数工具的能力，已缓存的对话前缀可继续复用。对需要跑很多轮、规则又会中途变化的应用更实用；不是 Gemini 聊天界面的新设置。",
            "source": "Google 官方博客",
            "sourceDate": "2026-12-04",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-03",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "ChatGPT Plus 也能用 Dots，不用为了开通它升 Pro",
            "summary": "OpenAI 开始向受支持地区的 Plus 用户逐步开放 Dots，欧洲经济区、英国和瑞士也纳入开放范围。Plus 用户可在电脑浏览器登录个人工作区查看入口；让 Dots 跑 Work 或 Codex 任务，仍会计入对应额度。",
            "source": "OpenAI 官方公告",
            "sourceDate": "2026-12-02",
            "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
          },
          {
            "title": "剪好的视频只剩一条混音？ComfyUI 新增音频分轨",
            "summary": "ComfyUI v0.47.0 接入 Seed Audio 1.5，官方工作流可把一条混音拆成人声、音乐和音效三轨。适合想换背景音乐但手里没有分轨的创作者；这是使用 Comfy Credits 的合作伙伴节点，不是免费离线功能。",
            "source": "ComfyUI 官方版本说明",
            "sourceDate": "2026-12-02",
            "url": "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.47.0"
          },
          {
            "title": "Qoder 开放 QBot 试用，订阅用户可领 1,000 积分",
            "summary": "QBot 是在云端持续运行的 AI 助手。Qoder 订阅用户可在最新版客户端的权益中心领取试用积分，领取和使用均截至北京时间 12 月 17 日 23:59；积分只抵扣 QBot 自己执行的任务，不覆盖它转交给其他 Qoder Agent 的任务。",
            "source": "Qoder 官方活动说明",
            "sourceDate": "2026-12-02",
            "url": "https://docs.qoder.com/events/qbot"
          },
          {
            "title": "HyperFrames 修复反复剪辑、切换播放时的预览问题",
            "summary": "v0.10.9 不再保留已经丢弃的预览，快速点「暂停、播放、暂停」时也会以最后一次暂停为准。常在预览里反复对齐画面和声音的人，可以更新后拿原项目确认。",
            "source": "HyperFrames 官方更新日志",
            "sourceDate": "2026-12-02",
            "url": "https://hyperframes.heygen.com/changelog"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-02",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "百度开源图片转 SVG 工具，图标可以拆开改颜色",
            "summary": "百度发布 Unlimited SVG，可以把 PNG、JPG 等位图转成可编辑的 SVG。官方仓库提供在线试玩入口；想改图标配色，可以先拿一张不含隐私的扁平图试试，再用矢量编辑器检查哪些部件能单独选中。",
            "source": "百度 Unlimited SVG 官方仓库",
            "sourceDate": "2026-12-01",
            "url": "https://github.com/baidu/Unlimited-SVG"
          },
          {
            "title": "Google 相册可以按一句话找素材，还能自动卡点剪视频",
            "summary": "Google 相册的「视频制作器」更新后，可以用文字描述找出相关照片和视频，选模板和配乐后自动按节拍剪辑。Google 表示已面向全球提供；在兼容的 Android 设备上打开相册的「创建」页查看入口。",
            "source": "Google 相册官方博客",
            "sourceDate": "2026-12-02",
            "url": "https://blog.google/products-and-platforms/products/photos/google-photos-video-maker/"
          },
          {
            "title": "Google 反重力重置 Gemini 额度，两个模型将退出选单",
            "summary": "Antigravity 团队的 Varun Mohan 宣布为所有 Antigravity 用户重置 Gemini 额度，并表示 Gemini 3.8 Flash 和 Argon 将退出该产品的模型选择器。更新只涉及 Antigravity，不等于 Gemini 聊天或 API 额度也重置。",
            "source": "Varun Mohan 的 X 原帖",
            "sourceDate": "2026-12-01",
            "url": "https://x.com/_mohansolo/status/2127648858826223888"
          },
          {
            "title": "阶跃星辰 Step 5 正式开放 API，单价与预览版相同",
            "summary": "正式模型 ID 为 step-5。每百万 token 的价格是未命中缓存输入 1 美元、命中缓存输入 0.10 美元、输出 2.70 美元（含推理）。如果原来用的是 Preview，换模型时可以用同一个任务比较实际消耗和结果。",
            "source": "阶跃星辰官方发布",
            "sourceDate": "2026-12-01",
            "url": "https://www.stepfun.com/step-5"
          },
          {
            "title": "AWS 在 Athena 预览 DuckDB，能把本地试过的查询搬到云端",
            "summary": "Amazon Athena 新增 DuckDB 引擎预览，可查询 S3 文件和 Glue 目录，东京在首批五个区域内。可以先在本地用两张小表跑一次关联查询，再拿相同数据在云端核对结果；默认托管结果只保留 24 小时。",
            "source": "AWS 官方公告",
            "sourceDate": "2026-12-02",
            "url": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-athena-now-powered-by-duckdb/"
          },
          {
            "title": "Ai2 开放一款靠模拟搜索练出来的研究助手",
            "summary": "Ai2 发布 DR Tulu 2，开放 40 亿参数模型权重、训练框架和模拟环境。它在离线搭好的资料库里练搜索，不代表实际查资料时可以不用检索。可以用两份相关材料和一份干扰材料，检查它是否引用对了依据。",
            "source": "Ai2 官方博客",
            "sourceDate": "2026-12-02",
            "url": "https://allenai.org/blog/dr-tulu2"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-01",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "Google 将允许保留搜索记录，同时退出 AI 训练",
            "summary": "Google 将在未来几个月逐步推出独立开关。账户可以继续保存搜索服务历史，同时拒绝将今后的搜索、地图和购物活动用于生成式 AI 训练。可以到「搜索服务历史记录」查看；这次公告没有说会追溯处理过去的数据。",
            "source": "Google 搜索官方博客",
            "sourceDate": "2026-11-30",
            "url": "https://blog.google/products-and-platforms/products/search/search-services-history-controls/"
          },
          {
            "title": "豆包工作接入即梦：短剧里有一段不满意，可以单独返修",
            "summary": "即梦插件和即梦短剧创作插件已接入豆包工作。生成的图片、视频和音频会同步到即梦画布，可以接着对话修改，也可以去画布里编辑。按即梦的介绍，短剧中的问题片段能单独返修，不必从头生成整集。",
            "source": "即梦 AI 官方公告",
            "sourceDate": "2026-11-30",
            "url": "https://www.sina.cn/news/detail/5370956262409896.html"
          },
          {
            "title": "腾讯发布 Chatterfly，随口说的工作进度能整理成文稿",
            "summary": "腾讯正式发布语音助手 Chatterfly。它会按上下文整理口语，不只是逐字转写。适合试试把一段说得比较乱的项目进度变成周报草稿，发出前仍要核对人名、日期和数字。",
            "source": "腾讯 Chatterfly 官网",
            "sourceDate": "2026-11-30",
            "url": "https://chatterfly.tencent.com/"
          },
          {
            "title": "Anthropic 把下一代模型的预训练推迟至少六周",
            "summary": "Anthropic CEO 表示，原定 11 月启动的预训练改为计划 1 月启动，主要为加强模型权重保护并改善模型的安全对齐；如果进度不够，还会继续推迟。小规模研发没有暂停，这不是新的 Claude 上线日期。",
            "source": "Dario Amodei 公开文章",
            "sourceDate": "2026-11-30",
            "url": "https://darioamodei.com/post/we-must-pace-the-frontier-part-2"
          },
          {
            "title": "想找那段没起名字的视频？Mistral 开源了按画面描述检索的模型",
            "summary": "Clipstral 把文字、图片和视频放进同一套检索模型，给素材建索引后，可以用画面描述找片段。模型权重和推理代码已公开；要在一条长视频里定位到具体秒数，还得自己切片并记录时间。",
            "source": "Mistral 官方发布",
            "sourceDate": "2026-11-30",
            "url": "https://mistral.ai/news/mistral-multimodal-embed/"
          },
          {
            "title": "OpenAI 语音 SDK 修正中文句号后不分句的问题",
            "summary": "Python Agents SDK v0.26.1 的默认语音流程可以识别没有空格的中文句号、问号和感叹号。接了这套 SDK 的开发者可用连续两句中文检查第一句有没有提前送去合成；更新范围不包括 ChatGPT 的语音模式。",
            "source": "OpenAI Python Agents SDK v0.26.1",
            "sourceDate": "2026-12-01",
            "url": "https://github.com/openai/openai-agents-python/releases/tag/v0.26.1"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-30",
    "editions": [
      {
        "id": "daily",
        "title": "发哥日报",
        "time": "09:30",
        "sample": false,
        "items": [
          {
            "title": "用 AI 做室内图，可以先摆家具再选机位",
            "summary": "ComfyUI 插件 Multinode 首个公开版可以先摆放家具和墙体、选好相机角度，再把这个视角交给 FLUX.2 Klein 作为生图参考。适合需要指定构图的室内概念图；作者提供的是 Windows 下的安装流程，不能把它当成多镜头一致性方案。",
            "source": "Multinode 1.0.0 发布说明",
            "sourceDate": "2026-11-29",
            "url": "https://github.com/rmstools/Multinode-Flux2-Klein-for-ComfyUI/releases/tag/v1.0.0"
          },
          {
            "title": "HyperFrames 换素材后，后续编辑还能撤销",
            "summary": "v0.9.107 修复了 Studio 换素材时，后续编辑可能被挤出撤销历史的问题。新版也修复了并行渲染互相清掉缓存帧的问题，在多核机器上读取视频帧时占用更少内存。",
            "source": "HyperFrames v0.9.107 发布说明",
            "sourceDate": "2026-11-30",
            "url": "https://github.com/heygen-com/hyperframes/releases/tag/v0.9.107"
          },
          {
            "title": "千问代码助手的网页终端，在触屏上也能调出技能",
            "summary": "Qwen Code v0.29.1 更新了 Web Shell：用手机或平板时，输入斜杠可以打开命令和技能菜单；上下按钮可以翻找之前的输入，不会丢掉还没发送的草稿。这是网页终端更新，不是千问聊天 App 的功能。",
            "source": "Qwen Code v0.29.1 发布说明",
            "sourceDate": "2026-11-30",
            "url": "https://github.com/QwenLM/qwen-code/releases/tag/v0.29.1"
          },
          {
            "title": "OpenCode 桌面版能集中管理自动任务",
            "summary": "v2.4.3 的桌面界面可以集中查看定时任务和事件触发任务、确认它们会唤醒哪个会话，并暂停或恢复任务。任务机制并非首次推出，这次补的是管理界面。",
            "source": "OpenCode v2.4.3 发布说明",
            "sourceDate": "2026-11-30",
            "url": "https://github.com/anomalyco/opencode/releases/tag/v2.4.3"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-29",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "09:00",
        "sample": false,
        "items": [
          {
            "title": "DeepSeek Harness 可以在桌面助手里预览 Office 文档",
            "summary": "桌面预发布版 v0.2.3-alpha.3 加入实验性 Office 预览插件。文档可在侧栏或浮窗打开，支持缩放和选取内容，幻灯片可全屏播放。这是桌面预览功能，不是 DeepSeek 网页聊天新增了文档编辑。",
            "source": "DeepSeek Harness 官方预发布说明",
            "sourceDate": "2026-11-28",
            "url": "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.3"
          },
          {
            "title": "AI Video Factory 给插画视频加上空间感，保留原旁白",
            "summary": "开源工具 AI Video Factory 的 Studio 可把已完成的矢量插画剧集切换为空间场景，保留剧本、旁白和原画，再生成时间轴并预览确认。适用于工具自己的矢量流程，不是把任意成片转成 3D。",
            "source": "AI Video Factory 官方版本说明",
            "sourceDate": "2026-11-29",
            "url": "https://github.com/ersinkoc/AI-Video-Factory/releases/tag/v0.7.5"
          },
          {
            "title": "OpenGame 做游戏时能直接搜替换素材",
            "summary": "OpenGame 主分支在 Studio 对话区加入可搜索目录，能找 2D 角色、地块、界面素材和 3D 模型。支持直接导入的素材会保留来源与许可信息。目前能确认源码已合入，未确认线上版同步。",
            "source": "OpenGame 官方合并记录 #151",
            "sourceDate": "2026-11-28",
            "url": "https://github.com/nexu-io/opengame/pull/151"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "20:00",
        "sample": false,
        "items": [
          {
            "title": "本地生图实验：一张构图草稿约 0.2 秒",
            "summary": "NVAI-open 维护者用 RTX 5060 Ti 16 GB 测试 Jeveration。模型热机后，一张 512×512 图的生成中位数约 0.2 秒，不含保存，冷启动明显更慢。样例能抓住构图和光线，但箱子上的指定英文没写对；它是独立实验，尚未集成到 NVAI-open。",
            "source": "NVAI-open 维护者测试报告",
            "sourceDate": "2026-11-29",
            "url": "https://github.com/Mantux775/NVAI-open/blob/9c4f908ba81154d233d35895b49f64397846a801/docs/JEVERATION.md"
          },
          {
            "title": "Qwen Code 给手机端会话加了长按菜单",
            "summary": "Qwen Code Web Shell 主分支合入触屏改动：在手机或平板上长按会话或点菜单，可以查看详情、复制 ID、改名或分组，不必先切走正在处理的会话。源码已经合入，暂未核实发布版可用。",
            "source": "Qwen Code 官方合并记录 #18617",
            "sourceDate": "2026-11-29",
            "url": "https://github.com/QwenLM/qwen-code/commit/998cb421a090676753a3ee6a8585396750f2e4e7"
          },
          {
            "title": "Scarlet 修复从表格和演示文稿粘贴时丢文字",
            "summary": "AI 视频编辑器 Scarlet 的主分支修复了两处消息输入框：从 Excel、Keynote 或 Pages 复制时，如果剪贴板既带文字又带同一段的截图，就优先贴文字。修复已合入源码，未确认进入安装版。",
            "source": "Scarlet 官方合并记录 #859",
            "sourceDate": "2026-11-29",
            "url": "https://github.com/Forward-Future/scarlet/pull/859"
          },
          {
            "title": "Agent Message Queue 可以单查一件任务卡在哪",
            "summary": "v0.177.0 支持只输出某项任务或看板上的某一栏，也会给出部分启动或交接通知被暂缓的原因。这是 AMQ 自己的任务队列功能。",
            "source": "Agent Message Queue 官方发布说明",
            "sourceDate": "2026-11-29",
            "url": "https://github.com/avivsinai/agent-message-queue/releases/tag/v0.177.0"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-28",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "09:00",
        "sample": false,
        "items": [
          {
            "title": "反重力桌面版可以和 Codex 共用本地 Skill 目录",
            "summary": "Google Antigravity 桌面版 2.36.0 开始扫描用户目录 ~/.agents/skills，本地 Codex 也会读取这里。同一台电脑上，可以少维护一份 Skill；反重力会优先读取 ~/.gemini 下的同名版本。新版逐步推送，这不等于跨设备同步。",
            "source": "Google Antigravity 更新日志",
            "sourceDate": "2026-11-28",
            "url": "https://antigravity.google/docs/changelog?tab=hub"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "20:00",
        "sample": false,
        "items": [
          {
            "title": "AI 视频分镜加了一个验收办法：别把关键动作切掉",
            "summary": "Stickman Video Director 更新方块沙盒分镜模板。遇到修轨道这样的关键动作，指引要求在同一镜头里看清修补过程，以及同一辆车的前后轮依次越过接缝。",
            "source": "Stickman Video Director 版本公告",
            "sourceDate": "2026-11-28",
            "url": "https://github.com/kaomei/stickman-video-director/releases/tag/v2026.11.28"
          },
          {
            "title": "OpenReel 剪辑更新：轻声旁白也能在波形上看见",
            "summary": "开源剪辑工具 OpenReel 更新到 1.2.1。维护者称，录音波形会显示完整片段，包括轻声说话；两种 MP4 导出方式也会保留第一帧画面前的留白。",
            "source": "OpenReel 1.2.1 版本公告",
            "sourceDate": "2026-11-28",
            "url": "https://github.com/Augani/openreel-video/releases/tag/v1.2.1"
          },
          {
            "title": "OpenCode Rune 开发版修复长会话滚动卡顿",
            "summary": "这款 AI 编程工具的原生桌面开发版更新至 dev-503，修复较长代码分组展开后滚动卡顿的问题。GitHub 提供 macOS、Windows 和 Linux 构建，仍是开发版。",
            "source": "OpenCode Rune dev-503 版本公告",
            "sourceDate": "2026-11-28",
            "url": "https://github.com/anomalyco/opencode-rune/releases/tag/v0.0.0-dev-503"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-27",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "09:00",
        "sample": false,
        "items": [
          {
            "title": "真机机器人测试拿第一，成功率仍只有三成",
            "summary": "Black Forest Labs 今晨展示 FLUX 3 Action 真机操作。Poke & Wiggle 榜单上，它在包含分拣螺丝、开工具箱等任务的组别拿第一，整体成功率约 30%，物件摆到训练范围外时约 16%。这是评测结果与新演示，不是新模型发布。",
            "source": "Black Forest Labs / Poke & Wiggle",
            "sourceDate": "2026-11-27",
            "url": "https://x.com/bfl_ai/status/2126025443157664229"
          },
          {
            "title": "Claude Agent 可以在编辑器对话里管插件了",
            "summary": "Claude Agent ACP 适配器 v0.113.0 在受支持的编辑器会话里加入 /plugin，可查看、安装或更新插件；变更成功后会尝试在当前会话重新载入。适用于已接入该版适配器的客户端，不是 Claude Code 主程序发布。",
            "source": "Agent Client Protocol GitHub Releases",
            "sourceDate": "2026-11-26",
            "url": "https://github.com/agentclientprotocol/claude-agent-acp/releases/tag/v0.113.0"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "20:00",
        "sample": false,
        "items": [
          {
            "title": "豆包工作能用对话调用剪映做粗剪",
            "summary": "在豆包工作电脑端的「插件」里找到剪映，配合最新版剪映客户端，可用文字要求它删口播冗余或加字幕。初稿出来后还能对话修改，也可打开剪映多轨草稿手调。",
            "source": "豆包官方公众号",
            "sourceDate": "2026-11-27",
            "url": "https://mp.weixin.qq.com/s/R_fdg0CTT2hOYau2O2MsFg"
          },
          {
            "title": "腾讯混元发布 3D 生成模型 Hy3D 3.6",
            "summary": "腾讯混元发布面向专业 3D 创作的新版，重点是高细节模型和更接近真实材质的贴图。腾讯云 TokenHub 提供 API，支持从文字或参考图生成。",
            "source": "腾讯混元 / 腾讯云",
            "sourceDate": "2026-11-27",
            "url": "https://cloud.tencent.com/document/product/1823/141364"
          },
          {
            "title": "Kimi 开放首期科研支持计划申请",
            "summary": "面向自然科学、工程及相关交叉学科的研究人员。入选者可获得 Kimi API 额度和团队技术支持，首期申请截至 12 月 8 日；不是给普通聊天用户发额度。",
            "source": "Kimi / 月之暗面",
            "sourceDate": "2026-11-27",
            "url": "https://x.com/Kimi_Moonshot/status/2126154696947871760"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-26",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "09:00",
        "sample": false,
        "items": [
          {
            "title": "Nothing 展示能录会议的耳机盒",
            "summary": "Nothing 的新预告展示了 Ear (note)：耳机用来录通话，带麦克风的充电盒用来录现场会议，录音可转写并整理摘要。完整发布定在 12 月 8 日，目前不是开卖公告。",
            "source": "Nothing 官方 X",
            "sourceDate": "2026-11-25",
            "url": "https://x.com/nothing/status/2125590327189021093"
          },
          {
            "title": "Kimi Code 能看见模型收到了什么",
            "summary": "桌面版 1.5.0 在「设置 → Lab」新增实验性的上下文用量面板，能逐项查看送给模型的内容。当前轮还在运行也可以先排队压缩上下文，完成后会显示 Token 变化；这不是账单。",
            "source": "MoonshotAI GitHub Releases",
            "sourceDate": "2026-11-25",
            "url": "https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.5.0"
          },
          {
            "title": "Zed 预览版可以只给当前会话换模型",
            "summary": "Zed 1.31.0 预览版可以为当前会话单独选模型、配置和思考强度，不改变默认值。Mac 在下拉选择器里用 Command+Enter 或 Command+点击，Windows 和 Linux 用 Ctrl。",
            "source": "Zed GitHub Releases",
            "sourceDate": "2026-11-26",
            "url": "https://github.com/zed-industries/zed/releases/tag/v1.31.0-pre"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "20:00",
        "sample": false,
        "items": [
          {
            "title": "Codex 补发的重置卡已可使用",
            "summary": "Tibo 确认，因 GPT‑6.2 用量计费更正补发的重置卡已上线，覆盖符合条件的 Go、Plus、Pro 和 Business 用户。在 Codex 用量设置里手动使用，不会自动清空已用额度；卡覆盖的额度至少有一项剩余低于 80% 时才能用。",
            "source": "Tibo / OpenAI",
            "sourceDate": "2026-11-26",
            "url": "https://x.com/thsottiaux/status/2125853628250599730"
          },
          {
            "title": "Hex 更新：录音和视频文件可以直接转文字",
            "summary": "开源语音输入工具 Hex 3.5.0 新增音视频文件转写命令，不用先打开应用；长录音会在较安静的位置切段。新版还给会议录音增加了小浮条，可以停止录制或复制转写稿。",
            "source": "Anomaly GitHub Releases",
            "sourceDate": "2026-11-26",
            "url": "https://github.com/anomalyco/hex/releases/tag/v3.5.0"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-25",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "09:00",
        "sample": false,
        "items": [
          {
            "title": "Claude 做的小工具可以装到电脑桌面了",
            "summary": "Claude 为 Mac 和 Windows 推出测试功能，符合条件的 Artifacts 可以有独立图标和窗口。适合把常用小工具留在桌面，但打开时仍需联网并登录 Claude Desktop。",
            "source": "Anthropic",
            "sourceDate": "2026-11-25",
            "url": "https://claude.com/resources/articles/install-as-app"
          },
          {
            "title": "ChatGPT 开始向少量 Pro 用户试推 Chat 与 Work 合并",
            "summary": "Tibo 确认合并体验开始小范围开放。OpenAI 另说明，12 月起 Plus、Pro、Business 将逐步使用共享额度，Instant 快速聊天不扣；本批试用用户是否同步改变计量未说明。",
            "source": "Tibo / OpenAI",
            "sourceDate": "2026-11-25",
            "url": "https://x.com/thsottiaux/status/2125284868414394550"
          },
          {
            "title": "LobeHub 统一智能体、技能与连接器的市场入口",
            "summary": "开源版 v2.3.6 把 Agents、Skills 和 Connectors 放在同一市场，并为从 GitHub 导入的技能增加更新检查。已经在用 LobeHub 的人，可以少到几个地方找工具。",
            "source": "LobeHub GitHub Releases",
            "sourceDate": "2026-11-24",
            "url": "https://github.com/lobehub/lobehub/releases/tag/v2.3.6"
          },
          {
            "title": "ShellBench 发布：AI 找对答案，还得交出依据",
            "summary": "OpenClaw 基金会等发布 100 项贴近实际工作的任务测试。一个订餐任务里，很多结果找对了餐厅，却因没标出支撑预算或时间的文件而未过关。",
            "source": "OpenClaw Foundation",
            "sourceDate": "2026-11-24",
            "url": "https://openclaw.ai/blog/shellbench"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "20:00",
        "sample": false,
        "items": [
          {
            "title": "千问 Go 免费开放代打电话",
            "summary": "在千问 App 里说清打给谁、几点打、要问什么，确认授权后就能代拨，也可以预约时间。适合问餐厅有没有包间、联系酒店找遗失物品；接通后会表明 AI 助手身份，并把沟通结果带回来。",
            "source": "千问 App 官方公众号",
            "sourceDate": "2026-11-25",
            "url": "https://mp.weixin.qq.com/s/jZumD5cprhI7bgmOI7mUEw"
          },
          {
            "title": "OpenClaw 可以把浏览器交还给人操作",
            "summary": "OpenClaw 2026.11.10 新增浏览器接管：在控制台的 Browser 面板，人可以接手当前页面，不必先停掉智能体。新版还支持预演升级，方便自部署用户检查更新。",
            "source": "OpenClaw GitHub Releases",
            "sourceDate": "2026-11-25",
            "url": "https://github.com/openclaw/openclaw/releases/tag/v2026.11.10"
          },
          {
            "title": "Claude Code 的斜杠菜单可以显示 MCP 技能",
            "summary": "Claude Code 2.1.332 把服务器提供的技能带进斜杠菜单，名称显示为「服务器:技能」，目前为测试功能。新版也改善了桌面版和 VS Code 在部分会话未保存时的提示。",
            "source": "Anthropic GitHub Releases",
            "sourceDate": "2026-11-25",
            "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.332"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-24",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "sample": false,
        "items": [
          {
            "title": "GPT-6.2 Sol 开始进入 ChatGPT 普通聊天",
            "summary": "不必切到 Work：面向日常对话的 Sol 版本开始向 Plus、Pro、Business 和 Enterprise 分批开放，企业用户受管理员设置影响。可以试着上传一张截图，让它按指定条件提取信息；这次不改 Work 或 Codex 的模型。",
            "source": "OpenAI",
            "sourceDate": "2026-11-24",
            "url": "https://x.com/ChatGPT/status/2124942186425069836"
          },
          {
            "title": "智谱清言和 Z.ai Chat 也能体验 GLM-5.4",
            "summary": "除了上期提到的 Coding Plan，智谱确认 GLM-5.4 也已上线智谱清言和 Z.ai Chat。想对照新版看图或问答，不必先配置编程工具；聊天入口的免费额度未在这次公告中说明，API 仍待开放。",
            "source": "智谱 Z.ai",
            "sourceDate": "2026-11-23",
            "url": "https://z.ai/blog/glm-5.4"
          },
          {
            "title": "Google 搜索 AI 模式开始支持连接 Wallet",
            "summary": "入口出现在「搜索个性化 → 已连接的应用」后，可以自行打开或关闭。连接后 AI 模式能读取部分消费信息，但不能转账；接入 Drive 和 Gemini 对话还要等接下来几周。",
            "source": "Google",
            "sourceDate": "2026-11-24",
            "url": "https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/"
          },
          {
            "title": "Dot 通话结束后可以查看文字记录",
            "summary": "OpenAI 团队成员 Samir 说，Dot 通话结束后会提供转录，方便回头核对刚才交代了什么。它是通话记录，不代表事项已经办完，结果仍要看任务回执。",
            "source": "Samir / OpenAI",
            "sourceDate": "2026-11-23",
            "url": "https://x.com/_samirism/status/2124862750643896648"
          },
          {
            "title": "新建 ChatGPT Business 工作区可获得临时双倍用量",
            "summary": "Tibo 表示，11 月 30 日前创建的 Business 工作区，各席位类型的套餐内用量翻倍至 12 月 31 日。已有工作区只收到后续权益的预告，具体规则和截止时区未公布。",
            "source": "Tibo / OpenAI",
            "sourceDate": "2026-11-24",
            "url": "https://x.com/thsottiaux/status/2124922313019953319"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "20:00",
        "sample": false,
        "items": [
          {
            "title": "豆包个人助理「小豆」开启邀请制公测",
            "summary": "小豆是独立 App，主打记住你交代的事情并主动跟进。现在需要邀请码，受邀可获一定免费额度；豆包称相关能力以后会逐步加入豆包 App。",
            "source": "豆包官方",
            "sourceDate": "2026-11-24",
            "url": "https://sina.cn/news/detail/5368723595591761.html"
          },
          {
            "title": "Gemini 4 Neon 开始向 Google Workspace 用户开放",
            "summary": "用公司或组织账号登录 Gemini App，可以看看模型选择器有没有 Neon。这次说的是 Gemini App，不是 Gmail 或 Docs 内的 Gemini；具体覆盖哪些 Workspace 版本，团队暂未说明。",
            "source": "Logan Kilpatrick / Google",
            "sourceDate": "2026-11-24",
            "url": "https://x.com/OfficialLoganK/status/2125018427790344654"
          },
          {
            "title": "腾讯开源翻译模型 Hy-MT3，覆盖 102 种语言",
            "summary": "腾讯混元公开三个大小版本的模型权重，最小的 1.8B 版提供可配合 llama.cpp 使用的文件。想自己部署文档翻译，或试试在翻译中固定术语，可以从小版开始。",
            "source": "腾讯混元",
            "sourceDate": "2026-11-24",
            "url": "https://github.com/Tencent-Hunyuan/Hy-MT3"
          },
          {
            "title": "OpenCode Go 订阅用户可限时试用 HungerG",
            "summary": "已经订阅 OpenCode Go 的用户，可到模型列表选 HungerG Free 限时试用；免费的是这款模型的调用，不是 Go 订阅。模型出自谁家还没公开。",
            "source": "OpenCode",
            "sourceDate": "2026-11-24",
            "url": "https://opencode.ai/docs/console/go/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-23",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "sample": false,
        "items": [
          {
            "title": "ChatGPT 桌面团队公布会话加载提速数据",
            "summary": "OpenAI 工程师分享了桌面团队的测量结果：打开尚未加载的会话快 80%，切换已打开的会话快 30%，应用启动快 10%。Mac 和 Windows 的安装包分别小了 35% 和 25%；这些数字说的是应用体验，不是模型回答速度。",
            "source": "Jimmy Lai / OpenAI",
            "sourceDate": "2026-11-23",
            "url": "https://x.com/feedthejim/status/2124603771951157579"
          },
          {
            "title": "开源小游戏 Worker 755 让玩家给 AI 打工",
            "summary": "作者在 Show HN 展示了这个浏览器游戏：AI 当主管，玩家反过来扮演它的子代理，在模拟终端里接任务、交结果。想看看人和 AI 换个位置会发生什么，可以从项目页了解玩法。",
            "source": "Worker 755",
            "sourceDate": "2026-11-22",
            "url": "https://github.com/gulivan/worker755"
          },
          {
            "title": "OpenAI 公开模型预训练曲线，提议设行业共同阈值",
            "summary": "首席科学家 Jakub Pachocki 公布了 OpenAI 用来衡量模型预测下一个词元能力的一组数据，并建议多家开发者一起设定安全阈值。这是研究倡议，不是已生效的行业规则，也没有发布新模型。",
            "source": "OpenAI",
            "sourceDate": "2026-11-23",
            "url": "https://openai.com/index/perplexity-and-intelligence/"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "sample": false,
        "items": [
          {
            "title": "智谱 GLM-5.4 上线 Coding Plan，新增看图能力",
            "summary": "所有 GLM Coding Plan 订阅者都可以用新版。按周计额度的用户，使用 GLM-5.4 的周额度比 5.3 多 50%；在 Claude Code 中选择 glm-5.4[1m]，其他工具用 glm-5.4。",
            "source": "智谱 Z.ai",
            "sourceDate": "2026-11-23",
            "url": "https://x.com/ZixuanLi_/status/2124719275864670681"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-22",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "sample": false,
        "items": [
          {
            "title": "Lean 与 Mathlib 联合验证通过黎曼猜想证明",
            "summary": "两套工具核对了题目，确认 Alpöge 在 Claude 协助下证明的正是经典黎曼猜想；多套检查器也验证了证明。克雷数学研究所官网仍列为未解，不能把这次验证写成千禧奖认定。",
            "source": "Lean / Mathlib",
            "sourceDate": "2026-11-21",
            "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "sample": false,
        "items": [
          {
            "title": "OpenRouter 调整 125 个端点的零数据保留资格",
            "summary": "OpenRouter 公布，已移除 3 家推理服务商，并取消 125 个端点的零数据保留资格，其中部分属预防性调整。平台表示已通知可能受影响的客户；若业务要求不保留请求数据，可重新核对所用端点是否仍符合条件。",
            "source": "OpenRouter",
            "sourceDate": "2026-11-22",
            "url": "https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/"
          },
          {
            "title": "DeepSeek Harness 测试版加入飞书和腾讯文档连接器",
            "summary": "新版可在插件页授权飞书、腾讯文档和 Notion 等服务，再回到对话中使用。这是 DeepSeek Harness 工具的 Alpha 测试版，不是 DeepSeek 聊天 App 或模型更新。",
            "source": "DeepSeek Harness",
            "sourceDate": "2026-11-22",
            "url": "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.1"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-21",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "sample": false,
        "items": [
          {
            "title": "Google AI 黑五优惠向部分老用户提前开放",
            "summary": "Google 的美国订阅页已挂出会员提前购。官方产品负责人称，已有 AI 或存储订阅的用户可在 11 月 26 日前查看指定 AI Plus 和年度 AI Pro 优惠，最高五折；实际价格和续费条件以 Google One 登录后显示为准。",
            "source": "Google",
            "sourceDate": "2026-11-21",
            "url": "https://gemini.google/us/subscriptions/"
          },
          {
            "title": "Antigravity 预告 Neon 缓存更新后会重置额度",
            "summary": "Varun Mohan 表示，团队在扩大 Neon 的缓存容量，更新推完后会重置额度。截至截稿未确认已经重置，具体覆盖范围也未公布；自己的余额可以在 Antigravity 设置里看。",
            "source": "Varun Mohan",
            "sourceDate": "2026-11-21",
            "url": "https://x.com/_mohansolo/status/2123848516581892181"
          },
          {
            "title": "Watch Duty 用 Gemini 从消防电台里识别火情",
            "summary": "这家美国野火预警机构把嘈杂的电台对讲转成实时文字，先给值班人员标出疑似火情，再由团队核实并发通知。Google 分享的是这套辅助流程，不是让 AI 自己发布警报。",
            "source": "Google.org",
            "sourceDate": "2026-11-21",
            "url": "https://blog.google/company-news/outreach-and-initiatives/google-org/watch-duty-gemini-tool/"
          },
          {
            "title": "Inkling 2 Mini 开放下载，支持在 Mac 本地运行",
            "summary": "Thinking Machines Lab 发布了可接收文字和图片的开放权重模型。官方给出的 Mac 运行方式是用 Ollama，建议至少 32 GB 内存；想离线试模型，可以先核对自己的机器配置。",
            "source": "Thinking Machines Lab",
            "sourceDate": "2026-11-21",
            "url": "https://thinkingmachines.ai/news/inkling-2-mini/"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "sample": false,
        "items": [
          {
            "title": "Claude Code 终端里可以直接画图表",
            "summary": "v2.1.330 加入内置图表工具 easel。在 macOS 和 Linux 上，Pro、Max 及部分 Team、Enterprise 用户可以让它画图，部分工具的指标结果也会自动出图；不想自动显示可以在 /config 关闭。",
            "source": "Anthropic",
            "sourceDate": "2026-11-21",
            "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.330"
          },
          {
            "title": "黎曼猜想候选证明通过 LUMI 超算独立复编译",
            "summary": "另一组核查者复编译了 Alpöge 与 Claude 合作提交的 Lean 证明，175,187 个模块全部通过，主定理的编译产物与 MIT 的核查一致。复现增加了一份独立证据，克雷数学研究所仍将黎曼猜想列为未解。",
            "source": "LUMI 复核记录",
            "sourceDate": "2026-11-21",
            "url": "https://github.com/aapolipponen/rh-lean-check-lumi/commit/6b4f49f0770326efb9fd6e2b6f1d37304ce6c529"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-20",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "sample": false,
        "items": [
          {
            "title": "Google 将 Genie 4 接入 Gemini API",
            "summary": "开发者可以在 Google AI Studio 试用，或通过 Interactions API 接入。用文字或参考图生成场景后，还能用键盘在里面走动、用文字改天气和物件，适合先验证互动原型。",
            "source": "Google",
            "sourceDate": "2026-11-20",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/"
          },
          {
            "title": "Anthropic 在纳斯达克上市，首笔成交 111.50 美元",
            "summary": "纳斯达克确认 ANT 正式开始交易，首笔成交比昨晚简报里的 83 美元发行价高约 34%。这是开盘成交，不是收盘价。",
            "source": "纳斯达克",
            "sourceDate": "2026-11-20",
            "url": "https://www.nasdaqtrader.com/Trader.aspx?id=MarketSystemStatus"
          }
        ]
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "sample": false,
        "items": [
          {
            "title": "ChatGPT 手机版开始测试新版底栏",
            "summary": "新版给 Dot 单独留了入口，Codex、项目和生图也能固定到下面。先向符合条件的 Pro 和少量 Plus 灰度；如果设置里出现「New ChatGPT Design」，可以自己开关。",
            "source": "OpenAI",
            "sourceDate": "2026-11-20",
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
          },
          {
            "title": "ChatGPT Business Standard 开始开放 Dots",
            "summary": "美国符合条件的 Business Standard 成员获开放后，可在工作空间创建一个个人 Dot，用来跟进项目或准备周报。仍有使用额度，不是全球全量。",
            "source": "OpenAI",
            "sourceDate": "2026-11-20",
            "url": "https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes"
          },
          {
            "title": "Codex CLI 默认开启终端工作区",
            "summary": "更新到 0.171.0 后，可以在主对话旁查找文档预览、看图片、读子代理记录，不用来回切窗口。模型列表也加入 GPT‑6.2 Sol 和 Astra。",
            "source": "OpenAI",
            "sourceDate": "2026-11-20",
            "url": "https://github.com/openai/codex/releases/tag/rust-v0.171.0"
          },
          {
            "title": "腾讯混元公开 Hy4 正式版权重",
            "summary": "Hy4 之前已在腾讯产品中上线，这次新增的是可下载的模型权重，包括正式版、FP8 和基础模型；适合想自己部署的人，不是元宝的一次新功能上线。",
            "source": "腾讯混元",
            "sourceDate": "2026-11-20",
            "url": "https://github.com/Tencent-Hunyuan/Hy4"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-19",
    "editions": [
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "sample": false,
        "items": [
          {
            "title": "OpenAI 公开编程 Agent 加速研究的新数据",
            "summary": "报告称，编程 Agent 能承担更长的任务，也能加快写代码和跑实验；但选题、验证结果和判断实验质量仍需要研究人员把关。这是 OpenAI 的内部研究观察，不等于所有研究都被同样加速。",
            "source": "OpenAI",
            "sourceDate": "2026-11-19",
            "url": "https://openai.com/index/research-acceleration-jagged-frontier/"
          },
          {
            "title": "Anthropic 公布 IPO 定价：每股 83 美元",
            "summary": "Anthropic 公告称，股票预计于美国当地时间 11 月 19 日在纳斯达克开始交易，代码为 ANT。截至本期截稿，官方确认的是发行定价，不是开盘价。",
            "source": "Anthropic",
            "sourceDate": "2026-11-19",
            "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
          }
        ]
      }
    ]
  },
  {
    "date": "2025-09-29",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "items": [
          {
            "title": "Claude Sonnet 4.5 发布",
            "summary": "模型升级之外，我更想看它能不能把一个完整任务稳稳做完。",
            "source": "Anthropic",
            "sourceDate": "2025-09-29",
            "url": "https://www.anthropic.com/news/claude-sonnet-4-5"
          }
        ],
        "sample": true
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "items": [
          {
            "title": "Claude Code 增加检查点与原生 VS Code 扩展",
            "summary": "我最在意检查点：让 AI 放手干之前，先给自己留条退路。",
            "source": "Anthropic",
            "sourceDate": "2025-09-29",
            "url": "https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously"
          }
        ],
        "sample": true
      }
    ]
  },
  {
    "date": "2025-08-07",
    "editions": [
      {
        "id": "am",
        "title": "发哥早报",
        "time": "06:00",
        "items": [
          {
            "title": "OpenAI 发布 GPT-5",
            "summary": "不用反复选模型是好事，但真正省不省心，还得看复杂任务里的表现。",
            "source": "OpenAI",
            "sourceDate": "2025-08-07",
            "url": "https://openai.com/index/introducing-gpt-5/"
          }
        ],
        "sample": true
      },
      {
        "id": "pm",
        "title": "发哥晚报",
        "time": "18:00",
        "items": [
          {
            "title": "GPT-5 面向开发者开放",
            "summary": "开发者不只看分数。我会先对比工具调用是否稳定，再看速度和成本。",
            "source": "OpenAI",
            "sourceDate": "2025-08-07",
            "url": "https://openai.com/index/introducing-gpt-5-for-developers/"
          }
        ],
        "sample": true
      }
    ]
  }
]
// NEWS_DATA_END
;
// Historical examples remain a fallback until a populated real edition is available.
export function visibleNewsDays(days=newsDays){
 const valid=Array.isArray(days)?days.filter(d=>d&&typeof d.date==='string'&&Array.isArray(d.editions)).map(d=>({...d,editions:d.editions.filter(e=>e&&Array.isArray(e.items)&&e.items.length)})):[];
 const hasReal=valid.some(d=>d.editions.some(e=>e.sample!==true));
 return valid.map(d=>({...d,editions:d.editions.filter(e=>!hasReal||e.sample!==true)})).filter(d=>d.editions.length).sort((a,b)=>b.date.localeCompare(a.date));
}
export function defaultNewsDate(today,days=newsDays){const dates=visibleNewsDays(days).map(d=>d.date);return dates.includes(today)?today:dates[0]??null;}
