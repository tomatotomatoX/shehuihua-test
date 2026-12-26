(function (global) {
  'use strict';

  const DIMENSIONS = [
    {
      id: 'insight',
      name: '空气洞察',
      short: '洞察',
      icon: '👁️',
      color: '#2B5B84',
      benchmark: 66,
      desc: '捕捉潜台词、读懂场域情绪与未说出口的真实意图'
    },
    {
      id: 'boundary',
      name: '边界防御',
      short: '边界',
      icon: '🛡️',
      color: '#C84B31',
      benchmark: 60,
      desc: '体面拒绝越界索取、守住底线与课题分离的能力'
    },
    {
      id: 'strategy',
      name: '利益博弈',
      short: '博弈',
      icon: '⚖️',
      color: '#C69749',
      benchmark: 62,
      desc: '利弊权衡、向上管理、留痕自保与资源互换思维'
    },
    {
      id: 'emotion',
      name: '情绪内核',
      short: '内核',
      icon: '🧘',
      color: '#2D6A4F',
      benchmark: 64,
      desc: '去学生思维、抗画饼抗内耗与冲突中的稳态定力'
    },
    {
      id: 'etiquette',
      name: '人情体面',
      short: '体面',
      icon: '🤝',
      color: '#7B5EA7',
      benchmark: 68,
      desc: '看破不说破、给足台阶与降低他人打交道成本'
    },
    {
      id: 'execution',
      name: '现实行动力',
      short: '行动',
      icon: '⚡',
      color: '#D97706',
      benchmark: 63,
      desc: '闭环交付、线下办事谈判与按规则解决问题的硬实力'
    }
  ];

  const SCENES = [
    { id: 'work_up', name: '职场向上与汇报', icon: '💼' },
    { id: 'work_peer', name: '同事协作与防锅', icon: '🧩' },
    { id: 'social_kin', name: '饭局人情与亲戚局', icon: '🍵' },
    { id: 'life_real', name: '现实办事与边界维权', icon: '🧭' }
  ];

  // style: diplomat(体面破局) | rebel(清醒硬刚) | pleaser(隐忍内耗) | naive(纯真直球)
  // score: 1~4 社会化成熟度分值; maskDelta(客我适应) / selfDelta(主我保全)
  const QUESTIONS = [
    // ================= 维度 1：空气洞察 (4题) =================
    {
      id: 1,
      dim: 'insight',
      scene: 'work_up',
      tag: '潜台词解码',
      text: '你把改了三版的方案发给领导，领导隔了半小时回复：“辛苦了，整体方向有想法，咱们晚点再碰一下。”你第一反应更接近？',
      options: [
        {
          label: '觉得领导肯定了方向，开心松口气，等他主动叫自己开会',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 3
        },
        {
          label: '瞬间焦虑觉得自己写得太烂，开始反复内耗是不是要被裁了',
          score: 2,
          style: 'pleaser',
          mask: 2,
          self: 1
        },
        {
          label: '听出“还有硬伤没直说”，提前自查核心数据与2个备选改法，顺手预约具体对齐时间',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '直接追问：“具体哪块不满意？您现在发文字给我我直接改”',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 4
        }
      ]
    },
    {
      id: 2,
      dim: 'insight',
      scene: 'social_kin',
      tag: '社交客套识别',
      text: '刚认识不久的行业前辈在聚会散场时笑着说：“今天聊得很开心，回头找时间单独约顿饭！”你会怎么做？',
      options: [
        {
          label: '礼貌回一句“好呀，随时向您请教”，同时明白这大概率是礼貌收尾，不强行追约',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '当场掏出手机翻日历：“那您下周三还是周五有空？我来订餐厅”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 3
        },
        {
          label: '表面热情答应，回家一直纠结要不要主动发微信，怕不约显得自己没礼貌',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '心里吐槽“成年人真虚伪”，冷淡回个“嗯，再看吧”就转身离开',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        }
      ]
    },
    {
      id: 3,
      dim: 'insight',
      scene: 'work_peer',
      tag: '场域氛围感知',
      text: '跨部门评审会上，你一眼看出某位资深同事的方案里有个明显逻辑漏洞，且他直属领导就在现场脸色不太好。此时你会？',
      options: [
        {
          label: '为了项目质量，当场直接打断指出：“这个数据根本对不上，完全不成立”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '以“补充风险兜底”的口吻提建设性问题，把功劳留给整体方案，细节会后私聊同步',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '怕得罪人干脆全程装没看见，哪怕后面上线出问题牵连到自己也认了',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '以为大家都没注意到，小声问旁边不太熟的同事：“他是不是算错了呀？”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        }
      ]
    },
    {
      id: 4,
      dim: 'insight',
      scene: 'work_up',
      tag: '群聊暗语阅读',
      text: '周五下午五点半，平时很少发言的部门总监在工作大群发了句：“最近行业变化很快，大家周末也多充电复盘呀。”你判断这句话的核心意图并如何响应？',
      options: [
        {
          label: '秒懂这是“刷存在感+轻度施压”，点个赞或简短回复“收到，刚好周末看看竞品资料”，既表态又不主动卷加班',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '立刻在群里回：“周末我自愿来公司加班把下周报表全做了！”',
          score: 2,
          style: 'pleaser',
          mask: 4,
          self: 1
        },
        {
          label: '认真在群里问：“总监，周末学习算调休还是加班费呀？”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 4
        },
        {
          label: '当做没看见，并顺手把工作群静音，心想别想PUA我',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 4
        }
      ]
    },

    // ================= 维度 2：边界防御 (4题) =================
    {
      id: 5,
      dim: 'boundary',
      scene: 'work_peer',
      tag: '拒绝额外杂活',
      text: '快下班时，隔壁组不太熟的同事笑嘻嘻走过来：“你PPT做得最好看了，顺手帮我把这30页明早汇报的排版美一下呗，很快的！”你会？',
      options: [
        {
          label: '不好意思驳面子，勉强答应下来，自己加班到九点边做边生闷气',
          score: 1,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '直接黑脸说：“我又不是你美工，你自己不会做吗？”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '笑着夸一句“谢谢认可”，随即客观拒绝：“今晚我手头项目要赶交付实在腾不出手，我发你一套常用模板你直接套更快”',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '老实解释自己晚上要去健身、回家还要做饭、猫还没喂，说了一大堆理由怕对方不信',
          score: 2,
          style: 'naive',
          mask: 2,
          self: 2
        }
      ]
    },
    {
      id: 6,
      dim: 'boundary',
      scene: 'social_kin',
      tag: '亲戚越界打探',
      text: '过年家庭聚餐，远房长辈当着一桌人笑眯眯追问：“你现在一个月到底挣多少钱？怎么还不结婚？是不是太挑了？”你会？',
      options: [
        {
          label: '老老实实报出真实税后工资，然后陷入被全桌轮流说教的尴尬',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 1
        },
        {
          label: '笑呵呵打太极：“勉强够温饱，全靠您多关照；对了您今年气色真好，平时怎么保养的？”顺势把话题转到对方身上',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '低头猛扒饭，尴尬陪笑不说话，心里憋着一肚子火回家难受好几天',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '直接反问：“您退休金多少呀？表哥房贷还清了吗？”让全场瞬间安静',
          score: 3,
          style: 'rebel',
          mask: 1,
          self: 4
        }
      ]
    },
    {
      id: 7,
      dim: 'boundary',
      scene: 'life_real',
      tag: '朋友借钱试探',
      text: '一个两年没联系的普通朋友突然发微信寒暄两句，紧接着说手头周转不开想借5000块下周还。你的处理方式是？',
      options: [
        {
          label: '虽然心里发慌，但怕拒绝显得小气，还是咬牙转了账',
          score: 1,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '干净利落用客观理由拒绝：“真不巧，我这边资金都放定期/家里有固定开支，确实周转不开，希望你早点顺利解决”',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '立刻拉黑删除，连回都懒得回，心想平时不联系一联系就借钱',
          score: 3,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '发长语音详细汇报自己最近买了什么基金、还了多少花呗，试图证明自己真没钱',
          score: 2,
          style: 'naive',
          mask: 2,
          self: 2
        }
      ]
    },
    {
      id: 8,
      dim: 'boundary',
      scene: 'work_peer',
      tag: '拒绝情感垃圾桶',
      text: '一位同事每天午休都拉着你疯狂吐槽公司和某某同事的坏话，甚至诱导你表态站队。你会怎么应对？',
      options: [
        {
          label: '跟着一起痛快开骂，觉得找到同盟很有归属感，顺便把心里话全倒出来',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '面带礼貌微笑，只给情绪不给评价（“确实挺折腾的”），然后借口去接水/回消息自然抽身',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '极度不适但又不敢打断，每天被迫听半小时负能量，午休完全没法休息',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '直接戴上降噪耳机说：“我对八卦没兴趣，别跟我聊这些”',
          score: 3,
          style: 'rebel',
          mask: 1,
          self: 4
        }
      ]
    },

    // ================= 维度 3：利益博弈 (4题) =================
    {
      id: 9,
      dim: 'strategy',
      scene: 'work_peer',
      tag: '甩锅防线与留痕',
      text: '合作方在电话里口头让你临时跳过审核流程先把内容发出去，拍胸脯说“出事算我的”。你通常会？',
      options: [
        {
          label: '觉得大家合作这么久了应该信任彼此，直接照办发了出去',
          score: 1,
          style: 'naive',
          mask: 2,
          self: 1
        },
        {
          label: '电话里爽快配合，挂完电话立刻在工作群或邮件发书面确认并抄送相关负责人：“按刚才沟通先跳过XX步骤上线，请回复确认”',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '强硬顶回去：“没有流程我绝对不干，你找领导签字再来找我！”',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 4
        },
        {
          label: '心里非常不安，但怕显得不配合，纠结半天还是偷偷发了祈祷别出事',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        }
      ]
    },
    {
      id: 10,
      dim: 'strategy',
      scene: 'work_up',
      tag: '功劳展示与可见度',
      text: '你熬了两个礼拜啃下最难的数据清洗，结果汇报会上主导项目的同事只轻描淡写提了一句“前期准备已完成”，几乎把成果全揽了。你会？',
      options: [
        {
          label: '安慰自己“是金子总会发光，领导心里有数”，继续默默干活',
          score: 1,
          style: 'naive',
          mask: 2,
          self: 1
        },
        {
          label: '会后立刻在项目群发一份结构清晰的《数据复盘与核心坑点文档》，顺带自然体现自己负责的关键模块，既帮团队沉淀又立住功劳',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '当场在会上沉着脸打断：“这部分数据全是我一个人通宵做的，怎么不说清楚？”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '憋了一肚子委屈，私下跟闺蜜吐槽一晚上，第二天照样笑脸相迎',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        }
      ]
    },
    {
      id: 11,
      dim: 'strategy',
      scene: 'work_up',
      tag: '面对职场画饼',
      text: '绩效面谈时，老板拍着你肩膀说：“今年大环境不好涨薪名额紧，你先扛起这个新板块，明年一定给你升职加薪！”你最接近的应对是？',
      options: [
        {
          label: '热血沸腾觉得自己被重用了，当场表忠心：“谢谢老板信任，我一定拼命干！”',
          score: 1,
          style: 'naive',
          mask: 3,
          self: 1
        },
        {
          label: '微笑表示感谢认可，随即把虚饼落成实指标：“那我先把这个板块的阶段目标和晋升标准书面理一下，您看达到哪些关键指标明年就能兑现？另外今年能否先给点项目资源/弹性支持”',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '冷笑一声：“不涨薪就别谈理想了，给多少钱干多少活”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '嘴上说“理解公司难处”，心里透心凉，但也不敢提要求也不敢跳槽',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 2
        }
      ]
    },
    {
      id: 12,
      dim: 'strategy',
      scene: 'life_real',
      tag: '资源互换思维',
      text: '你想请教一位并不太熟的行业大佬关于转行和内推的建议，在发第一条微信消息前，你会怎么组织开场？',
      options: [
        {
          label: '直接发“在吗？”或者发一大段自我迷茫，问对方“您觉得我适合干什么？”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '先礼貌自报家门，说明看过对方的分享，提出2个高度聚焦的具体问题，并附上自己整理的资料或小红包/咖啡券表达诚意',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '觉得自己没资格打扰大佬，在对话框打了删、删了打，最后彻底放弃联系',
          score: 2,
          style: 'pleaser',
          mask: 2,
          self: 1
        },
        {
          label: '开门见山丢出简历：“想请您帮忙内推一下，合适的话聊聊”，不废话',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 3
        }
      ]
    },

    // ================= 维度 4：情绪内核 (4题) =================
    {
      id: 13,
      dim: 'emotion',
      scene: 'work_up',
      tag: '面对公开批评',
      text: '工作群里，领导因为一个并不全怪你的小失误直接 @ 你批评了一通，语气很重。你的内心和外在反应是？',
      options: [
        {
          label: '瞬间脸红心跳、眼眶发热，一整天都陷入自我怀疑，觉得全公司都在看笑话',
          score: 1,
          style: 'pleaser',
          mask: 2,
          self: 1
        },
        {
          label: '当场在群里贴满聊天记录逐条反驳，非要在全员面前争出“这锅不归我”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 3
        },
        {
          label: '迅速把情绪和事情剥离：群里先体面兜底给解决方案（“收到，我立刻核对修复，半小时内同步结果”），事后再一对一客观还原分工事实',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '在群里发个委屈表情包说“对不起都是我不好，下次一定注意”，然后自己默默扛下所有责任',
          score: 2,
          style: 'naive',
          mask: 3,
          self: 1
        }
      ]
    },
    {
      id: 14,
      dim: 'emotion',
      scene: 'social_kin',
      tag: '消除读心内耗',
      text: '你给关系不错的朋友或同事发了条消息，对方过了大半天都没回，却在朋友圈发了条动态。你脑海里的戏份通常是？',
      options: [
        {
          label: '立刻开启福尔摩斯模式：反复重读刚才的话，反思是不是哪句惹他不高兴了',
          score: 1,
          style: 'pleaser',
          mask: 2,
          self: 1
        },
        {
          label: '很淡定：发朋友圈不需要动脑子，回消息需要精力；如果是急事再礼貌提醒，不急就随他去',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '心里立刻拉黑对方，以后他发消息我也故意晾他三天',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 3
        },
        {
          label: '跑去他朋友圈下面评论一句：“你怎么有空发朋友圈不回我微信呀？”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        }
      ]
    },
    {
      id: 15,
      dim: 'emotion',
      scene: 'work_peer',
      tag: '去学生思维',
      text: '你按最高标准认真完成了任务，却发现另一个工作一般、但很会汇报搞关系的同事拿了更高绩效。你的心态走向是？',
      options: [
        {
          label: '三观崩塌，觉得世界太不公平，陷入长久愤懑和彻底摆烂',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '虽然有点不爽，但很快把职场当成“规则游戏”：复盘对方做对了哪些向上展示动作，决定是补齐表达短板还是寻找更看重硬实力的平台',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '怀疑是不是自己还不够拼，决定下个月每天多加班两小时卷死自己',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '看透之后内心毫无波澜，立刻切换到“只拿工资不投入感情”的摸鱼防御模式',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 4
        }
      ]
    },
    {
      id: 16,
      dim: 'emotion',
      scene: 'life_real',
      tag: '被贴标签与松弛感',
      text: '你因为不想参加无效聚会而委婉推辞，事后隐约听说有人背后议论你“有点高冷、不够合群”。你会？',
      options: [
        {
          label: '非常焦虑，下次哪怕再不想去也要强迫自己凑热闹证明我很好相处',
          score: 1,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '一笑置之：成年人不可能让所有人满意，“偶尔被说高冷”正是守住个人精力边界的正常成本',
          score: 4,
          style: 'diplomat',
          mask: 3,
          self: 4
        },
        {
          label: '非要找传话的人问清楚到底是谁说的，并找对方当面理论解释',
          score: 2,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '觉得“高冷正好，省得乱七八糟的人来烦我”，甚至故意更疏离',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 4
        }
      ]
    },

    // ================= 维度 5：人情体面 (4题) =================
    {
      id: 17,
      dim: 'etiquette',
      scene: 'social_kin',
      tag: '礼尚往来分寸',
      text: '办公室里仅限点头之交的同事要结婚，在群里发了电子请柬后又私聊问你“那天有空来吗？”。你确定不想去，会怎么处理？',
      options: [
        {
          label: '直接已读不回，或者干巴巴回一句：“不好意思那天有事，去不了”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '真诚道喜并给足台阶（“真巧那天家里早定了行程实在赶不过去”），按办公室通行标准随个小红包（人不到礼到），花小钱买清净体面',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '虽然一点不想去，但实在抹不开面子，最后又请假又随大份子硬着头皮去了',
          score: 1,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '认真跟对方讲：“咱们平时交集不多，我就不过去凑热闹啦，祝你幸福”',
          score: 2,
          style: 'naive',
          mask: 1,
          self: 3
        }
      ]
    },
    {
      id: 18,
      dim: 'etiquette',
      scene: 'social_kin',
      tag: '饭局破冰与照应',
      text: '参加一场有客户、领导和几位不太熟同事的饭局，席间聊到你不熟悉的话题突然冷场，大家都在低头看手机。你通常会？',
      options: [
        {
          label: '松一口气，赶紧也埋头狂刷手机，盼着饭局早点结束',
          score: 2,
          style: 'naive',
          mask: 1,
          self: 3
        },
        {
          label: '自然顺着桌上菜品、天气或对方擅长的小领域抛个轻松话头，顺手帮旁边人添点茶水，不抢戏却让场子暖起来',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '内心极度尴尬，觉得冷场都是自己的错，硬憋出一个并不好笑的冷笑话',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '无所谓冷不冷场，反正我就来干饭的，吃饱了找机会先撤',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 4
        }
      ]
    },
    {
      id: 19,
      dim: 'etiquette',
      scene: 'work_peer',
      tag: '看破不说破',
      text: '一位平时爱面子的同事在大家面前吹嘘自己托关系买到了某款“限量正品”，你一眼看出那是明显的高仿。你会？',
      options: [
        {
          label: '出于“好心怕他被骗”，当众仔细端详并指出：“你这个Logo印歪了，肯定是假的吧？”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '笑笑附和一句“配色挺好看的，很衬你”，不拆穿也不深聊，既保住对方体面也不消耗自己',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '忍不住阴阳怪气回一句：“哇，某宝同款确实性价比高呢”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 3
        },
        {
          label: '拼命跟着夸张吹捧五分钟，说完觉得自己好虚伪有点累',
          score: 2,
          style: 'pleaser',
          mask: 4,
          self: 1
        }
      ]
    },
    {
      id: 20,
      dim: 'etiquette',
      scene: 'work_peer',
      tag: '降低协作成本',
      text: '其他部门同事帮了你一个本不在他KPI里的小忙，事情顺利解决后，你通常会怎么收尾？',
      options: [
        {
          label: '事情办完就忘了，或者只在微信回个简单的“谢了”',
          score: 2,
          style: 'naive',
          mask: 1,
          self: 3
        },
        {
          label: '先认真同步好结果表示感谢，下次顺手带杯奶茶/咖啡，或在其领导在场时自然夸一句“多亏XX支援特别给力”',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '觉得欠了天大人情，非要请对方吃顿大餐才安心，反而把对方弄得很有压力',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 2
        },
        {
          label: '认为都是拿公司工资互相协作，没必要搞那些客套人情',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        }
      ]
    },

    // ================= 维度 6：现实行动力 (4题) =================
    {
      id: 21,
      dim: 'execution',
      scene: 'life_real',
      tag: '消费维权与谈判',
      text: '退租时房东拿着放大镜挑刺，试图以“墙面正常使用痕迹”为由扣掉你1500元押金。你的第一套行动方案是？',
      options: [
        {
          label: '嫌吵架太麻烦、怕把关系搞僵，心想算了破财消灾，默默接受扣款',
          score: 1,
          style: 'pleaser',
          mask: 2,
          self: 1
        },
        {
          label: '当场气急败坏跟房东大吵一架，情绪上头但手里没留入住视频和合同条款证据',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 3
        },
        {
          label: '情绪稳定地拿出入住留底照片与合同原文，明确区分自然损耗与人为损坏，先礼后兵沟通；若拒不退还，清晰告知将走社区调解/12345/税务与小额诉讼流程',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '先上网发帖吐槽求安慰，拖了好几天也没想好怎么正面跟房东谈',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        }
      ]
    },
    {
      id: 22,
      dim: 'execution',
      scene: 'work_up',
      tag: '闭环思维与靠谱度',
      text: '领导交给你的跨部门任务因为上游卡壳，眼看截止时间前可能交不出来了。你会怎么处理？',
      options: [
        {
          label: '埋头自己死磕，直到截止前半小时才硬着头皮说“上游没给，做不完”',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '一发现卡点就提前预警，带着“现状+卡点原因+2套替代方案（如先交核心版/请领导协调升级）”找领导拍板，确保事事有闭环',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '不敢跟领导报忧，自己通宵编了个勉强凑数的版本交上去，提心吊胆',
          score: 2,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '直接把上游同事的聊天截图甩给领导：“他们不配合，我推进不了”',
          score: 3,
          style: 'rebel',
          mask: 2,
          self: 3
        }
      ]
    },
    {
      id: 23,
      dim: 'execution',
      scene: 'life_real',
      tag: '线下办事与陌生沟通',
      text: '需要去社保/银行/医院等机构处理一项流程复杂、从未办过的业务，你通常的状态是？',
      options: [
        {
          label: '一想到要打陌生电话、面对窗口人员就头皮发麻，能拖一天是一天，甚至想花钱找代办',
          score: 1,
          style: 'naive',
          mask: 1,
          self: 2
        },
        {
          label: '提前搜攻略、打官方客服核对材料清单与办理时段，带齐复印件与备用件一次搞定，遇到踢皮球也能冷静要求按规定出具说明',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '直接先冲去现场排长队，被窗口告知少带一张证明后，垂头丧气白跑一趟也不敢多问两句',
          score: 2,
          style: 'pleaser',
          mask: 2,
          self: 1
        },
        {
          label: '办得不顺畅时容易火气上来，觉得流程太死板，跟工作人员起争执',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 3
        }
      ]
    },
    {
      id: 24,
      dim: 'execution',
      scene: 'life_real',
      tag: '公共场合意外突发',
      text: '餐厅聚餐结账时，你发现账单多算了两道根本没上过的硬菜，此时服务员正忙得焦头烂额。你会？',
      options: [
        {
          label: '觉得才百来块钱，怕当着朋友面核对账单显得抠门，直接扫码付了',
          score: 1,
          style: 'pleaser',
          mask: 3,
          self: 1
        },
        {
          label: '等服务员腾出空档，语气平和但明确指出账单明细差异，核对划掉后再结账，既不迁怒对方也不白花冤枉钱',
          score: 4,
          style: 'diplomat',
          mask: 4,
          self: 4
        },
        {
          label: '提高音量当众质问：“你们这店怎么乱算钱的？叫经理过来！”',
          score: 2,
          style: 'rebel',
          mask: 1,
          self: 4
        },
        {
          label: '小声嘀咕好像算多了，等朋友帮自己开口去和服务员沟通',
          score: 2,
          style: 'naive',
          mask: 2,
          self: 2
        }
      ]
    }
  ];

  global.SocialTest = global.SocialTest || {};
  global.SocialTest.DIMENSIONS = DIMENSIONS;
  global.SocialTest.SCENES = SCENES;
  global.SocialTest.QUESTIONS = QUESTIONS;
})(window);
