// 图片路径相对于 index.html；position 是热点在画卷中的百分比坐标。
export const themes = [
  {
    id: "first-wish", name: "TOKEN末法世记", shortName: "AI纪元", art: "lantern-first", position: [21.7, 31.4],
    title: "TOKEN末法世记——AI时代，拥抱AI",
    illustration: "assets/photos/illustration1.jpg",
    preface: "我是暑假才开始接触AI Agent。我用着从Microsoft Store里下载的Codex，接入Deepseek的API，使用Deepseek V4 Flash完成了一篇数模的论文。说实话，没有AI的话，我大概不会那么快学md学Latex。下半年我开始用OpenCode接入Deepseek V4.1 1017完成大物和电设报告并总结skills。Deepseek推出1214后不久我就用上了GPT-6.3 Astra。现在我的主力已经是OpenCode+GPT6.3 Astra/6.2 Sol以及aistudio中免费的Gemini 4 Hydrogen啦。AI总是为我带来惊喜与焦虑。北海啊，要多想。",
    entries: [
      { title: "2.7-AI制作红包封面", story: "跟豆姐输出多轮终于有点样子了，虽然头饰还是不对，没办法，尽力了", photos: ["assets/photos/2.7hongbao.png"] },
      { title: "12.20-初见GPT", story: "孩子们好起来了，我也是充上GPT了！吓哭了Astra大人", photos: ["assets/photos/12.20gpt.jpg"] }
    ]
  },
  {
    id: "home-light", name: "Entertainment", shortName: "游乐场", art: "lantern-home", position: [37.8, 41.3],
    title: "Entertainment",
    illustration: "assets/photos/illustration2.jpg",
    preface: "新的一年还能继续玩12：3456吗【苦笑】，致敬最不膨胀社区环境最好角色牢图最少的游戏。多年之后，我终于购买了泰拉瑞亚，我印象中的泰拉还是那个大地之刃的年代。不得不说，灾厄真是一个很好的模组，新Boss新机制新武器新地形新音乐……以及更好的体验是神。无畏契约已卸。",
    entries: [
      { title: "过年啦！当然是丙午年（", story: "", photos: ["assets/photos/hsr1.jpeg"] },
      { title: "sp流萤终于来啦！好开心好开心", story: "", photos: ["assets/photos/hsr2.jpg"] },
      { title: "“迷茫”（文案组上大分）", story: "", photos: ["assets/photos/hsr3.jpg"] },
      { title: "真珠好好看", story: "", photos: ["assets/photos/hsr4.jpg"] },
      { title: "海瑟音你幸福吗", story: "", photos: ["assets/photos/hsr7.jpg"] },
      { title: "阮·梅女士，你真的美到我了", story: "", photos: ["assets/photos/hsr6.jpg"] },
      { title: "夜色名为温柔", story: "", photos: ["assets/photos/hsr5.jpg"] },
      { title: "10.31-首通灾厄", story: "灾厄似了。似了之后我才开始玩的calamity。10.30击败星流巨械，10.31开着电竞椅一遍给专家复仇的终灾借过了，玩召唤师不笑的可以竞选绷绷炸弹了", photos: ["assets/photos/10.31terraria.jpg"] },
      { title: "6.3-第一次ACE", story: "谁也别提6月3日一个欧门在裂变峡谷赢下残局ACE", photos: ["assets/photos/6.3-ACE.jpg"] }
    ]
  },
  {
    id: "star-letter", name: "CHAT", shortName: "语录集", art: "lantern-star", position: [72, 34.4],
    title: "CHAT——互联网没有记忆但我有！",
    illustration: "assets/photos/illustration3.jpg",
    preface: "说了一些很莫名其妙的话，在那些发疯的日子里——",
    entries: [
      { title: "如同滚木一般的话", story: "", photos: ["assets/photos/gunmu.jpg"] },
      { title: "哪来的扎啤", story: "", photos: ["assets/photos/hyw.jpg"] },
      { title: "世界骨质有点好吃", story: "", photos: ["assets/photos/hyw2.jpg"] }
    ]
  },
  {
    id: "window", name: "Study", shortName: "金鳞燃犀", art: "window-art", position: [17.4, 64.5],
    title: "Study——金鳞燃犀，洞若观火",
    illustration: "assets/photos/illustration4.jpg",
    preface: "说实话根本就没有记录学习的习惯，硬要说的话，我其实写了很多很多文字，可惜网页太小放不下~",
    entries: [
      { title: "1.6-验收信电导4bit加法器", story: "大概是人生中第一个“项目”吧，和队友们花了很久的时间，最后还是在实验室临时换的灯泡", photos: ["assets/photos/1.6jiafaqi.jpg"] },
      { title: "11.12-“中国书画鉴赏”书法体验课", story: "真的很久很久没有拿起过毛笔了，不知道这双颤抖的手还留有多少功力？", photos: ["assets/photos/11.12calligraphy.jpg"] }
    ]
  },
  {
    id: "red-lanterns", name: "Work", shortName: "早安打工人", art: "red-art", position: [31.3, 59.5],
    title: "Work——早安，新的工作日",
    illustration: "assets/photos/illustration5.jpg",
    preface: "牛马的一年！文策在上半年已经没有什么活了。办公室，办公室一直是一个像家一样的地方！迎来送往，从干事到副部长再到新朋友的加入，祝愿信电学生会办公室越来越好呀！",
    entries: [
      { title: "1.4-文策秋冬学期考核", story: "我对文策的情感太复杂了，如果是25年我会有很多想说的，但这是26年的专题，文策啊离开我的心吧。收到张副部的夸奖还是非常开心滴", photos: ["assets/photos/1.4wence.jpg"] },
      { title: "9.4-早十晚五上四休三小分队大闹西1-213", story: "整理了很久，从早上十点到下午三点，成果见图。我们在一起，就是无所不能的！我眼中办公室友谊的“奇点”。", photos: ["assets/photos/9.4office1.jpg", "assets/photos/office2.jpg"] }
    ]
  },
  {
    id: "boat", name: "L.I.F.E", shortName: "Passion漫游", art: "boat-art", position: [69.1, 77.5],
    title: "L.I.F.E——人生就是要Passion！",
    illustration: "assets/photos/illustration6.jpg",
    preface: "玩的还是太少了！",
    entries: [
      { title: "1.17-步行至钱塘", story: "某儿伦骗我说从下沙走到钱塘江没有很远，两个人走到下午四点多才走到，骑回来都骑了半个多小时", photos: ["assets/photos/1.17qiantang.jpg"] },
      { title: "1.20-访北航杭州国际校区", story: "找张ber玩！", photos: ["assets/photos/1.20bh.jpg"] },
      {
        title: "3.14-204集体访太子湾观郁金香", story: "我上早八！冷知识：八点之后太子湾是要预约的，而我们——没有约上！",
        photos: ["assets/photos/3.14taiziwan.jpg", "assets/photos/taiziwan2.jpg", "assets/photos/taiziwan3.jpg", "assets/photos/taiziwan4.jpg"]
      },
      { title: "10.16-204集体访满觉陇赏桂", story: "其实根本没在满觉陇待多久，毕竟是从九溪步行，中间还穿越了一座茶山", photos: ["assets/photos/10.16osmanthus.jpg", "assets/photos/osmanthus2.jpg"] },
      { title: "10.17-四院联谊毅行试走", story: "其实是办公室郊游来的。为什么毅行要在最后一段上宝石山！", photos: ["assets/photos/10.17walk.jpg"] }
    ]
  },
  {
    id: "plum", name: "in ZJU", shortName: "在浙大", art: "plum-art", position: [93.3, 64.5],
    title: "in ZJU——__在浙大",
    illustration: "assets/photos/illustration7.jpg",
    preface: "在浙大的everyday life",
    entries: [
      { title: "1.20-杭城初雪", story: "没想到杭州会下雪！虽然只下了半天，但毕竟这几年雪在浙江可是个稀罕事啊", photos: ["assets/photos/1.20snow.jpg", "assets/photos/snow2.0.jpg"] },
      { title: "12.19-紫金港大雪", story: "没有想到12月杭州还有一场雪。白雪纷纷何所似？如图是在东二门草坪附近的某个路灯下，一位陌生人放的爱心。", photos: ["assets/photos/12.19snow.jpg"] },
      { title: "12.22-匹克球结课", story: "sy老师的匹克球真是一门好课口牙，匹克球很有趣", photos: ["assets/photos/12.22pe.jpg"] },
      { title: "12.25-美团年度总结", story: "骑了965.6公里吗，共享单车之神来了", photos: ["assets/photos/12.25ride.jpg"] },
      { title: "春夏学期第一轮选课", story: "天哪zdbk，一轮选上29学分，这是我该有的课表吗！", photos: ["assets/photos/zdbkround1.jpg"] }
    ]
  },
  {
    id: "fortune", name: "民以食为天", shortName: "民以食为天", art: "door-art", position: [77.6, 65],
    title: "民以食为天——很能吃的一只猪",
    illustration: "assets/photos/illustration9.jpg",
    preface: "什么时候减肥？聚餐使人快乐，还有好多好多都没有展示！包括但不限于和高中的朋友们以及和办公室的同事们！",
    entries: [
      { title: "3.15-204聚餐于剑桥公社", story: "烤鱼可以的，第一次在杭州吃烤鱼", photos: ["assets/photos/3.15dongfang.jpg"] },
      { title: "3.30-本人的生日", story: "怎么又老了一岁呜呜呜~", photos: ["assets/photos/3.30birthday.jpg"] },
      { title: "6.6-工信2509聚于玉湖2舍毕至居", story: "展示一下刘师傅做的蛋糕（", photos: ["assets/photos/6.6cake.jpg"] },
      { title: "9.14-204聚餐于堕落街舞麦", story: "新学期开学前最后的晚餐，我指的是26-27秋冬学期", photos: ["assets/photos/9.14wumai.jpg"] },
      { title: "11.15-办公室“领导层“高级会议于夏星", story: "冷知识：碗里并不是考完复变吐的血", photos: ["assets/photos/11.15i.jpg"] },
      { title: "12.13-办公室在银泉2舍毕至居的内建", story: "展示一下李师傅制作的松饼和苹果派", photos: ["assets/photos/12.13bzj1.jpg", "assets/photos/bzj2.jpg"] }
    ]
  }
];

export const finale = {
  title: "给走到这里的你",
  photo: "assets/photos/illustration10.jpg",
  story: []
};
