/**
 * 毕业旅行助手 - 内置城市数据
 * MVP 阶段：成都、重庆、长沙、西安、大理
 */
const cities = {
  chengdu: {
    name: '成都',
    province: '四川',
    cover: 'https://images.unsplash.com/photo-1575386867460-c9f9ce28faf0?w=800',
    climate: { spring: '15~25°C 温暖湿润', summer: '22~31°C 较热多雨', autumn: '14~24°C 凉爽宜人', winter: '3~10°C 湿冷少雪' },
    bestSeason: '3-6月、9-11月',
    transport: { 经济型: 150, 舒适型: 400, 高铁: 300 },
    hotels: [
      { name: '背包十年青年旅舍', area: '春熙路', price: 60, type: '青旅', tags: ['社交', '位置好'] },
      { name: '成都熊猫夫人青年旅舍', area: '宽窄巷子', price: 70, type: '青旅', tags: ['安静', '文艺'] },
      { name: '拖板鞋青年旅舍', area: '太古里', price: 55, type: '青旅', tags: ['市中心', '干净'] },
      { name: '如家精选(春熙路店)', area: '春熙路', price: 180, type: '经济型酒店', tags: ['连锁', '干净'] },
      { name: '瓦当瓦舍旅行酒店', area: '玉林', price: 150, type: '设计酒店', tags: ['拍照', '小资'] }
    ],
    spots: [
      { name: '大熊猫繁育研究基地', type: '景点', price: 55, duration: 3, tags: ['拍照', '必去'], hot: 98 },
      { name: '宽窄巷子', type: '街区', price: 0, duration: 2, tags: ['拍照', '美食', '人文'], hot: 95 },
      { name: '锦里古街', type: '街区', price: 0, duration: 2, tags: ['拍照', '美食', '人文'], hot: 92 },
      { name: '都江堰', type: '景点', price: 80, duration: 5, tags: ['人文', '户外'], hot: 90 },
      { name: '青城山', type: '景点', price: 80, duration: 5, tags: ['户外', '拍照'], hot: 85 },
      { name: '人民公园', type: '公园', price: 0, duration: 2, tags: ['人文', '拍照'], hot: 88 },
      { name: '太古里', type: '商圈', price: 0, duration: 2, tags: ['拍照', '购物'], hot: 90 },
      { name: '九眼桥', type: '景点', price: 0, duration: 2, tags: ['拍照', '夜生活'], hot: 82 },
      { name: '玉林路', type: '街区', price: 0, duration: 2, tags: ['美食', '拍照', '人文'], hot: 84 },
      { name: '建设路', type: '街区', price: 0, duration: 2, tags: ['美食'], hot: 86 },
      { name: '武侯祠', type: '景点', price: 50, duration: 2, tags: ['人文'], hot: 80 },
      { name: '杜甫草堂', type: '景点', price: 50, duration: 2, tags: ['人文'], hot: 75 },
      { name: '文殊院', type: '景点', price: 0, duration: 1.5, tags: ['人文', '美食'], hot: 72 },
      { name: '东郊记忆', type: '街区', price: 0, duration: 2, tags: ['拍照', '文艺'], hot: 78 },
      { name: '金沙遗址博物馆', type: '博物馆', price: 70, duration: 2, tags: ['人文'], hot: 70 }
    ],
    foods: [
      { name: '巴蜀大宅门火锅', type: '火锅', price: 70, area: '市中心', dish: '麻辣牛肉、鹅肠' },
      { name: '小龙坎老火锅', type: '火锅', price: 90, area: '春熙路', dish: '玫瑰丸子、冰球鹅肠' },
      { name: '建设巷小吃', type: '小吃', price: 30, area: '建设路', dish: '烤脑花、蛋烘糕、锅巴土豆' },
      { name: '钟水饺', type: '小吃', price: 25, area: '人民公园', dish: '钟水饺、龙抄手' },
      { name: '洞子口张老二凉粉', type: '小吃', price: 15, area: '文殊院', dish: '甜水面、黄凉粉' },
      { name: '玉林综合市场', type: '小吃', price: 25, area: '玉林', dish: '甜水面、兔头' },
      { name: '陈麻婆豆腐', type: '川菜', price: 50, area: '市中心', dish: '麻婆豆腐、宫保鸡丁' },
      { name: '饕林餐厅', type: '川菜', price: 60, area: '春熙路', dish: '河渡鱼、鲜椒兔' }
    ],
    tips: [
      '熊猫基地建议7:30前到，9点后熊猫睡觉看不到',
      '宽窄巷子和锦里的小吃偏贵，正宗美食去建设路和玉林',
      '都江堰+青城山建议报一日游团，比自己去省心',
      '成都地铁覆盖全城，办一张天府通卡更方便',
      '6月成都较热，带好防晒和雨具',
      '火锅人均70-90，两个人吃比一个人划算'
    ],
    baggage: ['防晒霜', '雨伞', '舒适运动鞋', '薄外套', '充电宝', '学生证（景点半价）']
  },

  chongqing: {
    name: '重庆',
    province: '重庆',
    cover: 'https://images.unsplash.com/photo-1627727240288-71c6b9ae5ee6?w=800',
    climate: { spring: '16~26°C 温暖', summer: '26~38°C 酷热', autumn: '15~25°C 凉爽', winter: '5~12°C 阴冷' },
    bestSeason: '3-5月、10-11月',
    transport: { 经济型: 180, 舒适型: 420, 高铁: 250 },
    hotels: [
      { name: '重庆瓦舍国际青年旅舍', area: '解放碑', price: 55, type: '青旅', tags: ['位置好', '江景'] },
      { name: '重庆迷雾森林青年旅舍', area: '洪崖洞', price: 65, type: '青旅', tags: ['夜景', '网红'] },
      { name: '如家neo(解放碑店)', area: '解放碑', price: 160, type: '经济型酒店', tags: ['连锁', '位置好'] }
    ],
    spots: [
      { name: '洪崖洞', type: '景点', price: 0, duration: 2, tags: ['拍照', '必去', '夜景'], hot: 98 },
      { name: '解放碑', type: '商圈', price: 0, duration: 1.5, tags: ['拍照', '购物'], hot: 90 },
      { name: '磁器口古镇', type: '街区', price: 0, duration: 3, tags: ['美食', '人文', '拍照'], hot: 88 },
      { name: '李子坝轻轨站', type: '景点', price: 0, duration: 0.5, tags: ['拍照', '打卡'], hot: 85 },
      { name: '长江索道', type: '交通', price: 20, duration: 1, tags: ['拍照', '体验'], hot: 86 },
      { name: '南山一棵树', type: '观景', price: 30, duration: 2, tags: ['夜景', '拍照'], hot: 82 },
      { name: '鹅岭二厂', type: '街区', price: 0, duration: 2, tags: ['拍照', '文艺'], hot: 78 },
      { name: '交通茶馆', type: '体验', price: 15, duration: 1.5, tags: ['人文', '拍照'], hot: 75 },
      { name: '山城步道', type: '徒步', price: 0, duration: 2, tags: ['拍照', '户外'], hot: 72 },
      { name: '来福士', type: '商圈', price: 0, duration: 2, tags: ['购物', '拍照'], hot: 76 }
    ],
    foods: [
      { name: '珮姐老火锅', type: '火锅', price: 80, area: '解放碑', dish: '贡菜丸子、鲜鸭血' },
      { name: '洞子火锅', type: '火锅', price: 70, area: '防空洞', dish: '毛肚、老肉片' },
      { name: '好又来酸辣粉', type: '小吃', price: 12, area: '解放碑', dish: '杂酱酸辣粉' },
      { name: '花市豌杂面', type: '小面', price: 15, area: '较场口', dish: '豌杂面' },
      { name: '南山泉水鸡', type: '江湖菜', price: 60, area: '南山', dish: '泉水鸡' }
    ],
    tips: [
      '重庆是8D魔幻城市，导航经常失灵，多问路人',
      '洪崖洞晚上亮灯后去拍照最好看（19:00-22:30）',
      '长江索道建议傍晚坐，夜景绝了',
      '6月重庆很热，必备防晒+小风扇',
      '重庆火锅比成都更麻更辣，吃不了辣记得说"微辣"',
      '建议穿最舒服的鞋，全是坡和台阶'
    ],
    baggage: ['防晒霜', '最舒服的运动鞋', '小风扇', '充电宝', '学生证']
  },

  changsha: {
    name: '长沙',
    province: '湖南',
    cover: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800',
    climate: { spring: '15~24°C 温暖', summer: '26~36°C 炎热', autumn: '16~26°C 舒适', winter: '3~10°C 湿冷' },
    bestSeason: '3-5月、10-11月',
    transport: { 经济型: 120, 舒适型: 350, 高铁: 200 },
    hotels: [
      { name: '长沙天鹅之旅青年旅舍', area: '五一广场', price: 50, type: '青旅', tags: ['市中心', '热闹'] },
      { name: '长沙书院国际青年旅舍', area: '岳麓山', price: 45, type: '青旅', tags: ['安静', '文艺'] },
      { name: '7天连锁(五一广场店)', area: '五一广场', price: 140, type: '经济型酒店', tags: ['连锁', '方便'] }
    ],
    spots: [
      { name: '橘子洲头', type: '景点', price: 0, duration: 3, tags: ['拍照', '必去'], hot: 95 },
      { name: '岳麓山', type: '景点', price: 0, duration: 4, tags: ['户外', '拍照', '人文'], hot: 90 },
      { name: '太平老街', type: '街区', price: 0, duration: 2, tags: ['美食', '拍照'], hot: 88 },
      { name: 'IFS国金中心', type: '商圈', price: 0, duration: 1.5, tags: ['拍照', '购物'], hot: 85 },
      { name: '湖南省博物馆', type: '博物馆', price: 0, duration: 2.5, tags: ['人文'], hot: 82 },
      { name: '超级文和友', type: '餐饮', price: 80, duration: 1.5, tags: ['拍照', '美食', '打卡'], hot: 92 },
      { name: '谢子龙影像艺术馆', type: '展馆', price: 60, duration: 2, tags: ['拍照', '文艺'], hot: 78 },
      { name: '坡子街', type: '街区', price: 0, duration: 1.5, tags: ['美食'], hot: 82 },
      { name: '梅溪湖', type: '公园', price: 0, duration: 2, tags: ['拍照', '户外'], hot: 68 }
    ],
    foods: [
      { name: '茶颜悦色', type: '饮品', price: 17, area: '全城', dish: '幽兰拿铁、声声乌龙' },
      { name: '超级文和友', type: '小吃', price: 80, area: '海信广场', dish: '口味虾、臭豆腐' },
      { name: '黑色经典臭豆腐', type: '小吃', price: 10, area: '太平街', dish: '灌汁臭豆腐' },
      { name: '炊烟小炒黄牛肉', type: '湘菜', price: 60, area: '五一广场', dish: '小炒黄牛肉' },
      { name: '费大厨辣椒炒肉', type: '湘菜', price: 55, area: '多家', dish: '辣椒炒肉' },
      { name: '盟重烧烤', type: '烧烤', price: 50, area: '冬瓜山', dish: '烤牛油、烈火牛肉' }
    ],
    tips: [
      '橘子洲头建议坐小火车（¥40），步行单程3公里太远',
      '茶颜悦色全城几百家，没必要排队，换一家就好',
      '超级文和友拍照免费，吃饭要排队很久',
      '湖南省博物馆需提前3天在公众号预约',
      '长沙夜生活丰富，凌晨还热闹',
      '6月湿热，带好防蚊用品'
    ],
    baggage: ['防晒霜', '防蚊液', '舒适运动鞋', '充电宝', '学生证']
  },

  xian: {
    name: '西安',
    province: '陕西',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
    climate: { spring: '12~23°C 温暖', summer: '24~35°C 炎热', autumn: '12~23°C 凉爽', winter: '-3~7°C 干燥寒冷' },
    bestSeason: '3-5月、9-11月',
    transport: { 经济型: 130, 舒适型: 380, 高铁: 220 },
    hotels: [
      { name: '西安湘子门国际青年旅舍', area: '钟楼', price: 50, type: '青旅', tags: ['古城', '文艺'] },
      { name: '西安背包十年青年旅舍', area: '钟楼', price: 55, type: '青旅', tags: ['位置好', '热闹'] },
      { name: '汉庭(钟楼店)', area: '钟楼', price: 150, type: '经济型酒店', tags: ['连锁', '方便'] }
    ],
    spots: [
      { name: '兵马俑', type: '景点', price: 120, duration: 4, tags: ['人文', '必去'], hot: 99 },
      { name: '大雁塔', type: '景点', price: 50, duration: 2, tags: ['拍照', '人文'], hot: 90 },
      { name: '大唐不夜城', type: '街区', price: 0, duration: 2.5, tags: ['拍照', '夜景', '美食'], hot: 94 },
      { name: '回民街', type: '街区', price: 0, duration: 2, tags: ['美食', '人文'], hot: 88 },
      { name: '古城墙', type: '景点', price: 54, duration: 3, tags: ['拍照', '户外', '人文'], hot: 92 },
      { name: '钟楼鼓楼', type: '景点', price: 50, duration: 1.5, tags: ['拍照', '打卡'], hot: 85 },
      { name: '陕西历史博物馆', type: '博物馆', price: 0, duration: 3, tags: ['人文', '必去'], hot: 88 },
      { name: '华清宫', type: '景点', price: 120, duration: 3, tags: ['人文', '户外'], hot: 80 },
      { name: '永兴坊', type: '街区', price: 0, duration: 1.5, tags: ['美食', '拍照'], hot: 76 },
      { name: '青龙寺', type: '寺庙', price: 0, duration: 1.5, tags: ['拍照', '人文'], hot: 65 }
    ],
    foods: [
      { name: '回民街老米家大雨肉夹馍', type: '小吃', price: 20, area: '回民街', dish: '腊汁肉夹馍' },
      { name: '同盛祥', type: '泡馍', price: 45, area: '钟楼', dish: '羊肉泡馍' },
      { name: '魏家凉皮', type: '小吃', price: 15, area: '全城', dish: '秘制凉皮' },
      { name: '长安大排档', type: '陕菜', price: 60, area: '大唐不夜城', dish: '葫芦鸡、毛笔酥' },
      { name: '回民街定家小酥肉', type: '小吃', price: 30, area: '回民街', dish: '小酥肉' },
      { name: 'BiangBiang面', type: '面食', price: 18, area: '全城', dish: '裤带面' }
    ],
    tips: [
      '兵马俑离市区远，地铁+公交约1.5小时，建议早上出发',
      '陕西历史博物馆免费但需提前预约，非常难抢',
      '城墙上租自行车骑行一圈超棒（¥45/3小时）',
      '回民街主街偏贵偏游客，往巷子里走更地道',
      '大唐不夜城晚上去才有感觉，灯光19:00亮',
      '6月西安干热，补水很重要'
    ],
    baggage: ['防晒霜', '水杯', '舒适运动鞋', '充电宝', '学生证（兵马俑半价）']
  },

  dali: {
    name: '大理',
    province: '云南',
    cover: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800',
    climate: { spring: '12~22°C 温暖', summer: '17~26°C 凉爽舒适', autumn: '13~23°C 宜人', winter: '3~16°C 晴朗温暖' },
    bestSeason: '全年皆宜，3-6月最佳',
    transport: { 经济型: 250, 舒适型: 500, 高铁: 350 },
    hotels: [
      { name: '大理古城风的颜色青年旅舍', area: '古城', price: 40, type: '青旅', tags: ['洱海景', '文艺'] },
      { name: '大理百合国际青年旅舍', area: '古城', price: 45, type: '青旅', tags: ['安静', '花园'] },
      { name: '慢宿·大理古城院', area: '古城', price: 160, type: '民宿', tags: ['拍照', '白族风格'] },
      { name: '洱海边民宿（才村）', area: '才村', price: 120, type: '民宿', tags: ['海景', '日出'] }
    ],
    spots: [
      { name: '洱海环湖', type: '户外', price: 0, duration: 8, tags: ['拍照', '必去', '户外'], hot: 98 },
      { name: '大理古城', type: '古城', price: 0, duration: 3, tags: ['拍照', '美食', '人文'], hot: 92 },
      { name: '苍山', type: '景点', price: 80, duration: 5, tags: ['户外', '拍照'], hot: 85 },
      { name: '喜洲古镇', type: '古镇', price: 0, duration: 3, tags: ['拍照', '人文', '美食'], hot: 88 },
      { name: '双廊古镇', type: '古镇', price: 0, duration: 3, tags: ['拍照', '海景'], hot: 86 },
      { name: '崇圣寺三塔', type: '景点', price: 75, duration: 2, tags: ['人文', '拍照'], hot: 78 },
      { name: '寂照庵', type: '寺庙', price: 0, duration: 2, tags: ['拍照', '文艺'], hot: 72 },
      { name: '龙龛码头', type: '景点', price: 0, duration: 1.5, tags: ['拍照', '日出'], hot: 80 },
      { name: '沙溪古镇', type: '古镇', price: 0, duration: 5, tags: ['人文', '拍照'], hot: 76 },
      { name: '理想邦', type: '打卡', price: 0, duration: 1.5, tags: ['拍照', '网红'], hot: 74 }
    ],
    foods: [
      { name: '再回首凉鸡米线', type: '小吃', price: 12, area: '古城', dish: '凉鸡米线' },
      { name: '喜洲粑粑', type: '小吃', price: 10, area: '喜洲', dish: '破酥粑粑' },
      { name: '大理段公子', type: '滇菜', price: 60, area: '古城', dish: '风花雪月鱼、糯米排骨' },
      { name: '白族石板烧', type: '烧烤', price: 50, area: '古城', dish: '五花肉、包浆豆腐' },
      { name: '烤乳扇', type: '小吃', price: 8, area: '古城', dish: '玫瑰酱烤乳扇' },
      { name: '菌子火锅', type: '火锅', price: 80, area: '古城', dish: '野生菌拼盘' }
    ],
    tips: [
      '洱海环湖建议租电动车（¥50-80/天），随停随拍',
      '古城内住宿比海边便宜，骑车去洱海也就十几分钟',
      '喜洲古镇比大理古城更原生态，一定要去',
      '苍山索道分三条，感通索道性价比最高（¥80往返）',
      '6月大理是雨季，但多为阵雨，不影响游玩',
      '早晚温差大，带件薄外套'
    ],
    baggage: ['防晒霜', '薄外套', '雨伞', '墨镜', '充电宝', '学生证']
  }
};

/** 方案模板：按天数返回行程骨架 */
const templates = {
  3: [
    { day: 1, label: '到达 & 市区初探', slots: 3 },
    { day: 2, label: '核心景点深度游', slots: 4 },
    { day: 3, label: '悠闲收尾 & 返程', slots: 2 }
  ],
  4: [
    { day: 1, label: '到达 & 市区初探', slots: 3 },
    { day: 2, label: '核心景点', slots: 4 },
    { day: 3, label: '周边探索', slots: 4 },
    { day: 4, label: '悠闲收尾 & 返程', slots: 2 }
  ],
  5: [
    { day: 1, label: '到达 & 市中心探索', slots: 3 },
    { day: 2, label: '必去景点', slots: 4 },
    { day: 3, label: '周边一日游', slots: 4 },
    { day: 4, label: '小众/文艺路线', slots: 3 },
    { day: 5, label: '慢生活 & 返程', slots: 2 }
  ],
  7: [
    { day: 1, label: '到达 & 市区初探', slots: 3 },
    { day: 2, label: '核心景点', slots: 4 },
    { day: 3, label: '周边一日游', slots: 4 },
    { day: 4, label: '深度人文', slots: 4 },
    { day: 5, label: '自然风光', slots: 4 },
    { day: 6, label: '小众打卡', slots: 3 },
    { day: 7, label: '悠闲收尾 & 返程', slots: 2 }
  ]
};

module.exports = { cities, templates };