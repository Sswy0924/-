/**
 * 毕业旅行助手 - 推荐引擎
 */
const { cities, templates } = require('./data.js');

/**
 * 生成唯一 ID
 */
function genId() {
  return 'plan_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

/**
 * 主入口：根据参数生成完整方案
 */
function generatePlan(params) {
  const { cityKey, budget, days, people, tags, month } = params;
  const city = cities[cityKey];
  if (!city) return null;

  // 1. 景点排序
  const rankedSpots = rankSpots(city.spots, tags, budget, people, month);

  // 2. 模板匹配
  const template = getTemplate(days);

  // 3. 日程填充
  const itinerary = fillItinerary(template, rankedSpots, days);

  // 4. 花费计算
  const cost = calcCost(city, itinerary, budget, days, people);

  // 5. 美食推荐（按偏好排序）
  const foods = rankFoods(city.foods, tags);

  // 6. 天气
  const weather = getWeather(city, month, days);

  // 7. 行李
  const baggage = city.baggage || [];

  // 8. 避坑
  const tips = city.tips || [];

  return {
    id: genId(),
    city: city.name,
    province: city.province,
    cover: city.cover,
    bestSeason: city.bestSeason,
    params: { budget, days, people, tags, month },
    itinerary,
    cost,
    foods,
    weather,
    baggage,
    tips,
    createdAt: new Date().toISOString()
  };
}

/**
 * 景点排序打分
 */
function rankSpots(spots, tags, budget, people, month) {
  const scored = spots.map(s => {
    // 标签匹配：Jaccard-like
    const tagMatch = tags.length > 0
      ? tags.filter(t => s.tags.includes(t)).length / tags.length
      : 0.5;

    // 预算匹配：门票在预算内
    const dailyBudget = budget / 7; // 每日可支配预算的估计
    const budgetFit = s.price <= dailyBudget * 0.3 ? 1 : Math.max(0, 1 - (s.price - dailyBudget * 0.3) / (dailyBudget * 0.3));

    // 季节性（简化：6月是夏季，适合所有城市；冬天不适合北方户外）
    const seasonFit = 0.85;

    // 综合得分
    const score = s.hot / 100 * 0.3 + tagMatch * 0.4 + budgetFit * 0.2 + seasonFit * 0.1;

    return { ...s, score };
  });

  return scored.sort((a, b) => b.score - a.score);
}

/**
 * 获取天数模板
 */
function getTemplate(days) {
  const keys = Object.keys(templates).map(Number).sort((a, b) => a - b);
  const match = keys.find(k => k >= days) || keys[keys.length - 1];
  return JSON.parse(JSON.stringify(templates[match])).slice(0, days);
}

/**
 * 填充日程：贪心分配景点到每天的 slots
 */
function fillItinerary(template, rankedSpots, days) {
  let spotIdx = 0;
  const itinerary = template.map(t => {
    const items = [];
    const totalSlots = t.slots;

    for (let s = 0; s < totalSlots; s++) {
      if (spotIdx >= rankedSpots.length) break;

      const spot = rankedSpots[spotIdx];

      // 如果景点时长超过每天剩余合理时间，跳过（粗略估算）
      items.push({
        name: spot.name,
        type: spot.type,
        price: spot.price,
        duration: spot.duration,
        tags: spot.tags
      });
      spotIdx++;
    }

    return {
      day: t.day,
      label: t.label,
      items
    };
  });

  return itinerary;
}

/**
 * 花费计算
 */
function calcCost(city, itinerary, budget, days, people) {
  // 住宿：取中间档位
  const midHotel = city.hotels[Math.floor(city.hotels.length / 2)] || city.hotels[0];
  const hotelPerNight = midHotel ? midHotel.price : 100;
  const hotelCost = Math.round(hotelPerNight * (days - 1) / (people || 1));

  // 交通（默认经济型）
  const transportCost = city.transport ? (city.transport['经济型'] || city.transport['高铁'] || 200) : 200;

  // 门票
  let ticketCost = 0;
  itinerary.forEach(day => {
    day.items.forEach(item => { ticketCost += item.price || 0; });
  });
  ticketCost = Math.round(ticketCost / (people || 1));

  // 餐饮：按每天 80 估算
  const foodCost = 80 * days;

  // 市内交通
  const localTransport = 15 * days;

  const total = transportCost + hotelCost + ticketCost + foodCost + localTransport;

  return {
    transport: transportCost,
    hotel: hotelCost,
    hotelName: midHotel ? midHotel.name : '',
    hotelArea: midHotel ? midHotel.area : '',
    ticket: ticketCost,
    food: foodCost,
    localTransport,
    total,
    budget,
    withinBudget: total <= budget,
    remaining: budget - total
  };
}

/**
 * 美食排序
 */
function rankFoods(foods, tags) {
  return foods.map(f => {
    const relevance = tags.includes('美食') ? 1 : 0.7;
    return { ...f, relevance };
  }).sort((a, b) => b.relevance - a.relevance);
}

/**
 * 天气（简化：根据月份返回描述性数据）
 */
function getWeather(city, month, days) {
  const seasonMap = {
    3: 'spring', 4: 'spring', 5: 'spring',
    6: 'summer', 7: 'summer', 8: 'summer',
    9: 'autumn', 10: 'autumn', 11: 'autumn',
    12: 'winter', 1: 'winter', 2: 'winter'
  };
  const season = seasonMap[month] || 'summer';
  const desc = city.climate ? (city.climate[season] || '舒适') : '舒适';

  // 生成每日模拟天气
  const weatherDays = [];
  const icons = { summer: ['☀️', '⛅', '🌦', '☀️', '⛅'], spring: ['⛅', '🌦', '☀️', '⛅', '☀️'], autumn: ['☀️', '⛅', '☀️', '⛅', '🌦'], winter: ['⛅', '❄️', '☀️', '⛅', '☀️'] };
  const temps = { summer: [28, 31, 29, 32, 30], spring: [18, 22, 20, 24, 21], autumn: [15, 18, 14, 19, 16], winter: [2, 5, 0, 4, 3] };

  const iconSet = icons[season] || icons.summer;
  const tempSet = temps[season] || temps.summer;

  for (let i = 0; i < days; i++) {
    weatherDays.push({
      day: i + 1,
      icon: iconSet[i % iconSet.length],
      temp: tempSet[i % tempSet.length]
    });
  }

  return { season, desc, days: weatherDays };
}

/**
 * 单模块重生成（携带约束）
 */
function regenerateModule(plan, moduleName, constraint) {
  const city = Object.values(cities).find(c => c.name === plan.city);
  if (!city) return plan;

  const updated = JSON.parse(JSON.stringify(plan));

  switch (moduleName) {
    case 'itinerary': {
      // 根据约束调整景点：如"加博物馆"则在 tags 中匹配博物馆
      const extraSpots = city.spots.filter(s =>
        s.tags.some(t => constraint.includes(t)) ||
        s.name.includes(constraint) ||
        s.type.includes(constraint)
      );
      if (extraSpots.length > 0) {
        const spot = extraSpots[0];
        updated.itinerary[0].items.push({
          name: spot.name, type: spot.type, price: spot.price,
          duration: spot.duration, tags: spot.tags
        });
      }
      break;
    }
    case 'cost': {
      // 降低成本：换更便宜的住宿
      const cheapHotel = city.hotels.sort((a, b) => a.price - b.price)[0];
      if (cheapHotel) {
        updated.cost.hotel = Math.round(cheapHotel.price * (plan.params.days - 1) / (plan.params.people || 1));
        updated.cost.total = updated.cost.transport + updated.cost.hotel + updated.cost.ticket + updated.cost.food + updated.cost.localTransport;
        updated.cost.remaining = updated.cost.budget - updated.cost.total;
        updated.cost.withinBudget = updated.cost.total <= updated.cost.budget;
      }
      break;
    }
  }

  return updated;
}

module.exports = { generatePlan, regenerateModule, genId };