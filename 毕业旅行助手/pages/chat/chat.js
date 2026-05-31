/**
 * 对话页 - AI 对话收集参数 + 生成方案
 */
const engine = require('../../utils/engine.js');

Page({
  data: {
    messages: [],
    inputText: '',
    generating: false,
    showCities: true,
    hotCities: [
      { key: 'chengdu', name: '成都' },
      { key: 'chongqing', name: '重庆' },
      { key: 'changsha', name: '长沙' },
      { key: 'xian', name: '西安' },
      { key: 'dali', name: '大理' }
    ],
    inputFocus: true,
    // 对话状态
    state: 'init', // init | city_selected | ask_budget | ask_days | ask_people | ask_tags | done
    params: {
      cityKey: '',
      budget: 0,
      days: 5,
      people: 2,
      tags: [],
      month: 6
    }
  },

  onLoad() {
    this.addAiMessage('嗨！毕业季到了，准备去哪里旅行？告诉我你想去的城市，我帮你规划最省钱的方案~');
  },

  onShow() {
    this.setData({ inputFocus: true });
  },

  /* ========== 消息操作 ========== */

  addAiMessage(text) {
    const parts = this.parseMessage(text);
    this.data.messages.push({ role: 'ai', parts });
    this.setData({ messages: this.data.messages }, this.scrollBottom);
  },

  addAiTagMessage(text, tags) {
    const parts = [{ type: 'text', text }];
    tags.forEach((t, i) => {
      parts.push({ type: 'tag', text: t });
      if (i < tags.length - 1) parts.push({ type: 'text', text: ' ' });
    });
    this.data.messages.push({ role: 'ai', parts });
    this.setData({ messages: this.data.messages }, this.scrollBottom);
  },

  addUserMessage(text) {
    this.data.messages.push({ role: 'user', text });
    this.setData({ messages: this.data.messages }, this.scrollBottom);
  },

  parseMessage(text) {
    return [{ type: 'text', text }];
  },

  scrollBottom() {
    setTimeout(() => {
      this.setData({ scrollToView: 'msg-' + (this.data.messages.length - 1) });
    }, 100);
  },

  /* ========== 输入 ========== */

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  /* ========== 发送消息 ========== */

  onSend() {
    const text = this.data.inputText.trim();
    if (!text || this.data.generating) return;

    this.addUserMessage(text);
    this.setData({ inputText: '', inputFocus: false });
    setTimeout(() => this.setData({ inputFocus: true }), 200);

    // 状态机处理
    this.processInput(text);
  },

  /* ========== 快捷城市选择 ========== */

  onCitySelect(e) {
    const { key } = e.currentTarget.dataset;
    const city = this.data.hotCities.find(c => c.key === key);
    this.addUserMessage(city.name);
    this.setData({ showCities: false, 'params.cityKey': key, state: 'ask_budget' });
    this.askBudget();
  },

  /* ========== 标签点击 ========== */

  onTagClick(e) {
    const { tag, tagIndex, partIdx } = e.currentTarget.dataset;
    const msg = this.data.messages[tagIndex];
    if (!msg || !msg.parts) return;

    // 切换标签选中状态
    msg.parts[partIdx].selected = !msg.parts[partIdx].selected;

    // 收集选中的标签
    const selectedTags = [];
    msg.parts.forEach(p => {
      if (p.type === 'tag' && p.selected) selectedTags.push(p.text);
    });

    this.setData({
      messages: this.data.messages,
      'params.tags': selectedTags
    });
  },

  /* ========== 状态机 ========== */

  processInput(text) {
    const state = this.data.state;

    if (state === 'init') {
      // 尝试匹配城市
      const match = this.matchCity(text);
      if (match) {
        this.setData({ showCities: false, 'params.cityKey': match, state: 'ask_budget' });
        this.askBudget();
      } else {
        this.addAiMessage('请告诉我你想去哪个城市？比如：成都、重庆、长沙、西安、大理~');
      }
    } else if (state === 'ask_budget') {
      const budget = this.parseNumber(text);
      if (budget > 0) {
        this.setData({ 'params.budget': budget, state: 'ask_days' });
        this.askDays();
      } else {
        this.addAiMessage('说个数字就行，比如 2500，我来算算够不够~');
      }
    } else if (state === 'ask_days') {
      const days = this.parseNumber(text);
      if (days >= 1 && days <= 15) {
        this.setData({ 'params.days': days, state: 'ask_people' });
        this.askPeople();
      } else {
        this.addAiMessage('1-15天都可以，一般是3-7天比较合适，你想玩几天？');
      }
    } else if (state === 'ask_people') {
      const people = this.parseNumber(text);
      if (people >= 1 && people <= 10) {
        this.setData({ 'params.people': people, state: 'ask_tags' });
        this.askTags();
      } else {
        this.addAiMessage('几个人一起去呢？1-10人都可以~');
      }
    } else if (state === 'ask_tags') {
      // 用户可能在标签阶段继续输入偏好文字
      const tags = this.data.params.tags;
      const tagMap = { '美食': 1, '拍照': 1, '人文': 1, '户外': 1, '购物': 1, '文艺': 1 };
      for (const t of Object.keys(tagMap)) {
        if (text.includes(t) && !tags.includes(t)) tags.push(t);
      }
      this.setData({ 'params.tags': tags, state: 'done' });
      this.generatePlan();
    }
  },

  /* ========== 各阶段询问 ========== */

  askBudget() {
    const cityName = this.getCityName();
    this.addAiMessage(`好的，${cityName}是个好选择！你的总预算是多少？（人均）比如 2000、3000~`);
  },

  askDays() {
    this.addAiMessage(`打算玩几天？3天紧凑、5天适中、7天深度~`);
  },

  askPeople() {
    this.addAiMessage(`几个人一起去？`);
  },

  askTags() {
    this.addAiTagMessage('最后，你偏好哪种风格？点选标签告诉我（可多选），选好后直接发送任意文字即可生成方案~', ['🍜 美食', '📸 拍照', '🏛 人文', '⛰ 户外']);
  },

  /* ========== 生成方案 ========== */

  generatePlan() {
    this.setData({ generating: true });
    const p = this.data.params;
    const cityName = this.getCityName();

    // 模拟生成延迟
    setTimeout(() => {
      const plan = engine.generatePlan({
        cityKey: p.cityKey,
        budget: p.budget,
        days: p.days,
        people: p.people,
        tags: p.tags,
        month: p.month
      });

      if (!plan) {
        this.addAiMessage('抱歉，生成方案时出了点问题，请重试~');
        this.setData({ generating: false });
        return;
      }

      this.setData({ generating: false });

      // 保存到全局
      const app = getApp();
      app.savePlan(plan);

      const inBudget = plan.cost.withinBudget
        ? `✅ 人均 ¥${plan.cost.total}，在你 ¥${p.budget} 预算内，还余 ¥${plan.cost.remaining}`
        : `⚠️ 人均 ¥${plan.cost.total}，超出预算 ¥${Math.abs(plan.cost.remaining)}，要不要调一下？`;

      this.addAiMessage(`方案已经生成好啦！${cityName} ${p.days}天 ${p.people}人游，${inBudget}\n\n点击下方「方案」Tab 查看完整行程~`);
      this.setData({ state: 'done' });

      // 自动跳转
      wx.switchTab({ url: '/pages/plan/plan' });
    }, 1200);
  },

  /* ========== 工具函数 ========== */

  matchCity(text) {
    const map = {
      '成都': 'chengdu', '重庆': 'chongqing', '长沙': 'changsha',
      '西安': 'xian', '大理': 'dali'
    };
    for (const [name, key] of Object.entries(map)) {
      if (text.includes(name)) return key;
    }
    return '';
  },

  getCityName() {
    const map = { chengdu: '成都', chongqing: '重庆', changsha: '长沙', xian: '西安', dali: '大理' };
    return map[this.data.params.cityKey] || this.data.params.cityKey;
  },

  parseNumber(text) {
    const match = text.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  },

  /* ========== 重置 ========== */

  onReset() {
    this.setData({
      messages: [],
      state: 'init',
      showCities: true,
      params: { cityKey: '', budget: 0, days: 5, people: 2, tags: [], month: 6 }
    });
    this.addAiMessage('嗨！毕业季到了，准备去哪里旅行？告诉我你想去的城市，我帮你规划最省钱的方案~');
  }
});