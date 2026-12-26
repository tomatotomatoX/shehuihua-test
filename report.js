(function (global) {
  'use strict';

  const TIERS = [
    { min: 0, max: 44, id: 1, name: '原生自然态', shortName: '原生自然', range: '0–44', color: '#64748B', tag: '象牙塔保护区' },
    { min: 45, max: 59, id: 2, name: '职场萌新态', shortName: '萌新试水', range: '45–59', color: '#D97706', tag: '半社会化试水' },
    { min: 60, max: 74, id: 3, name: '清醒适应态', shortName: '清醒适应', range: '60–74', color: '#2B5B84', tag: '懂规则守底线' },
    { min: 75, max: 87, id: 4, name: '游刃有余态', shortName: '游刃有余', range: '75–87', color: '#2D6A4F', tag: '高阶社会人' },
    { min: 88, max: 100, id: 5, name: '松弛掌控态', shortName: '松弛掌控', range: '88–100', color: '#C84B31', tag: '人间清醒操盘手' }
  ];

  const ARCHETYPES = {
    deer: {
      id: 'deer',
      emoji: '🦌',
      shortTitle: '森林小鹿',
      roleTag: '象牙塔遗民',
      title: '森林小鹿 · 象牙塔遗民',
      subtitle: '眼里有光，但还没学会给现实世界装“防撞条”',
      manifestation: '真诚直球、习惯按对错逻辑办事，在复杂人情局里反应偏慢',
      caution: '容易把客套当承诺、把职场当学校，在利益分配与甩锅时措手不及',
      quote: '“我以为只要把事做对、对人真诚就够了，没想到成人世界考的是另一套题。”',
      keywords: ['#学生思维残留', '#直球易吃暗亏', '#真诚底色', '#社会化新手村'],
      summary: '你的内核非常干净、重感情且习惯按“公平与对错”理解世界。这让你在亲密关系里极其珍贵，但在职场和复杂熟人局里，容易听不出客套话背后的留白，也常常因为“怕麻烦/不好意思”错过维护自己权益的最佳窗口。',
      deepMechanism: '长期处在规则透明的环境里，让你默认“只要我足够认真，别人就会公平待我”。面对模糊的潜台词或暗处的利益博弈，你的第一反应往往是困惑或退缩，而不是调用规则工具反制。',
      behaviorSlices: [
        '听到别人说“改天约饭”“这方案挺有想法”，会真的按字面意思去准备或傻等；',
        '帮了别人大忙或干了最苦的活，却不好意思在公开场合留名，默认领导“应该看得到”；',
        '面对消费纠纷、押金克扣或窗口踢皮球时，本能想逃避冲突，宁愿自己吃点亏算了。'
      ],
      breakthrough: '先从“书面留痕”练起：不需要你立刻变得八面玲珑，只要养成“口头答应的事补一条文字确认”的习惯，就能挡掉 70% 的职场暗亏。',
      strength: '真诚度极高、没有弯弯绕绕，遇到同频的良师益友时极易建立深度信任。',
      risk: '容易把职场当校园、把领导当老师、把客套当承诺，在利益博弈或突然甩锅中措手不及。',
      quadrantName: '象牙塔直球区'
    },
    sponge: {
      id: 'sponge',
      emoji: '🧽',
      shortTitle: '温柔海绵',
      roleTag: '委屈讨好者',
      title: '温柔海绵 · 委屈讨好者',
      subtitle: '明明看得懂空气，却总靠委屈自己来维持场面',
      manifestation: '能敏锐感知他人情绪并维持体面，但在冲突面前习惯性退让',
      caution: '关键时刻容易妥协接锅，事后深夜反复复盘委屈、精神内耗偏高',
      quote: '“我不是听不懂潜台词，我只是太怕气氛变僵，所以总是先退一步。”',
      keywords: ['#读懂空气却不敢拒', '#隐性高内耗', '#老好人防线薄弱', '#情绪透支预警'],
      summary: '你其实并不“迟钝”，相反，你对他人情绪和微妙气氛极其敏感。问题在于你把“不让别人不舒服”排在了“保护自己”之前——别人丢来的杂活、情绪垃圾和越界试探，你往往下意识先用自己的精力去吸收，事后才在深夜反复复盘内耗。',
      deepMechanism: '你内心把“温和好相处”与“人际安全感”绑定得太深，潜意识里害怕一旦拒绝或亮出锋芒就会破坏关系。但现实恰恰相反：没有棱角的退让只会降低别人越界的成本，换来虚假的和平。',
      behaviorSlices: [
        '明明手头已经忙不过来，同事笑嘻嘻递过来杂活时，嘴上还是比脑子更快说了“好吧”；',
        '对方半天没回微信却发了朋友圈，你会忍不住回看聊天记录，反思是不是自己哪句话说错了；',
        '在利益与面子冲突时习惯先保场面，等事情过去后才越想越委屈：“凭什么每次让步的都是我？”'
      ],
      breakthrough: '练习“温和露锋芒”：拒绝别人时不需要长篇大论道歉自证，用“先肯定 + 客观工期卡死 + 给个模板让他自己弄”替代硬扛。适度的边界反而让人更尊重你。',
      strength: '共情力强、极具亲和力，与你合作的人通常觉得省心温和，几乎不会产生正面冲突。',
      risk: '长期“低边界+高顺从”会吸引擅长试探底线的人，导致活干得最多、功劳最小、心理耗能爆表。',
      quadrantName: '隐忍讨好内耗区'
    },
    hedgehog: {
      id: 'hedgehog',
      emoji: '🦔',
      shortTitle: '带刺刺猬',
      roleTag: '清醒反骨派',
      title: '带刺刺猬 · 清醒反骨派',
      subtitle: '看透了人情世故，但懒得配合演这场成年人剧本',
      manifestation: '自我边界清晰、不吃画饼，面对越界倾向于直球反击或冷处理',
      caution: '锋芒过于外露容易增加沟通阻力，偶尔因“懒得给台阶”暗中树敌',
      quote: '“你可以说我不够圆滑，但别想拿人情世故来道德绑架我。”',
      keywords: ['#边界感拉满', '#拒绝精神PUA', '#直球硬核', '#防备值偏高'],
      summary: '你拥有极强的自我意识与反PUA雷达，绝不吃画饼、也很难被白嫖。但你往往倾向于用“直接拆穿”或“冷处理硬刚”来捍卫边界，虽然当下解气且避免了委屈自己，却偶尔会在不必要的小事上增加人际摩擦成本。',
      deepMechanism: '你对虚伪客套和职场潜规则有天然的生理性反感，认为“委婉就是讨好”。因此你用坚硬的外壳提前把所有试探挡在门外，却也顺带把一些本来可以通过低成本场面话换来的合作资源推开了。',
      behaviorSlices: [
        '面对领导群里画饼或亲戚饭局催婚，脸上很难装出配合的微笑，甚至想直接一句反问把天聊死；',
        '发现方案有漏洞或职责不清时，习惯直奔对错硬刚，不太顾及在场相关方的面子与下台路径；',
        '对无效社交零容忍，宁可被背后议论“高冷难搞”，也绝不违心陪笑半小时。'
      ],
      breakthrough: '把“硬刺”升级为“太极软甲”：立场依然寸步不让，但开口前先垫半句场面缓冲话（如“理解你的难处，不过流程上确实卡死了”），用最低成本换取最少阻力。',
      strength: '内核清醒独立、不易被拿捏、执行果断，能守住核心利益与个人时间。',
      risk: '过于直白容易在暗处树敌或被贴上“难合作”的标签，其实只需加一层柔软外壳，效率会翻倍。',
      quadrantName: '清醒硬核防御区'
    },
    chameleon: {
      id: 'chameleon',
      emoji: '🦎',
      shortTitle: '精致变色龙',
      roleTag: '过度社会化优等生',
      title: '精致变色龙 · 过度社会化优等生',
      subtitle: '对外滴水不漏满级体面，对内却常常戴着面具感到疲惫',
      manifestation: '极擅长读空气与照顾全场体面，但“社会面具”远超“真实舒适度”',
      caution: '长期压抑真实情绪维持完美人设，极易出现“过度社会化倦怠”',
      quote: '“我的职业微笑已经练成肌肉记忆，只有关上门的那一刻才敢做回自己。”',
      keywords: ['#八面玲珑', '#客我过载', '#体面但易累', '#需要松弛感出口'],
      summary: '你的社会化规则掌握得非常熟练，几乎能在任何场域迅速切换得体人设，让人挑不出半点毛病。但你的“客我（社会面具）”比“主我（真实自我）”跑得太快，习惯用高标准迎合场域期待，长期下来容易产生“过度社会化后的空心疲惫感”。',
      deepMechanism: '你太懂得成年人世界的评价体系，以至于把“让人省心、场面完美”内化成了对自己的强制KPI。你赢下了几乎所有外部印象分，却把情绪消化的账单全留给了下班后的自己。',
      behaviorSlices: [
        '哪怕内心已经极度社恐或烦躁，在饭局和会议上依然能自动开启得体微笑、主动暖场接话；',
        '别人找你帮忙或倾诉时，你总能给出满分情绪价值，挂断后却累得一句话都不想说；',
        '很少在熟人或同事面前暴露脆弱与不满，习惯把所有事情处理得滴水不漏再独自断电恢复。'
      ],
      breakthrough: '刻意练习“60分体面”：在非核心利益场合主动卸下暖场责任，允许冷场、允许慢回消息、允许偶尔做个“没那么周到”的普通人，把能量省给真正重要的人和事。',
      strength: '极高的场景适配度、向上管理与场面润滑能力，几乎能在任何组织里快速站稳脚跟。',
      risk: '警惕把“体面”变成另一种自我绑架，记得在非关键场合允许自己松弛一点、不那么完美。',
      quadrantName: '高适配低松弛区'
    },
    climber: {
      id: 'climber',
      emoji: '🧭',
      shortTitle: '稳健破局者',
      roleTag: '进阶社会人',
      title: '稳健破局者 · 进阶社会人',
      subtitle: '已摸清大半生存法则，正从“会应付”向“能主导”跃迁',
      manifestation: '具备成熟社交常识与闭环意识，但在高压利益冲突时偶有顾虑',
      caution: '面对熟人或上级临时施压时容易松口，需强化博弈主动权',
      quote: '“不再用情绪对抗规则，而是开始学会借用规则保护自己。”',
      keywords: ['#稳态成长中', '#务实清醒', '#有分寸有底线', '#高潜力玩家'],
      summary: '你已经顺利跨过了“象牙塔水土不服期”，面对大部分职场协作、人情来往和现实问题都能理性拆解、留有余地。虽然在个别高压修罗场（如公开冲突、硬核谈利益或亲戚连环盘问）里还会偶尔犹豫，但整体已经具备很强的成年人抗打能力。',
      deepMechanism: '你已经建立起清晰的“职场剧本思维”，知道什么时候该配合、什么时候该留痕。目前的卡点主要集中在“从防守转向主动争取”——守住底线没问题，但在主动谈筹码、把隐性付出变现为主导权上还可以更大胆半步。',
      behaviorSlices: [
        '日常跨部门协作靠谱省心，但在功劳归属模糊或老板画饼谈绩效时，偶尔还是抹不开面子直接追问兑现标准；',
        '能听出大部分潜台词，也能避开明显的坑，但面对笑脸熟人的软磨硬泡时偶尔还会心软松口；',
        '遇到突发批评能先稳住情绪解决问题，只是事后偶尔还会花一点时间消化不爽。'
      ],
      breakthrough: '把你的核心优势迁移到最薄弱的那 1 个维度上：下次谈任务或遇到临时加活时，先用一句“我确认下优先级和资源置换”亮出筹码意识，你会立刻感受到掌控感跃升。',
      strength: '在“真诚”与“世故”之间找到了不错的平衡点，靠谱、好沟通且不容易被轻易忽悠。',
      risk: '补齐最薄弱的 1–2 个短板维度后，你会明显感受到人际摩擦大幅下降、资源掌控力跃升。',
      quadrantName: '体面掌控进阶区'
    },
    architect: {
      id: 'architect',
      emoji: '🦊',
      shortTitle: '松弛操盘手',
      roleTag: '高阶社会化大师',
      title: '松弛操盘手 · 高阶社会化大师',
      subtitle: '穿着“社会化大衣”在雨里行走，既护住自己又不伤和气',
      manifestation: '看破不说破、做事有闭环，能在低摩擦高体面中稳稳拿住主导权',
      caution: '能力越强越容易被当成团队“万能兜底侠”，注意筛选精力投向',
      quote: '“真正的成熟不是变得市侩，而是看透规则之后，依然有底气选择温柔且坚定。”',
      keywords: ['#低摩擦高体面', '#课题分离王者', '#利他且利己', '#顶级松弛感'],
      summary: '你实现了社会化最难得的平衡——既有敏锐的空气洞察、闭环执行与利益博弈手腕，又保持了极低的精神内耗和清晰的自我边界。你能主动降低别人与你打交道的成本，同时绝不牺牲核心底线，是职场和生活里公认的“靠谱狠人”。',
      deepMechanism: '你深刻理解米德所说的“主我”与“客我”分离：人情世故对你而言只是一件随穿随脱的工具大衣，而不是束缚真我的枷锁。你不指望靠讨好换尊重，也不靠发脾气立威，而是用高确定性和规则筹码说话。',
      behaviorSlices: [
        '拒绝不合理要求时依然笑意盈盈、给足台阶与替代路径，让人被拒了也挑不出半点刺；',
        '重要协作节点天然自带“书面留痕 + 备选方案 + 向上同步”，既保护自己又让合作方极度省心；',
        '面对他人情绪宣泄或背后议论能瞬间完成课题分离，内心毫无波澜，绝不把垃圾情绪带回家。'
      ],
      breakthrough: '你已无需补基础课，重点在于“精力杠杆管理”：识别并远离长期消耗型关系，把你稀缺的闭环能力与人情筹码投资在高回报的合作者身上。',
      strength: '四两拨千斤的沟通艺术、极稳的情绪内核、高可预期性，能把复杂局势导向双赢。',
      risk: '能力越强越容易成为团队的“万能兜底侠”，注意筛选值得投入精力的关系，把善意留给对的人。',
      quadrantName: '体面掌控大师区'
    }
  };

  const DIM_DIAGNOSIS = {
    insight: {
      spotStrong: '你能迅速捕捉弦外之音与场域微表情，别人还在听字面意思，你已经摸清真实意图。',
      spotWeak: '信息差与潜台词。容易把客套当承诺、把试探当真心，事后才反应过来掉坑。',
      high: '你的“空气雷达”极其灵敏，能迅速听出客套话、职场暗示与隐性情绪，几乎不会在关键场合踩雷。',
      mid: '大部分明面信号你都能接住，但在高频潜台词或复杂多人局里，偶尔还会按字面意思理解。',
      low: '你习惯直来直去、按字面解读信息，容易把别人的客套当承诺，或忽略气氛微妙转冷的信号。',
      tip: '练习“延迟3秒回应法”：听到模糊评价（如“挺有想法”“回头再说”）先别急着当真或焦虑，先追问明确的时间点或交付标准。'
    },
    boundary: {
      spotStrong: '分寸感清晰，既不越界干涉他人，也能用得体的方式把越界索取挡在门外。',
      spotWeak: '熟人软磨与临时塞活。知道要守边界，但面对笑脸同事或长辈施压时容易心软松口。',
      high: '你掌握了“温柔而坚定”的拒绝艺术，既不会陷入无底线讨好，也不会因为划清界限把关系搞僵。',
      mid: '面对陌生人你能守住底线，但面对熟人、长辈或笑脸相迎的同事时，仍容易因心软而临时退让。',
      low: '你的边界防线偏薄弱，常在“不好意思拒绝”和“忍无可忍爆发”两个极端之间反复消耗。',
      tip: '记住拒绝公式：“先肯定/给台阶 + 客观不可抗工期 + 轻量自助模板”，拒绝后绝不反复解释自证。'
    },
    strategy: {
      spotStrong: '筹码与留痕意识在线，懂得用流程保护成果、把隐性付出转化为可见价值。',
      spotWeak: '谈钱谈功劳羞耻。一涉及利益分配或画饼谈判就不好意思开口，常把自己的贡献说小。',
      high: '你具备清晰的资源置换与留痕意识，懂得用规则和书面共识保护劳动成果，不易吃哑巴亏。',
      mid: '你明白职场有博弈规则，但有时抹不开面子主动谈利益或展示功劳，容易让付出被低估。',
      low: '你偏重“埋头苦干”的学生思维，容易轻信口头承诺或羞于谈条件，成果很容易被顺手收割。',
      tip: '关键节点养成“口头配合 + 群内文字纪要留痕”习惯；做完难活主动发一页结构化复盘，让功劳自然留名。'
    },
    emotion: {
      spotStrong: '情绪稳态与钝感力出色，在高压冲突下能迅速剥离情绪、稳住局面。',
      spotWeak: '隐性情绪反刍。表面能忍住不发火，但很多委屈是硬压下去的，事后容易反复内耗。',
      high: '你的情绪内核很稳，擅长把“事情的对错”与“对我的否定”剥离开，具备极佳的钝感力与松弛感。',
      mid: '日常状态稳健，但在遭遇公开批评、已读不回或不公平评价时，仍会被短暂卷入自我怀疑。',
      low: '你容易过度解读他人的眼神、语气和回复速度，把别人的课题扛在自己肩上，隐性心理耗能偏高。',
      tip: '启用“剧本视角”：把人际摩擦当成游戏里的 NPC 机制而不是针对你个人的审判，默念“这是他的课题，不是我的错”。'
    },
    etiquette: {
      spotStrong: '自带社交润滑感，懂得看破不说破、给足台阶，别人与你合作成本极低。',
      spotWeak: '场面缓冲话术。抗拒客套寒暄或直球拆台，容易在无意间让气氛瞬间凝固。',
      high: '你深谙“看破不说破、做人留一线”的润滑之道，让人与你打交道觉得如沐春风、极低摩擦。',
      mid: '基本礼数周全，但在冷场破冰、人情随礼或处理面子问题时，偶尔会觉得应付起来有点累。',
      low: '你不太擅长（或本能抗拒）成年人世界的客套与台阶艺术，有时一句大实话就容易让场面冷掉。',
      tip: '不必勉强自己变得虚伪，只需备好 3 句万能礼貌缓冲语（如“确实不容易”“很有参考价值”），就能省掉 80% 摩擦。'
    },
    execution: {
      spotStrong: '闭环交付与现实摆平能力极强，无论职场卡点还是线下维权都能按规则拿下。',
      spotWeak: '线下交涉与提前预警。遇到卡壳或退租维权容易拖延犯怵，缺少“先礼后兵”脚本。',
      high: '你拥有极强的闭环思维与现实解决力，无论职场卡点还是线下办事维权，都能按规则稳妥推进。',
      mid: '常规任务推进靠谱，但在遇到推诿扯皮、需要强硬交涉或陌生线下流程时，容易犯怵拖延。',
      low: '面对需要陌生沟通、讨价还价或维权交涉的现实事务时，你容易产生逃避心理或宁愿花钱消灾。',
      tip: '把棘手事务拆成“查规则 -> 留证据 -> 先礼后兵提诉求”三步脚本，用流程替代情绪，底气会瞬间倍增。'
    }
  };

  const SCRIPT_BANK = {
    insight: [
      {
        scene: '领导说“方案有想法，咱们晚点再碰”',
        subtext: '潜台词：核心方向或细节还没过关，但不想直接打脸，等你自己发现问题。',
        reply: '“收到！我刚复盘了一下，发现【核心数据/执行成本】这两块可以更扎实，我准备了 A/B 两版优化方案，您看下午 3 点方便花 10 分钟过一下吗？”'
      },
      {
        scene: '同事/前辈说“回头有空一起吃个饭”',
        subtext: '潜台词：高情商散场句号，不是正式日程邀约。',
        reply: '“太好了，今天聊得特别受启发！等后面有合适机会我提前跟您约，您先忙～”'
      }
    ],
    boundary: [
      {
        scene: '同事笑嘻嘻让你顺手做不属于你的杂活',
        subtext: '核心策略：先肯定对方夸奖，再用客观工期拒绝，附赠轻量自助工具。',
        reply: '“哈哈谢谢认可！不过我今天手头这个交付节点卡得很死，实在腾不出手。我把平时顺手的模板发你，直接套用十几分钟就能搞定～”'
      },
      {
        scene: '亲戚当众盘问工资、催婚、攀比',
        subtext: '核心策略：模糊自嘲 + 迅速把聚光灯转回对方身上。',
        reply: '“嗨，勉强够吃喝，全靠国家政策好！不说我了，阿姨您今年气色看着真年轻，平时是不是天天跳操/注重养生呀？”'
      }
    ],
    strategy: [
      {
        scene: '对方口头让你跳过流程先执行“出事算我的”',
        subtext: '核心策略：嘴上极度配合，手里立刻留痕。',
        reply: '“没问题，我马上配合推进！为了方便后续大家同步进度，我在群里发个简短文字纪要确认下本次跳过 XX 环节直接上线，麻烦您回个收到我这边立刻点发布。”'
      },
      {
        scene: '老板画大饼说“今年先扛着，明年给你升”',
        subtext: '核心策略：不拆台不冷场，顺手把虚饼落成书面标准与当下资源。',
        reply: '“感谢老板信任，这个新方向我也挺看好！为了不辜负期待，我这周把阶段目标和需要达成的核心指标写个对齐文档发您看看，顺便也请您帮我协调下 XX 资源支持。”'
      }
    ],
    emotion: [
      {
        scene: '工作群里被领导误解/严厉 @ 批评',
        subtext: '核心策略：公域先兜底稳局，私域再冷静还原事实，绝不在大群情绪化对线。',
        reply: '【群里】“收到，我立刻核对定位问题，半小时内同步修复方案。” → 【私聊】“老板，问题已解决；顺便同步下本次流程的时间线，方便后续咱们把上游交接卡点堵上。”'
      },
      {
        scene: '被拉入八卦站队或吐槽大会',
        subtext: '核心策略：只回应情绪，不输出可被转述的观点。',
        reply: '“听起来最近确实挺折腾的，换谁都累。先喝口水喘口气吧，我这边刚好有个消息要回，回头聊哈～”'
      }
    ],
    etiquette: [
      {
        scene: '不太熟的同事发婚礼请柬，你不想去',
        subtext: '核心策略：给足面子 + 不可抗理由 + 按当地/职场标准随小礼买清净。',
        reply: '“哇恭喜恭喜！真巧那天家里早就定了重要行程实在赶不过去，太遗憾了！一点小心意沾沾喜气，祝你们百年好合！”'
      },
      {
        scene: '饭局冷场或不想接尴尬话题',
        subtext: '核心策略：借物转场，把话题引向人人可聊的轻松安全区。',
        reply: '“这道菜火候做得真不错，大家快趁热尝尝！对了王哥，听说您平时特别懂茶/爱自驾，最近有推荐的好去处吗？”'
      }
    ],
    execution: [
      {
        scene: '项目因上游卡壳可能延期',
        subtext: '核心策略：绝不在截止前最后一秒暴雷，带着方案提前预警。',
        reply: '“同步一下进度：目前卡在 XX 环节（原定昨日交付尚未到达）。我拟了两套备选：方案A先交核心模块保证主流程；方案B麻烦您帮忙协调对方今日 16 点前给齐，您看咱们拍板哪套？”'
      },
      {
        scene: '退租押金被无理扣除或消费维权',
        subtext: '核心策略：情绪归零，证据+条款+合规路径三连击。',
        reply: '“您好，我这边保留了入住时的完整视频与合同第 X 条，墙面属于正常自然损耗而非人为破坏。咱们按合同来最省事，如果今天无法达成一致，我这边只能按流程提交社区调解和 12345/税务及小额维权通道处理了，大家其实都没必要折腾。”'
      }
    ]
  };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function estimatePercentile(totalScore) {
    const z = (totalScore - 63) / 14.5;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.39894228 * Math.exp(-0.5 * z * z);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    p = z > 0 ? 1 - p : p;
    return clamp(Math.round(p * 100), 3, 99);
  }

  function evaluate(answersMap) {
    const { DIMENSIONS, SCENES, QUESTIONS } = global.SocialTest;

    const dimStats = {};
    DIMENSIONS.forEach(d => {
      dimStats[d.id] = { id: d.id, name: d.name, short: d.short, icon: d.icon, color: d.color, benchmark: d.benchmark, raw: 0, max: 0, min: 0, score: 0 };
    });

    const sceneStats = {};
    SCENES.forEach(s => {
      sceneStats[s.id] = { id: s.id, name: s.name, icon: s.icon, raw: 0, max: 0, min: 0, score: 0, count: 0 };
    });

    const styleCounts = { diplomat: 0, rebel: 0, pleaser: 0, naive: 0 };
    let totalRaw = 0;
    let totalMin = 0;
    let totalMax = 0;
    let maskSum = 0;
    let selfSum = 0;
    let answeredCount = 0;

    QUESTIONS.forEach(q => {
      const optIdx = answersMap[q.id];
      const opt = q.options[optIdx];
      if (!opt) return;
      answeredCount++;

      dimStats[q.dim].raw += opt.score;
      dimStats[q.dim].min += 1;
      dimStats[q.dim].max += 4;

      sceneStats[q.scene].raw += opt.score;
      sceneStats[q.scene].min += 1;
      sceneStats[q.scene].max += 4;
      sceneStats[q.scene].count += 1;

      styleCounts[opt.style] = (styleCounts[opt.style] || 0) + 1;

      totalRaw += opt.score;
      totalMin += 1;
      totalMax += 4;
      maskSum += opt.mask;
      selfSum += opt.self;
    });

    const toHundred = (raw, min, max) => {
      if (max <= min) return 0;
      const ratio = (raw - min) / (max - min);
      return Math.round(18 + ratio * 82);
    };

    const dimList = DIMENSIONS.map(d => {
      const st = dimStats[d.id];
      st.score = toHundred(st.raw, st.min, st.max);
      st.level = st.score >= 78 ? 'high' : (st.score >= 56 ? 'mid' : 'low');
      st.levelLabel = st.score >= 78 ? '核心强项' : (st.score >= 56 ? '能用但需稳' : '优先补课');
      st.diagnosis = DIM_DIAGNOSIS[d.id][st.level];
      st.spotStrong = DIM_DIAGNOSIS[d.id].spotStrong;
      st.spotWeak = DIM_DIAGNOSIS[d.id].spotWeak;
      st.tip = DIM_DIAGNOSIS[d.id].tip;
      st.diffFromBench = st.score - d.benchmark;
      return st;
    });

    const sceneList = SCENES.map(s => {
      const st = sceneStats[s.id];
      st.score = toHundred(st.raw, st.min, st.max);
      st.status = st.score >= 78 ? '游刃有余' : (st.score >= 58 ? '稳中带坑' : '高危易伤');
      st.statusClass = st.score >= 78 ? 'good' : (st.score >= 58 ? 'mid' : 'warn');
      return st;
    });

    const totalScore = toHundred(totalRaw, totalMin, totalMax);
    const percentile = estimatePercentile(totalScore);
    const tier = TIERS.find(t => totalScore >= t.min && totalScore <= t.max) || TIERS[2];

    const maskScore = toHundred(maskSum, answeredCount, answeredCount * 4);
    const selfScore = toHundred(selfSum, answeredCount, answeredCount * 4);

    // Calibrated 5..98 quadrant coordinates so all 4 archetypes map 1:1 to their 4 quadrants
    const toCentered = (score18to100) => clamp(Math.round(((score18to100 - 18) / 82) * 90 + 8), 5, 98);

    const xScore = toCentered(
      maskScore * 0.62 +
      dimStats.etiquette.score * 0.16 +
      dimStats.insight.score * 0.12 +
      dimStats.strategy.score * 0.10
    );
    const yScore = toCentered(
      selfScore * 0.48 +
      dimStats.boundary.score * 0.22 +
      dimStats.emotion.score * 0.18 +
      dimStats.execution.score * 0.12
    );

    const stylePct = {
      diplomat: Math.round((styleCounts.diplomat / Math.max(1, answeredCount)) * 100),
      rebel: Math.round((styleCounts.rebel / Math.max(1, answeredCount)) * 100),
      pleaser: Math.round((styleCounts.pleaser / Math.max(1, answeredCount)) * 100),
      naive: 0
    };
    stylePct.naive = Math.max(0, 100 - stylePct.diplomat - stylePct.rebel - stylePct.pleaser);

    const maskSelfGap = Math.max(0, maskScore - selfScore);
    const frictionIndex = clamp(
      Math.round(
        stylePct.pleaser * 0.65 +
        maskSelfGap * 0.9 +
        (100 - dimStats.emotion.score) * 0.35 +
        (100 - dimStats.boundary.score) * 0.25
      ),
      10,
      96
    );

    let archetypeKey = 'climber';
    if (totalScore >= 82 && yScore >= 68 && xScore >= 68) {
      archetypeKey = 'architect';
    } else if (maskScore >= 70 && maskScore - selfScore >= 14 && (stylePct.pleaser >= 20 || frictionIndex >= 55)) {
      archetypeKey = 'chameleon';
    } else if (stylePct.pleaser >= 32 || (xScore >= 48 && yScore < 48)) {
      archetypeKey = 'sponge';
    } else if ((yScore >= 50 && xScore < 50) || (stylePct.rebel >= 42 && xScore < 62)) {
      archetypeKey = 'hedgehog';
    } else if (totalScore < 56 && yScore < 50) {
      archetypeKey = 'deer';
    } else {
      archetypeKey = 'climber';
    }

    const sortedDims = [...dimList].sort((a, b) => b.score - a.score);
    const topDims = sortedDims.slice(0, 2);
    const weakDims = sortedDims.slice(-2).reverse();

    const isAllHigh = weakDims[0].score >= 80;
    // 3 Quick-Decision Cards (handles both normal profiles and all-high 80+ profiles cleanly)
    const decisionCards = [
      {
        badge: '🔎 你最先被看见的王牌',
        title: `${topDims[0].name} · ${topDims[0].score}分`,
        color: '#2D6A4F',
        desc: topDims[0].spotStrong
      },
      isAllHigh
        ? {
            badge: '🛡️ 高阶防透支提醒',
            title: `六维均衡高分（最低项亦达 ${weakDims[0].score}分）`,
            color: '#9A6B16',
            desc: '你几乎没有明显能力短板，唯一要防的是“能者多劳陷阱”——别因为太省心靠谱而被动接管他人的课题。'
          }
        : {
            badge: '⚠️ 你最容易吃亏的环节',
            title: `${weakDims[0].name} · ${weakDims[0].score}分`,
            color: '#C84B31',
            desc: weakDims[0].spotWeak
          },
      isAllHigh
        ? {
            badge: '🧭 这一周的精力杠杆主线',
            title: `主动做减法，放大「${topDims[0].short}」复利`,
            color: '#2B5B84',
            desc: `无需额外补短板，建议本周温和推掉 1 件低价值消耗型事务，把你的【${topDims[0].name}】优势聚焦在核心目标上。`
          }
        : {
            badge: '🧭 这一周的最小阻力主线',
            title: `先稳「${weakDims[0].short}」，借力「${topDims[0].short}」`,
            color: '#2B5B84',
            desc: `先把【${weakDims[0].name}】止损练稳，用你的优势项【${topDims[0].name}】做支撑；【${weakDims[1].name}】放到第二周处理，体感改变最快。`
          }
    ];

    const recommendedScripts = [];
    const targetDimIds = [weakDims[0].id, weakDims[1].id, sortedDims[3].id];
    targetDimIds.forEach((dimId, idx) => {
      const bank = SCRIPT_BANK[dimId] || [];
      const dimMeta = dimStats[dimId];
      bank.slice(0, idx < 2 ? 2 : 1).forEach(item => {
        recommendedScripts.push({
          dimName: dimMeta.name,
          dimIcon: dimMeta.icon,
          dimColor: dimMeta.color,
          scene: item.scene,
          subtext: item.subtext,
          reply: item.reply
        });
      });
    });

    const actionPlan = [
      {
        phase: 'Day 1–4 · 优先止损期（第一优先级）',
        focus: `针对最易吃亏项【${weakDims[0].name} · ${weakDims[0].score}分】`,
        task: weakDims[0].tip
      },
      {
        phase: 'Day 5–9 · 轻量补强期（第二周重点）',
        focus: `针对次短板【${weakDims[1].name} · ${weakDims[1].score}分】`,
        task: weakDims[1].tip
      },
      {
        phase: 'Day 10–14 · 优势迁移期',
        focus: `借力王牌【${topDims[0].name} · ${topDims[0].score}分】`,
        task: `把你的「${topDims[0].name}」优势迁移到【${sceneList.slice().sort((a, b) => a.score - b.score)[0].name}】场景中：本周刻意完成 1 次“提前文字留痕”或“温和拒绝并给替代方案”，完成后给自己正向复盘。`
      }
    ];

    const shareCopy =
      `刚测完 24 题《社会化成熟度深度评估》，我的总分 ${totalScore} 分（超越 ${percentile}%），画像是【${ARCHETYPES[archetypeKey].emoji} ${ARCHETYPES[archetypeKey].title}】！\n` +
      `✨ 最强底牌：${topDims[0].name}（${topDims[0].score}分）\n` +
      `⚠️ 易吃亏项：${weakDims[0].name}（${weakDims[0].score}分）\n` +
      `💬 ${ARCHETYPES[archetypeKey].quote}\n` +
      `#社会化程度测试 #职场生存法则 #读懂空气 #边界感 #人间清醒`;

    return {
      createdAt: Date.now(),
      totalScore,
      percentile,
      tier,
      tiers: TIERS,
      archetype: ARCHETYPES[archetypeKey],
      decisionCards,
      dimensions: dimList,
      sortedDims,
      topDims,
      weakDims,
      scenes: sceneList,
      quadrant: { x: xScore, y: yScore },
      maskScore,
      selfScore,
      frictionIndex,
      styleCounts,
      stylePct,
      recommendedScripts,
      actionPlan,
      shareCopy
    };
  }

  global.SocialTest = global.SocialTest || {};
  global.SocialTest.TIERS = TIERS;
  global.SocialTest.ARCHETYPES = ARCHETYPES;
  global.SocialTest.evaluate = evaluate;
})(window);
