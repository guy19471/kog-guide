// 王者荣耀英雄数据库
const HEROES = [
    // ========== 战士 ==========
    { id: 1, name: "铠", role: "战士", tags: ["突进", "回复"], tips: "开大后伤害极高", skin: "曙光守护者", diff: "⭐⭐⭐", winRate: "52.3%" },
    { id: 2, name: "曹操", role: "战士", tags: ["突进", "吸血"], tips: "大招解控+吸血", skin: "血色裁决者", diff: "⭐⭐", winRate: "51.8%" },
    { id: 3, name: "孙策", role: "战士", tags: ["支援", "控制"], tips: "开船支援快", skin: "江东继承人", diff: "⭐⭐⭐", winRate: "50.9%" },
    { id: 4, name: "夏洛特", role: "战士", tags: ["突进", "斩杀"], tips: "七星光芒剑", skin: "永昼", diff: "⭐⭐⭐", winRate: "51.5%" },
    { id: 5, name: "马超", role: "战士", tags: ["突进", "收割"], tips: "移速越高伤害越高", skin: "神威", diff: "⭐⭐⭐⭐", winRate: "49.2%" },
    { id: 6, name: "老夫子", role: "战士", tags: ["单挑", "免控"], tips: "单挑无敌", skin: "圣诞老人", diff: "⭐⭐", winRate: "53.1%" },
    { id: 7, name: "达摩", role: "战士", tags: ["控制", "斩杀"], tips: "一脚踢五个", skin: "拳王", diff: "⭐⭐⭐", winRate: "50.5%" },
    { id: 8, name: "哪吒", role: "战士", tags: ["收割", "制裁"], tips: "全图飞脸", skin: "次元傲视", diff: "⭐⭐⭐", winRate: "48.8%" },
    { id: 9, name: "杨戬", role: "战士", tags: ["突进", "收割"], tips: "狗中命中回血", skin: "永曜之星", diff: "⭐⭐⭐", winRate: "51.0%" },
    { id: 10, name: "宫本武藏", role: "战士", tags: ["突进", "锁定"], tips: "锁定脆皮", skin: "地狱之眼", diff: "⭐⭐⭐", winRate: "52.7%" },

    // ========== 刺客 ==========
    { id: 11, name: "澜", role: "刺客", tags: ["突进", "收割"], tips: "河道无敌加速", skin: "战损", diff: "⭐⭐⭐⭐", winRate: "51.2%" },
    { id: 12, name: "镜", role: "刺客", tags: ["突进", "镜像"], tips: "飞雷神", skin: "匿光", diff: "⭐⭐⭐⭐", winRate: "50.1%" },
    { id: 13, name: "孙悟空", role: "刺客", tags: ["爆发", "突进"], tips: "三棒秒人", skin: "地狱火", diff: "⭐⭐", winRate: "53.8%" },
    { id: 14, name: "娜可露露", role: "刺客", tags: ["爆发", "支援"], tips: "打娜可爆发", skin: "晚萤", diff: "⭐⭐⭐", winRate: "54.2%" },
    { id: 15, name: "不知火舞", role: "刺客", tags: ["突进", "消耗"], tips: "位移多伤害高", skin: "魅语", diff: "⭐⭐⭐", winRate: "52.0%" },
    { id: 16, name: "兰陵王", role: "刺客", tags: ["隐身", "秒杀"], tips: "脆皮噩梦", skin: "战损", diff: "⭐⭐", winRate: "51.6%" },
    { id: 17, name: "阿轲", role: "刺客", tags: ["背刺", "收割"], tips: "背后必定暴击", skin: "节奏热浪", diff: "⭐⭐⭐", winRate: "50.8%" },
    { id: 18, name: "韩信", role: "刺客", tags: ["突进", "多段"], tips: "位移最多", skin: "傲雪梅香", diff: "⭐⭐⭐⭐", winRate: "48.5%" },
    { id: 19, name: "元歌", role: "刺客", tags: ["傀儡", "迷惑"], tips: "连招复杂上限高", skin: "战损", diff: "⭐⭐⭐⭐", winRate: "49.7%" },
    { id: 20, name: "司马懿", role: "刺客", tags: ["突进", "沉默"], tips: "法师克星", skin: "暗渊", diff: "⭐⭐⭐", winRate: "51.3%" },

    // ========== 法师 ==========
    { id: 21, name: "不知火舞", role: "法师", tags: ["突进", "消耗"], tips: "法刺代表", skin: "魅语", diff: "⭐⭐⭐", winRate: "52.0%" },
    { id: 22, name: "上官婉儿", role: "法师", tags: ["突进", "收割"], tips: "笔墨连招", skin: "梁祝", diff: "⭐⭐⭐⭐", winRate: "50.3%" },
    { id: 23, name: "貂蝉", role: "法师", tags: ["真伤", "吸血"], tips: "法装坦克", skin: "仲夏夜", diff: "⭐⭐⭐", winRate: "51.9%" },
    { id: 24, name: "干将莫邪", role: "法师", tags: ["爆发", "消耗"], tips: "四剑秒杀", skin: "冰霜", diff: "⭐⭐⭐", winRate: "53.5%" },
    { id: 25, name: "小乔", role: "法师", tags: ["爆发", "消耗"], tips: "简单暴力", skin: "纯白花嫁", diff: "⭐⭐", winRate: "52.8%" },
    { id: 26, name: "周瑜", role: "法师", tags: ["持续", "范围"], tips: "火区灼烧", skin: "燃曲", diff: "⭐⭐⭐", winRate: "51.4%" },
    { id: 27, name: "沈梦溪", role: "法师", tags: ["远程", "消耗"], tips: "全图轰炸", skin: "周期", diff: "⭐⭐⭐", winRate: "50.6%" },
    { id: 28, name: "王昭君", role: "法师", tags: ["控制", "范围"], tips: "冰冻全场", skin: "偶像", diff: "⭐⭐", winRate: "53.2%" },
    { id: 29, name: "西施", role: "法师", tags: ["控制", "拉扯"], tips: "强制位移", skin: "少女", diff: "⭐⭐⭐", winRate: "51.7%" },
    { id: 30, name: "嬴政", role: "法师", tags: ["持续", "推进"], tips: "炮台输出", skin: "优雅", diff: "⭐⭐", winRate: "52.1%" },

    // ========== 坦克 ==========
    { id: 31, name: "猪八戒", role: "坦克", tags: ["回复", "控制"], tips: "团战搅屎棍", skin: "战损", diff: "⭐⭐", winRate: "52.4%" },
    { id: 32, name: "白起", role: "坦克", tags: ["嘲讽", "回复"], tips: "团控回血", skin: "超能", diff: "⭐⭐", winRate: "53.0%" },
    { id: 33, name: "廉颇", role: "坦克", tags: ["控制", "霸体"], tips: "浑身霸体", skin: "地狱", diff: "⭐⭐", winRate: "52.6%" },
    { id: 34, name: "项羽", role: "坦克", tags: ["控制", "减伤"], tips: "血量越低伤害越高", skin: "苍穹", diff: "⭐⭐", winRate: "51.9%" },
    { id: 35, name: "蒙恬", role: "坦克", tags: ["防御", "蓄力"], tips: "战阵冲锋", skin: "秩序", diff: "⭐⭐⭐", winRate: "50.2%" },
    { id: 36, name: "程咬金", role: "坦克", tags: ["回复", "拉扯"], tips: "肉到恶心", skin: "功夫", diff: "⭐⭐", winRate: "51.1%" },
    { id: 37, name: "夏侯惇", role: "坦克", tags: ["控制", "真伤"], tips: "技能全面", skin: "无限", diff: "⭐⭐", winRate: "53.4%" },
    { id: 38, name: "钟馗", role: "坦克", tags: ["钩子", "控制"], tips: "勾人神技", skin: "地狱", diff: "⭐⭐⭐", winRate: "54.8%" },
    { id: 39, name: "东皇太一", role: "坦克", tags: ["压制", "回血"], tips: "强行一换一", skin: "噬天", diff: "⭐⭐", winRate: "55.2%" },
    { id: 40, name: "张飞", role: "坦克", tags: ["护盾", "控制"], tips: "变身搅局", skin: "虎魄", diff: "⭐⭐", winRate: "52.7%" },

    // ========== 射手 ==========
    { id: 41, name: "后羿", role: "射手", tags: ["持续", "分裂"], tips: "站桩输出", skin: "黄金", diff: "⭐", winRate: "54.5%" },
    { id: 42, name: "鲁班七号", role: "射手", tags: ["爆发", "扫射"], tips: "扫射机关枪", skin: "电玩", diff: "⭐", winRate: "53.9%" },
    { id: 43, name: "马可波罗", role: "射手", tags: ["真伤", "位移"], tips: "真伤百分比", skin: "战令", diff: "⭐⭐⭐⭐", winRate: "51.0%" },
    { id: 44, name: "孙尚香", role: "射手", tags: ["爆发", "位移"], tips: "一炮999", skin: "杀手", diff: "⭐⭐⭐", winRate: "52.3%" },
    { id: 45, name: "公孙离", role: "射手", tags: ["位移", "标记"], tips: "最秀射手", skin: "战令", diff: "⭐⭐⭐⭐", winRate: "50.7%" },
    { id: 46, name: "狄仁杰", role: "射手", tags: ["解控", "令牌"], tips: "半肉站撸", skin: "鹰眼", diff: "⭐⭐", winRate: "52.9%" },
    { id: 47, name: "虞姬", role: "射手", tags: ["免疫", "爆发"], tips: "物理克星", skin: "云霓", diff: "⭐⭐⭐", winRate: "51.5%" },
    { id: 48, name: "李元芳", role: "射手", tags: ["探草", "真伤"], tips: "防蹲草丛", skin: "战令", diff: "⭐⭐", winRate: "53.1%" },
    { id: 49, name: "蒙犽", role: "射手", tags: ["持续", "扫射"], tips: "站桩炮台", skin: "战令", diff: "⭐⭐⭐", winRate: "52.2%" },
    { id: 50, name: "黄忠", role: "射手", tags: ["炮台", "范围"], tips: "开大架炮", skin: "冰山", diff: "⭐⭐", winRate: "50.4%" },

    // ========== 辅助 ==========
    { id: 51, name: "朵莉亚", role: "辅助", tags: ["刷新", "治疗"], tips: "刷新队友大招", skin: "新皮肤", diff: "⭐⭐⭐⭐", winRate: "52.1%" },
    { id: 52, name: "大乔", role: "辅助", tags: ["传送", "沉默"], tips: "电梯流", skin: "猫狗", diff: "⭐⭐⭐⭐", winRate: "51.6%" },
    { id: 53, name: "孙膑", role: "辅助", tags: ["加速", "沉默"], tips: "团队加速", skin: "战令", diff: "⭐⭐", winRate: "54.3%" },
    { id: 54, name: "鲁班大师", role: "辅助", tags: ["牵引", "护盾"], tips: "拉人神技", skin: "战令", diff: "⭐⭐⭐", winRate: "51.8%" },
    { id: 55, name: "太乙真人", role: "辅助", tags: ["复活", "加钱"], tips: "复活+经济", skin: "华丽", diff: "⭐⭐⭐", winRate: "53.7%" },
    { id: 56, name: "牛魔", role: "辅助", tags: ["控制", "双抗"], tips: "万金油辅助", skin: "制霸", diff: "⭐⭐", winRate: "54.0%" },
    { id: 57, name: "张飞", role: "辅助", tags: ["护盾", "变身"], tips: "保护后排", skin: "虎魄", diff: "⭐⭐", winRate: "52.7%" },
    { id: 58, name: "桑启", role: "辅助", tags: ["治疗", "控制"], tips: "草丛续航", skin: "新皮肤", diff: "⭐⭐⭐", winRate: "52.4%" },
    { id: 59, name: "明世隐", role: "辅助", tags: ["连接", "增益"], tips: "牵绳射手", skin: "占星", diff: "⭐⭐", winRate: "53.6%" },
    { id: 60, name: "鬼谷子", role: "辅助", tags: ["隐身", "群体"], tips: "隐身拉人", skin: "战令", diff: "⭐⭐⭐", winRate: "51.9%" },
];

// 默认出装方案
const DEFAULT_BUILDS = {
    "铠": {
        build: ["暗影战斧", "抵抗之靴", "反伤刺甲", "永夜守护", "暴烈之甲", "碎星锤"],
        mingwen: { red: ["异变*10", "鹰眼*10", "隐匿*10"], blue: ["调和*10"] },
        tips: "开大后普攻穿插伤害爆炸，半肉出装抗打又有输出"
    },
    "孙悟空": {
        build: ["追击刀锋", "急速战靴", "无尽战刃", "闪电匕首", "碎星锤", "泣血之刃"],
        mingwen: { red: ["无双*10", "鹰眼*10", "夺萃*10"], blue: ["兽痕*10"] },
        tips: "这套出装三棒秒人，铭文带夺萃保证续航"
    },
    "后羿": {
        build: ["急速战靴", "闪电匕首", "无尽战刃", "泣血之刃", "破晓", "逐日之弓"],
        mingwen: { red: ["红月*10", "鹰眼*10", "夺萃*10"], blue: ["兽痕*5", "贪婪*5"] },
        tips: "站撸输出极高，配合太乙真人效果更好"
    },
    "澜": {
        build: ["贪婪之噬", "抵抗之靴", "暗影战斧", "反伤刺甲", "破军", "永夜守护"],
        mingwen: { red: ["异变*10", "鹰眼*10", "隐匿*10"], blue: ["调和*10"] },
        tips: "团战收割能力强，注意入场时机"
    }
};

// 获取英雄默认出装
function getHeroBuild(heroName) {
    return DEFAULT_BUILDS[heroName] || {
        build: ["暗影战斧", "抵抗之靴", "破军", "碎星锤", "名刀·司命", "贤者的庇护"],
        mingwen: { red: ["异变*10", "鹰眼*10", "隐匿*10"], blue: ["调和*10"] },
        tips: "根据对局情况调整出装顺序"
    };
}

// 按职业统计英雄数量
function getRoleCount(role) {
    return HEROES.filter(h => h.role === role).length;
}

// 搜索英雄
function searchHeroes(query) {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return HEROES.filter(h => 
        h.name.includes(q) || 
        h.role.includes(q) || 
        h.tags.some(t => t.includes(q))
    ).slice(0, 8);
}