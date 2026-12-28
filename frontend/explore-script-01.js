
// A shared, shuffled pool of 50 distinct story events. Each choice applies real costs/rewards.
const eventRow=(name,story,a,b)=>({name,story,options:[a,b]});
const opt=(name,info,fx)=>({name,info,fx});
const SPECIAL=[
eventRow('斷鐘修道院','塔內傳來無人敲響的鐘聲。',opt('祈禱','回復25 HP、12 MP',{hp:25,mp:12}),opt('翻找經卷','消耗8 MP，抽2張牌',{mp:-8,draw:2})),
eventRow('黑玫瑰庭園','帶刺的玫瑰環抱著一座雕像。',opt('採集花瓣','失去6 HP，獲35絨幣',{hp:-6,coins:35}),opt('照料花圃','獲6經驗、回復12 HP',{xp:6,hp:12})),
eventRow('銀燭寄信人','戴面紗的旅人遞來密封信件。',opt('拆開信封','抽1張牌、獲碎片線索',{draw:1,clue:1}),opt('歸還信件','獲22絨幣與4經驗',{coins:22,xp:4})),
eventRow('月光井','水面倒映出陌生的星座。',opt('汲取泉水','回復32 MP',{mp:32}),opt('投入硬幣','花15絨幣，獲1件戰利品',{coins:-15,loot:1})),
eventRow('雪原流浪商','一輛馬車停在枯樹旁。',opt('買魔法卷','花18絨幣，抽2張牌',{coins:-18,draw:2}),opt('幫忙修車','獲30絨幣、3經驗',{coins:30,xp:3})),
eventRow('羽翼石像','石像低頭注視你的魔獸。',opt('注入魔力','消耗15 MP，獲10經驗',{mp:-15,xp:10}),opt('靜默聆聽','回復15 HP、8 MP',{hp:15,mp:8})),
eventRow('遺忘的棋局','黑白棋子自行移動。',opt('參與對弈','擲骰4以上抽3牌，否則消耗8 MP',{risk:{min:4,yes:{draw:3},no:{mp:-8}}}),opt('觀察棋路','獲4經驗、抽1張牌',{xp:4,draw:1})),
eventRow('蛛絲密室','封存的櫃子浮著金色微光。',opt('破除封印','失去12 HP，獲1件戰利品',{hp:-12,loot:1}),opt('取走小匣','獲25絨幣',{coins:25})),
eventRow('迷途貓靈','一隻小貓指向林間支路。',opt('跟隨貓靈','增加3步、獲碎片線索',{steps:3,clue:1}),opt('餵養牠','花8絨幣，回復25 HP',{coins:-8,hp:25})),
eventRow('裂紋星鏡','碎裂鏡面偶爾顯露遠方浮島。',opt('察看倒影','消耗10 MP，獲碎片線索、抽1牌',{mp:-10,clue:1,draw:1}),opt('收起鏡片','獲18絨幣、5經驗',{coins:18,xp:5})),
eventRow('灰鴉的交易','灰鴉銜著一枚發亮戒指。',opt('交換金幣','花30絨幣，獲1件戰利品',{coins:-30,loot:1}),opt('分享食物','獲8經驗',{xp:8})),
eventRow('冰封花房','玻璃房內仍開著溫暖的花。',opt('休息','回復35 HP',{hp:35}),opt('研究魔植','獲9經驗、消耗6 MP',{xp:9,mp:-6})),
eventRow('暗夜書庫','書頁在無風的房間飛舞。',opt('閱讀禁書','消耗12 MP，抽3張牌',{mp:-12,draw:3}),opt('整理書架','獲20絨幣、6經驗',{coins:20,xp:6})),
eventRow('守墓人的請求','守墓人找不到墓碑上的銘文。',opt('修復銘文','獲碎片線索、7經驗',{clue:1,xp:7}),opt('點亮墓燈','消耗8 MP，獲1件戰利品',{mp:-8,loot:1})),
eventRow('雪中八音盒','古老旋律令魔獸安靜下來。',opt('聽完旋律','回復20 HP、20 MP',{hp:20,mp:20}),opt('上緊發條','抽2張牌',{draw:2})),
eventRow('流星觀測臺','破損望遠鏡指向銀河。',opt('校準鏡片','消耗10 MP，獲線索與8經驗',{mp:-10,clue:1,xp:8}),opt('收集星塵','獲30絨幣',{coins:30})),
eventRow('銀月裁縫','裁縫正在縫補探險斗篷。',opt('購買護符','花25絨幣，本輪探索+3步',{coins:-25,steps:3}),opt('替他送布','獲20絨幣、5經驗',{coins:20,xp:5})),
eventRow('倒影回廊','牆上的影子比你慢了半拍。',opt('穿越回廊','增加4步、消耗13 MP',{steps:4,mp:-13}),opt('研究影子','獲8經驗',{xp:8})),
eventRow('骨瓷茶會','一張桌子排著空茶杯。',opt('品嚐熱茶','回復28 HP、10 MP',{hp:28,mp:10}),opt('整理餐具','獲27絨幣、抽1牌',{coins:27,draw:1})),
eventRow('寒晶寶箱','鎖孔刻著六面骰的圖案。',opt('試試運氣','擲骰5以上獲1件戰利品，否則獲15絨幣',{risk:{min:5,yes:{loot:1},no:{coins:15}}}),opt('安全拆鎖','消耗12 MP，抽2牌',{mp:-12,draw:2})),
eventRow('雙生月門','兩扇門透出不同顏色的光。',opt('銀門','回復38 MP',{mp:38}),opt('紫門','增加3步、抽1張牌',{steps:3,draw:1})),
eventRow('落雪郵車','散落的包裹堆在小徑上。',opt('協助配送','獲42絨幣',{coins:42}),opt('找回信件','獲7經驗與線索',{xp:7,clue:1})),
eventRow('薔薇迷宮','藤蔓正緩慢改變道路。',opt('魔法開路','消耗12 MP，增加5步',{mp:-12,steps:5}),opt('記下路線','獲5經驗、抽1張牌',{xp:5,draw:1})),
eventRow('古堡廚房','壁爐上煮著濃郁的湯。',opt('喝下暖湯','回復42 HP',{hp:42}),opt('打包湯品','取得1瓶暖心藥水',{potion:1})),
eventRow('星盤工匠','工匠展示一個會旋轉的星盤。',opt('修好星盤','消耗15 MP，獲線索、抽2牌',{mp:-15,clue:1,draw:2}),opt('賣出零件','獲32絨幣',{coins:32})),
eventRow('虛空祕鈴','銀鈴每晃一下便出現微光。',opt('搖響三次','擲骰4以上獲10經驗，否則回復12 MP',{risk:{min:4,yes:{xp:10},no:{mp:12}}}),opt('封存銀鈴','獲1件戰利品，消耗12 MP',{loot:1,mp:-12})),
eventRow('失落的旅記','日記寫著某處遺跡的方向。',opt('閱讀最後一頁','獲碎片線索、5經驗',{clue:1,xp:5}),opt('回收紙張','抽2張牌',{draw:2})),
eventRow('雪鶴群舞','一群雪鶴引領著上升的氣流。',opt('追隨雪鶴','增加4步',{steps:4}),opt('休憩觀舞','回復18 HP、18 MP',{hp:18,mp:18})),
eventRow('無主馬廄','旅馬腳邊散落著乾草。',opt('借用旅馬','花12絨幣，增加4步',{coins:-12,steps:4}),opt('整理馬廄','獲25絨幣、4經驗',{coins:25,xp:4})),
eventRow('冰璃樂師','樂師演奏著令人振奮的旋律。',opt('聆聽樂章','獲10經驗',{xp:10}),opt('合奏','消耗6 MP，抽2張牌、回復12 HP',{mp:-6,draw:2,hp:12})),
eventRow('沉眠水晶','水晶內封著一束月光。',opt('釋放魔力','回復45 MP',{mp:45}),opt('敲下晶屑','失去8 HP、獲35絨幣',{hp:-8,coins:35})),
eventRow('冬日修行者','修行者示範平衡魔力的方法。',opt('參與修行','消耗10 MP、獲12經驗',{mp:-10,xp:12}),opt('冥想','回復20 MP、抽1張牌',{mp:20,draw:1})),
eventRow('雪山吊橋','斷橋邊的繩索仍可使用。',opt('攀爬渡橋','失去8 HP，增加5步',{hp:-8,steps:5}),opt('尋找小道','增加2步、獲4經驗',{steps:2,xp:4})),
eventRow('夜市占卜者','占卜者攤開繪滿星星的卡牌。',opt('詢問碎片','花12絨幣，獲線索與1張牌',{coins:-12,clue:1,draw:1}),opt('免費占卜','回復17 MP',{mp:17})),
eventRow('寂靜神龕','神龕裡的一盞燈仍在燃燒。',opt('供奉心意','花20絨幣，獲1件戰利品',{coins:-20,loot:1}),opt('跪坐祈願','回復30 HP、5經驗',{hp:30,xp:5})),
eventRow('雪夜紙船','漂浮的紙船載著一小束光。',opt('接住紙船','抽2張牌、獲8絨幣',{draw:2,coins:8}),opt('許願放行','獲9經驗，回復10 MP',{xp:9,mp:10})),
eventRow('古老煉金爐','爐火照亮一排空藥瓶。',opt('煉製藥水','消耗15 MP，獲2瓶藥水',{mp:-15,potion:2}),opt('出售原料','獲38絨幣',{coins:38})),
eventRow('山巔鐘擺','一枚鐘擺指向更深的森林。',opt('循鐘擺感應','獲碎片線索、增加2步',{clue:1,steps:2}),opt('研讀刻度','獲8經驗',{xp:8})),
eventRow('白銀鎖鏈','雪地中的鎖鏈繫著一只袋子。',opt('解開鎖鏈','消耗9 MP，獲45絨幣',{mp:-9,coins:45}),opt('剪斷鎖鏈','失去10 HP，獲2張牌',{hp:-10,draw:2})),
eventRow('幽蘭藥師','藥師請你挑選一株發光草藥。',opt('月白草','回復30 HP、15 MP',{hp:30,mp:15}),opt('紫晶草','取得藥水、4經驗',{potion:1,xp:4})),
eventRow('破碎王座','王座扶手藏有精細紋章。',opt('拓印紋章','消耗12 MP，獲12經驗',{mp:-12,xp:12}),opt('拾取飾物','獲30絨幣、抽1牌',{coins:30,draw:1})),
eventRow('雪靈的遊戲','雪靈邀你猜測它手中的石子。',opt('猜大小','擲骰4以上獲40絨幣，否則獲5絨幣',{risk:{min:4,yes:{coins:40},no:{coins:5}}}),opt('陪牠玩耍','回復20 HP、6經驗',{hp:20,xp:6})),
eventRow('夢境水池','池水顯露未曾見過的森林。',opt('凝視夢境','消耗8 MP，獲線索與2張牌',{mp:-8,clue:1,draw:2}),opt('飲下清水','回復35 MP',{mp:35})),
eventRow('永夜旅館','燭光從半掩的木門溢出。',opt('租一晚房','花20絨幣，回復45 HP、25 MP',{coins:-20,hp:45,mp:25}),opt('打工','獲35絨幣、6經驗',{coins:35,xp:6})),
eventRow('暗銀花冠','雪堆裡有一頂完好的花冠。',opt('戴上花冠','回復18 HP、獲1件戰利品（消耗10 MP）',{hp:18,loot:1,mp:-10}),opt('送還花冠','獲12經驗',{xp:12})),
eventRow('遠古吟唱石','石碑重複著古老咒語。',opt('模仿咒語','消耗14 MP，抽3牌',{mp:-14,draw:3}),opt('記下旋律','獲8經驗、15絨幣',{xp:8,coins:15})),
eventRow('聖夜星樹','枝頭懸掛著閃爍的小禮盒。',opt('取下禮盒','獲藥水、2張牌',{potion:1,draw:2}),opt('掛上祝福','回復35 HP、15 MP',{hp:35,mp:15})),
eventRow('雪狐信使','小狐狸背著一卷銀色地圖。',opt('跟著信使','增加3步、獲碎片線索',{steps:3,clue:1}),opt('幫牠背包','獲30絨幣、5經驗',{coins:30,xp:5})),
eventRow('荊棘寶庫','門扉的荊棘包圍著光華。',opt('魔法解封','消耗20 MP，獲1件戰利品、抽1牌',{mp:-20,loot:1,draw:1}),opt('繞往側室','獲35絨幣、8經驗',{coins:35,xp:8})),
eventRow('極光之約','極光下的古老誓言等待旅人回應。',opt('追尋極光','獲碎片線索、增加4步',{clue:1,steps:4}),opt('接受祝福','回復25 HP、25 MP、5經驗',{hp:25,mp:25,xp:5}))
];
const FIELDS=[
 {name:'銀月潮汐',desc:'所有旅人每大輪額外回復12 MP',mp:12},
 {name:'極光長徑',desc:'所有旅人探索骰額外移動1步',steps:1},
 {name:'血色鐘聲',desc:'所有戰鬥參與者攻擊骰上限+2',atk:2},
 {name:'黑曜結界',desc:'所有戰鬥參與者防禦骰上限+2',def:2},
 {name:'雪靈祝願',desc:'所有旅人每大輪回復8 HP',hp:8},
 {name:'星塵豐收',desc:'所有旅人每大輪獲得15絨幣',coins:15}
];

'use strict';


const ORIGINAL={"cards": {"slime": [{"name": "柔眠膠體", "op": "keep", "cost": 1}, {"name": "彈跳增幅", "op": "amp", "cost": 2}, {"name": "星光凝聚", "op": "copyHand", "cost": 1}, {"name": "黏液治癒", "op": "heal", "cost": 2}, {"name": "晶膜守護", "op": "guard", "cost": 1}, {"name": "水滴爆發", "op": "burst", "cost": 3}, {"name": "幻影分身", "op": "copyEnemy", "cost": 3}, {"name": "核心覺醒", "op": "awake", "cost": 5}, {"name": "元素吞噬", "op": "eat", "cost": 1}, {"name": "再生重構", "op": "copyDiscard", "cost": 2}], "cat": [{"name": "月眠安撫", "op": "sleepInvest", "cost": 1}, {"name": "月華沐浴", "op": "discardBid", "cost": 2}, {"name": "幻貓戲心", "op": "discardDraw", "cost": 1}, {"name": "織夢捕獵", "op": "recover", "cost": 2}, {"name": "影縛禁錮", "op": "tax", "cost": 2}, {"name": "靈動預知", "op": "peek", "cost": 1}, {"name": "親和結緣", "op": "bypass", "cost": 1}, {"name": "月影覺醒", "op": "awake", "cost": 5}, {"name": "幻蝶引導", "op": "discardFund", "cost": 2}, {"name": "月護結界", "op": "discardGuard", "cost": 1}], "fox": [{"name": "九尾幻舞", "op": "stack", "cost": 1}, {"name": "月影之夢", "op": "stackInvest", "cost": 2}, {"name": "狐之嬉戲", "op": "stackDraw", "cost": 2}, {"name": "靈狐之憩", "op": "preserve", "cost": 1}, {"name": "狐影魅惑", "op": "stackWeak", "cost": 2}, {"name": "九尾怒焰", "op": "stackBurst", "cost": 4}, {"name": "狐之眷戀", "op": "stackBoost", "cost": 2}, {"name": "靈狐覺醒", "op": "awake", "cost": 5}, {"name": "狐之驚嘆", "op": "stackDiscount", "cost": 1}, {"name": "月華之護", "op": "stackGuard", "cost": 1}], "rabbit": [{"name": "電子脈衝", "op": "rbPulse", "cost": 1}, {"name": "兔躍指令", "op": "rbJump", "cost": 2}, {"name": "數據回流", "op": "rbFlow", "cost": 2}, {"name": "頻率重構", "op": "rbSwitch", "cost": 1}, {"name": "量子屏障", "op": "rbShield", "cost": 1}, {"name": "訊號干擾", "op": "rbJam", "cost": 2}, {"name": "能源回收", "op": "rbRecover", "cost": 2}, {"name": "終端覺醒", "op": "awake", "cost": 5}, {"name": "極速運算", "op": "rbCompute", "cost": 3}, {"name": "過載電擊", "op": "rbBlast", "cost": 4}], "deer": [{"name": "翠葉萌生", "op": "deerDraw", "cost": 1}, {"name": "靈泉沐浴", "op": "deerFlow", "cost": 2}, {"name": "森林共鳴", "op": "deerEcho", "cost": 2}, {"name": "荊棘反噬", "op": "deerThorn", "cost": 2}, {"name": "聖鹿庇佑", "op": "guard", "cost": 1}, {"name": "萬物滋養", "op": "deerGrow", "cost": 3}, {"name": "靈藤束縛", "op": "deerBind", "cost": 2}, {"name": "女神恩賜", "op": "awake", "cost": 5}, {"name": "翡翠屏障", "op": "deerShield", "cost": 2}, {"name": "生命輪轉", "op": "deerReturn", "cost": 2}]}, "treasures": [{"name": "時光懷錶", "value": 3, "idx": 0}, {"name": "星舞寶匣", "value": 2, "idx": 1}, {"name": "星城水晶球", "value": 3, "idx": 2}, {"name": "晨曦羽筆", "value": 2, "idx": 3}, {"name": "流光沙漏", "value": 2, "idx": 4}, {"name": "花印信箋", "value": 1, "idx": 5}, {"name": "旋律留聲機", "value": 2, "idx": 6}, {"name": "金葉鑰匙", "value": 2, "idx": 7}, {"name": "秘法之書", "value": 3, "idx": 8}, {"name": "幻星提燈", "value": 2, "idx": 9}, {"name": "幻蝶金籠", "value": 2, "idx": 10}, {"name": "王者冠冕", "value": 4, "idx": 11}, {"name": "星輝茶盞", "value": 2, "idx": 12}, {"name": "星露香瓶", "value": 2, "idx": 13}, {"name": "星環儀", "value": 3, "idx": 14}, {"name": "幻夢手鏡", "value": 2, "idx": 15}, {"name": "月華摺扇", "value": 2, "idx": 16}, {"name": "獨角獸雕像", "value": 1, "idx": 17}, {"name": "金弦提琴", "value": 2, "idx": 18}, {"name": "夢幻城堡", "value": 4, "idx": 19}, {"name": "絢光蝶飾", "value": 3, "idx": 20}, {"name": "極光水晶", "value": 3, "idx": 21}, {"name": "晨光晶蓮", "value": 3, "idx": 22}, {"name": "月影星盞", "value": 2, "idx": 23}, {"name": "月影吊飾", "value": 2, "idx": 24}, {"name": "流光膠卷", "value": 2, "idx": 25}, {"name": "幻夢面具", "value": 2, "idx": 26}, {"name": "森林契卷", "value": 2, "idx": 27}, {"name": "絨語鈴結", "value": 2, "idx": 28}, {"name": "星眠捕夢網", "value": 2, "idx": 29}]};
ORIGINAL.cards.snow=[{"name":"霜光護佑","op":"keep","cost":8},{"name":"雪徑穿行","op":"keep","cost":9},{"name":"冰晶碎擊","op":"keep","cost":12},{"name":"雪絨微光","op":"keep","cost":9},{"name":"霜盾","op":"keep","cost":13},{"name":"雪原回聲","op":"keep","cost":11},{"name":"晶息凝聚","op":"keep","cost":13},{"name":"覺醒・冰雪精靈","op":"keep","cost":0},{"name":"寒星落","op":"keep","cost":15},{"name":"冬日祝禱","op":"keep","cost":16}];
const FRAGMENTS=3, ENERGY=3, CAP=8, KINDS=[0,1,2,3,4,5,6,8,9], DIRS=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
const PETS={fox:{name:'幻璃',species:'九尾幻狐',hp:48,mp:120,color:'#f49d95',trait:'幻力連鎖',awake:'Lv.5：攻擊+3，幻力上限12，怒焰引爆額外+2'},cat:{name:'貓貓',species:'月影幻貓',hp:44,mp:130,color:'#c9a5f5',trait:'捨牌連鎖',awake:'Lv.5：移動+1、回合回魔+5，攻防牌額外+2，捨牌回魔12'},slime:{name:'露姆',species:'夢境史萊姆',hp:56,mp:100,color:'#c5a4ed',trait:'複製增幅',awake:'Lv.5：防禦+2、HP上限+6，複製牌效果2倍'},rabbit:{name:'月兔',species:'電子兔姬',hp:44,mp:110,color:'#93b9f5',trait:'電能超頻',awake:'Lv.5：攻擊+2、防禦+1，電能上限10，每大輪切換2次'},deer:{name:'翡翠',species:'森冠聖鹿',hp:60,mp:90,color:'#a8dcad',trait:'森林誓約',awake:'Lv.5：HP上限+12、防禦+1，強化森林誓約'}};
PETS.snow={"name":"雪精靈","species":"雪精靈","hp":45,"mp":125,"color":"#afdeef","trait":"雪徑尋蹤：視野半徑3格，每大輪首次踏入3個新地塊，取得一條精確線索","awake":"Lv.5：視野半徑4格；每輪首次踏入2個新地塊即可取得精確線索"};
const TERRAIN=[{name:'雪原',cost:1,icon:'❄',top:'#e4edf0',side:'#a9bdc4'},{name:'雪林',cost:1,icon:'🌲',top:'#a7c7af',side:'#577c69'},{name:'冰湖',cost:2,icon:'💧',top:'#b4dce6',side:'#6a9bac'},{name:'山嶺',cost:3,icon:'⛰',top:'#bdc3ca',side:'#778795'},{name:'花谷',cost:1,icon:'🌸',top:'#d8d3df',side:'#a69cba'},{name:'古道',cost:1,icon:'🍂',top:'#d9c9ae',side:'#ac9071'}];
const EVENTS={plain:['雪地',''],mob:['野生魔物','⚔'],elite:['精英魔物','⚔'],boss:['祕境首領','👑'],relic:['遺落補給箱','💎'],card:['魔法之樹','✦'],camp:['休憩營地','🏕'],shop:['旅人商店','🏡'],trial:['祕境試煉','📜'],portal:['星光傳送門','🌀'],festival:['暖雪祝福','🎁'],fragment:['祭壇碎片遺跡','✦'],altar:['隱藏祭壇','⛩'],offering:['祭壇供奉','✦'],gate:['終點大門','✧'],special:['神祕事件','✧']};
const SKILLS={
 fox:{0:{cost:9,dmg:16,stack:2},1:{cost:11,heal:19,mp:5},2:{cost:12,dmg:13,draw:2},3:{cost:7,mp:20,shield:8},4:{cost:13,dmg:18,weak:1},5:{cost:22,dmg:23,burst:1},6:{cost:14,shield:22,stack:2},8:{cost:15,dmg:26},9:{cost:13,shield:25,heal:8}},
 cat:{0:{cost:10,heal:23},1:{cost:9,dmg:14,discard:1,mp:15},2:{cost:11,dmg:19,discard:1,draw:2},3:{cost:12,dmg:23},4:{cost:14,dmg:15,weak:2},5:{cost:6,draw:3,mp:10},6:{cost:11,heal:12,recover:1},8:{cost:16,dmg:20,discard:1},9:{cost:13,shield:28,discard:1}},
 slime:{0:{cost:7,mp:19,shield:7},1:{cost:10,dmg:16,shield:5},2:{cost:10,draw:2,fuse:1},3:{cost:14,heal:29},4:{cost:11,shield:26},5:{cost:14,dmg:25},6:{cost:12,copy:1,shield:8},8:{cost:15,dmg:18,discard:1,mp:16},9:{cost:17,heal:22,recover:1}},
 rabbit:{0:{cost:9,dmg:16,charge:2},1:{cost:11,dmg:15,draw:1,charge:1},2:{cost:6,mp:23},3:{cost:9,charge:3,shield:12},4:{cost:13,shield:28},5:{cost:12,dmg:18,weak:1},6:{cost:8,heal:13,mp:13},8:{cost:15,dmg:21,draw:2},9:{cost:20,dmg:22,over:1}},
 deer:{0:{cost:9,heal:19},1:{cost:8,mp:17,heal:10},2:{cost:12,dmg:19,shield:8},3:{cost:13,dmg:24},4:{cost:12,shield:28},5:{cost:15,heal:31},6:{cost:13,dmg:17,weak:2},8:{cost:11,shield:23,mp:8},9:{cost:18,heal:23,dmg:17}}
};
SKILLS.snow={"0":{"cost":8,"shield":22},"1":{"cost":9,"mp":15,"draw":2},"2":{"cost":12,"dmg":19},"3":{"cost":9,"heal":16,"mp":10},"4":{"cost":13,"shield":28},"5":{"cost":11,"mp":20,"draw":2},"6":{"cost":13,"heal":22},"8":{"cost":15,"dmg":24},"9":{"cost":16,"heal":25,"mp":12}};
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),range=n=>Array.from({length:n},(_,i)=>i),shuffle=(a,rng)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;};
const roll=g=>g.training187?4:1+Math.floor(g.rng()*6),key=(q,r)=>q+','+r,dist=(a,b)=>(Math.abs(a.q-b.q)+Math.abs(a.r-b.r)+Math.abs(a.q+a.r-b.q-b.r))/2;
const cardName=(p,c)=>ORIGINAL.cards[p.pet][c.kind].name,cardCost=(p,c)=>c.kind===7?0:Math.max(1,SKILLS[p.pet][c.kind].cost+4*(c.lv-1)-(p.pet==='cat'&&p.awake?3:0)-(p.pet==='rabbit'&&p.mode==='eco'?2:0));
const DICE_NAMES={atk:'攻擊',def:'防禦',act:'行動',awake:'覺醒'};
const cardType=(p,c)=>{if(c.kind===7)return 'awake';const s=SKILLS[p.pet][c.kind];return s.dmg?'atk':s.shield&&!s.heal&&!s.mp?'def':'act';};
const skillScale=(p,c)=>[1,1.8,2.7][c.lv-1]*(c.copy&&p.pet==='slime'?(p.awake?2:1.5):1);
function stats(p,c){if(c.kind===7)return {type:'awake',bonus:0,hp:0,mp:0,steps:0};const raw=SKILLS[p.pet][c.kind],type=cardType(p,c),l=skillScale(p,c);if(type==='atk')return {type,bonus:Math.round((2+(raw.dmg||0)*.22)*l),trait:raw.burst?'burst':raw.over?'over':raw.weak?'weak':null,heal:raw.heal?Math.round(raw.heal*l*.3):0};if(type==='def')return {type,bonus:Math.round((2+(raw.shield||0)*.18)*l),trait:raw.copy?'copy':null};return {type,hp:Math.round((raw.heal||0)*l*.52),mp:Math.round((raw.mp||0)*l*.7),steps:Math.ceil((raw.draw?2:1)*l),bonus:Math.round((raw.shield||0)*l*.2),trait:raw.fuse?'fuse':raw.recover?'recover':null};}
function cardDesc(p,c){if(c.kind===7)return '免費覺醒｜不消耗MP與卡牌能量，只能使用一次。'+PETS[p.pet].awake;const s=stats(p,c);let a=[DICE_NAMES[s.type]+'能量 '+c.lv];if(s.type==='atk')a.push('本次攻擊骰後固定 +'+s.bonus);if(s.type==='def')a.push('本次防禦骰後固定 +'+s.bonus);if(s.type==='act'){a.push('探索時 +'+s.steps+'步');if(s.hp)a.push('回復 '+s.hp+' HP');if(s.mp)a.push('回復 '+s.mp+' MP');if(s.bonus)a.push('戰鬥本次骰後固定 +'+s.bonus);if(!s.hp&&!s.mp&&!s.bonus)a.push('戰鬥本次骰後固定 +'+(3*c.lv));}if(s.trait==='burst')a.push('消耗幻力提升攻擊骰');if(s.trait==='over')a.push('消耗電能提升攻擊骰');if(s.trait==='weak')a.push('使敵方下次攻擊骰上限−3');if(s.heal)a.push('回復'+s.heal+' HP');return a.join(' · ');}


function log(g,text,mine=(g.battle?g.battle.fighters.some(x=>!x.npc&&x.i===0):g.actor===0)){g.logs.unshift({text,r:g.round,mine,audience:text.startsWith('【全圖】')?g.players.map(p=>p.i):g.battle?g.battle.fighters.filter(p=>!p.npc).map(p=>p.i):[g.actor]});if(g.logs.length>100)g.logs.pop();}
function freshCard(p,k,i){return {kind:k,lv:1,ids:[i],copy:false};}
function createPlayer(g,i,pet,home){const b=PETS[pet],kinds=range(40).map(j=>KINDS[j%9]),p={i,pet,name:b.name,hp:b.hp,maxHp:b.hp,mp:b.mp,maxMp:b.mp,atk:10,def:4,shield:0,weak:0,xp:0,level:1,coins:70,deck:shuffle(kinds.map((k,j)=>freshCard(null,k,j)),g.rng),hand:[],discard:[],lastCard:null,stack:0,stackTotal:0,spent:0,energy:0,energySpent:0,discarded:0,copyCount:0,vows:new Set(),awake:false,awakeGranted:false,reason:'free',reasonUsed:false,reasonChoiceLocked:false,reasonAttack:0,reasonGuard:0,mode:'eco',switchUsed:0,manualUsed:false,copyUsed:false,catPlays:0,deerForm:'grove',vow:'harvest',vowDone:false,vowLocked:false,pos:home,start:home,sleepUntil:0,seen:new Set(),visited:new Set([home]),sites:new Set(),mobs:0,bosses:0,marks:0,fragments:[],items:{potion:1},relics:[],pvp:0,final:null,roll:0,steps:0,exploreEnergy:3,extraSteps:0,moveBonus:0,regenBonus:0,levelBuffs:[],pendingLevels:[],clue:null,clueDir:null,hints:[],last:null,roam:0};draw(g,p,5);return p;}
function draw(g,p,n){for(let k=0;k<n&&p.hand.length<CAP;k++){if(!p.deck.length){if(!p.discard.length)break;p.deck=shuffle(p.discard,g.rng);p.discard=[];}p.hand.push(p.deck.pop());}}
function discardCard(p,c){const i=p.hand.indexOf(c);if(i<0)return false;p.hand.splice(i,1);if(!c.copy&&c.kind!==7)p.discard.push(c);return true;}
const same=(a,b)=>a&&b&&a!==b&&!a.copy&&!b.copy&&a.kind!==7&&b.kind!==7&&a.kind===b.kind&&a.lv===b.lv&&a.lv<3;
function merge(g,p,a,b){if(!p.hand.includes(a)||!p.hand.includes(b)||!same(a,b))return false;p.hand=p.hand.filter(c=>c!==a&&c!==b);const c={kind:a.kind,lv:a.lv+1,copy:false,ids:[...a.ids,...b.ids]};p.hand.push(c);log(g,p.name+' 合成 '+cardName(p,c)+' '+c.lv+'階');return c;}
function gainHp(p,n){p.hp=clamp(p.hp+n,0,p.maxHp);}
function gainMp(p,n){p.mp=clamp(p.mp+n,0,p.maxMp);}
const LEVEL_BOONS=[
 {name:'猩紅利爪',desc:'攻擊骰上限 +2',apply:p=>p.atk+=2},
 {name:'黑銀護甲',desc:'防禦骰上限 +1',apply:p=>p.def+=1},
 {name:'月桂之心',desc:'HP上限 +8，回復8 HP',apply:p=>{p.maxHp+=8;gainHp(p,8)}},
 {name:'星夜靈泉',desc:'MP上限 +15，回復15 MP',apply:p=>{p.maxMp+=15;gainMp(p,15)}},
 {name:'風行羽翼',desc:'每大輪探索骰 +1步',apply:p=>p.moveBonus++},
 {name:'永燃燭火',desc:'每大輪額外回復8 MP',apply:p=>p.regenBonus+=8}
];
function grantAwake(g,p){
 if(p.npc||p.awake||p.awakeGranted||p.level<5)return false;
 p.awakeGranted=true;
 if(p.hand.length>=CAP){const displaced=p.hand.pop();if(!displaced.copy)p.deck.push(displaced);}
 p.hand.unshift({kind:7,lv:1,ids:[],copy:false});
 outcome(g,'Lv.5・'+cardName(p,p.hand[0])+' 已加入手牌（免費）',p.i===0);return true;
}
function awaken(g,p){if(p.npc||p.awake||p.level<5)return false;p.awake=true;
 const effects={fox:()=>{p.atk+=3},cat:()=>{p.moveBonus++;p.regenBonus+=5},slime:()=>{p.def+=2;p.maxHp+=6;gainHp(p,6)},rabbit:()=>{p.atk+=2;p.def+=1},deer:()=>{p.maxHp+=12;gainHp(p,12);p.def+=1},snow:()=>{reveal(g,p)}};effects[p.pet]();gainHp(p,8);gainMp(p,20);
 outcome(g,p.name+' ✧ '+PETS[p.pet].awake,p.i===0);return true;
}
const REASONS={
 rest:{name:'疲憊之心',skill:'此刻歇息',desc:'回復40 MP。'},
 quiet:{name:'紛擾之心',skill:'無聲領域',desc:'抵銷2次虛弱減益，下次攻擊骰後固定+3。'},
 warm:{name:'牽絆之心',skill:'未盡溫柔',desc:'抽2張牌，回復20 MP。'},
 restart:{name:'迷途之心',skill:'重新啟程',desc:'抽3張牌。'},
 release:{name:'烈焰之心',skill:'情緒解放',desc:'下次攻擊骰後固定+8。'},
 free:{name:'自由之心',skill:'無拘幻想',desc:'隨機獲得歇息、重新啟程、情緒解放或無聲領域。'}
};
const VOWS={harvest:'豐饒',mercy:'慈悲',glory:'榮耀'};
function ownAction(g,p){return !g.finished&&!p.sleepUntil&&(g.battle?battleActor(g)===p:g.actor===p.i&&['roll','move'].includes(g.phase))}
// Heart tree V0.17.2: 4 shared points, 20 selectable nodes for the current heart.
const REASON_COMMON_NODES=["bid1","bid2","bid3","bid4","fund1","fund2","coin1","future1","draw1","draw2","discount1","thin1","guard1","boost1","tax1","weak1"];
const REASON_NODE_NAMES={"bid1":"鋒芒","bid2":"逆勢","bid3":"搶先","bid4":"追逐","fund1":"積蓄","fund2":"回息","coin1":"拾金","future1":"遠見","draw1":"靈感","draw2":"補給","discount1":"巧手","thin1":"空手","guard1":"守護","boost1":"蓄勢","tax1":"淨化","weak1":"振作","rest1":"安息","rest2":"晨光","rest3":"養息","rest4":"甦醒","quiet1":"靜界","quiet2":"微光","quiet3":"沉靜","quiet4":"無聲","warm1":"相依","warm2":"餘溫","warm3":"牽手","warm4":"約定","restart1":"新程","restart2":"尋路","restart3":"拾憶","restart4":"啟星","release1":"焰起","release2":"餘燼","release3":"烈心","release4":"燃光","free1":"夢息","free2":"夢行","free3":"夢焰","free4":"夢靜"};
function normalizeReasonNodes(reason,nodes){
 if(!Array.isArray(nodes)||!REASONS[reason])return [];
 const allowed=new Set([...REASON_COMMON_NODES,...[1,2,3,4].map(i=>reason+i)]);
 return [...new Set(nodes.filter(id=>allowed.has(id)))].slice(0,4);
}
function applyReasonNodes(g,p,k,nodes,before){
 const {hand,lowHp,lowMp,halfMp,oldGuard}=before;
 const atk=n=>p.reasonAttack=(p.reasonAttack||0)+n,guard=n=>p.reasonGuard=Math.min(4,(p.reasonGuard||0)+n);
 const hp=n=>gainHp(p,n),mp=n=>gainMp(p,n),drawN=n=>draw(g,p,n);
 for(const id of nodes){switch(id){
  case "bid1": atk(2);break;
  case "bid2": atk(lowHp?3:1);break;
  case "bid3": atk(g.battle?.round===1?3:1);break;
  case "bid4": atk(p.mobs>0?3:1);break;
  case "fund1": mp(10);break;
  case "fund2": mp(lowMp?13:8);break;
  case "coin1": p.coins+=8;break;
  case "future1": hp(5);mp(5);break;
  case "draw1": drawN(1);break;
  case "draw2": drawN(hand<=3?2:1);break;
  case "discount1": drawN(1);mp(4);break;
  case "thin1": if(hand<=2)drawN(2);else mp(6);break;
  case "guard1": guard(1);break;
  case "boost1": atk(1);guard(1);break;
  case "tax1": p.weak=0;mp(5);break;
  case "weak1": p.weak=0;hp(5);break;
  case "rest1": mp(halfMp?15:6);break;
  case "rest2": if(!halfMp)drawN(1);else mp(6);break;
  case "rest3": hp(8);break;
  case "rest4": if(hand<=3)drawN(1);else guard(1);break;
  case "quiet1": guard(1);atk(1);break;
  case "quiet2": if(oldGuard>0)drawN(1);else hp(5);break;
  case "quiet3": mp(halfMp?12:6);break;
  case "quiet4": p.weak=0;atk(2);break;
  case "warm1": hp(7);break;
  case "warm2": mp(halfMp?12:5);break;
  case "warm3": hp(lowHp?9:4);break;
  case "warm4": drawN(1);hp(4);break;
  case "restart1": drawN(1);break;
  case "restart2": mp(10);break;
  case "restart3": hp(hand<=3?7:3);break;
  case "restart4": atk(2);mp(4);break;
  case "release1": atk(2);break;
  case "release2": atk(lowHp?3:1);break;
  case "release3": p.weak=0;hp(5);break;
  case "release4": atk(2);mp(5);break;
  case "free1": mp(k==="rest"?12:4);break;
  case "free2": if(k==="restart")drawN(1);else mp(4);break;
  case "free3": atk(k==="release"?3:1);break;
  case "free4": if(k==="quiet")guard(1);else hp(4);break;
 }}
}
function useReason(g,p){
 if(!ownAction(g,p)||p.reasonUsed)return false;
 p.reasonUsed=true;let k=p.reason;
 if(k==='free')k=['rest','restart','release','quiet'][Math.floor(g.rng()*4)];
 const before={hand:p.hand.length,lowHp:p.hp<=p.maxHp/2,lowMp:p.mp<=p.maxMp/4,halfMp:p.mp<=p.maxMp/2,oldGuard:p.reasonGuard||0};
 const tree=Array.isArray(p.reasonNodes),nodes=normalizeReasonNodes(p.reason,p.reasonNodes);
 // Retain old games already in progress; new trees apply actual node effects, not a generic level multiplier.
 const boost=tree?0:Math.min(3,Math.max(0,p.reasonLevel||0));
 if(k==='rest')gainMp(p,40+8*boost);else if(k==='quiet'){p.reasonGuard=2+(boost>=2?1:0);p.reasonAttack+=3+boost;}else if(k==='warm'){draw(g,p,2+(boost>=2?1:0));gainMp(p,20+5*boost);}else if(k==='restart'){draw(g,p,3+(boost>=2?1:0));gainMp(p,5*boost);}else if(k==='release')p.reasonAttack+=8+2*boost;
 if(tree)applyReasonNodes(g,p,k,nodes,before);
 const msg='心契・'+REASONS[p.reason].skill+(p.reason==='free'?'（'+REASONS[k].skill+'）':'')+'：'+REASONS[k].desc+(nodes.length?' · '+nodes.map(id=>REASON_NODE_NAMES[id]).join('、'):boost?' · 心契強化 '+boost+'級':'');
 if(g.battle)combatText(g,msg);else outcome(g,msg,p.i===0);return true;
}
function canTrait(g,p,key,c){if(!ownAction(g,p))return false;
 if(key==='copy')return p.pet==='slime'&&!p.copyUsed&&p.hand.length<CAP&&p.hand.includes(c)&&c.kind!==7&&!c.copy;
 if(key==='discard')return p.pet==='cat'&&!p.manualUsed&&p.hand.includes(c)&&c.kind!==7&&!c.copy;
 if(key==='switch')return p.pet==='rabbit'&&p.switchUsed<(p.awake?2:1)&&(p.mode==='over'||p.energy>0);
 if(key==='form')return p.pet==='deer'&&p.switchUsed<1;
 if(key==='vow')return p.pet==='deer'&&!p.vowDone&&!p.vowLocked&&!!VOWS[c];
 return false;
}
function traitAction(g,p,key,c){if(!canTrait(g,p,key,c))return false;let msg='';
 if(key==='copy'){p.copyUsed=true;p.hand.push({kind:c.kind,lv:c.lv,ids:[],copy:true});p.copyCount++;msg='複製增幅：'+cardName(p,c)+'・'+(p.awake?'200%':'150%')+'效果';}
 else if(key==='discard'){p.manualUsed=true;discardCard(p,c);p.discarded++;draw(g,p,1);gainMp(p,p.awake?12:6);msg='捨牌連鎖：替換一張牌、回復'+(p.awake?12:6)+' MP';}
 else if(key==='switch'){p.switchUsed++;p.mode=p.mode==='eco'?'over':'eco';msg='電能切換・'+(p.mode==='eco'?'節能':'超頻');}
 else if(key==='form'){p.switchUsed++;p.deerForm=p.deerForm==='grove'?'crown':'grove';msg='森鹿形態・'+(p.deerForm==='grove'?'綠林':'聖冠');}
 else if(key==='vow'){p.vow=c;p.vowLocked=true;msg='森林誓約・'+VOWS[c];}
 if(g.battle)combatText(g,msg);else outcome(g,msg,p.i===0);return true;
}
function triggerVow(g,p,kind){if(p.pet!=='deer'||p.vow!==kind||p.vowDone)return 0;p.vowDone=true;let msg='森林誓約・'+VOWS[kind]+'完成';
 if(kind==='harvest'){const n=p.awake?30:15;p.coins+=n;msg+='：絨幣+'+n;}
 if(kind==='mercy'){gainHp(p,p.awake?12:8);draw(g,p,p.awake?2:1);msg+='：回復生命、抽牌';}
 if(g.battle)combatText(g,msg);else log(g,msg,p.i===0);
 return kind==='glory'?(p.awake?5:3):0;
}

function chooseLevel(g,p,index){const set=p.pendingLevels[0];if(!set||!set.includes(index))return false;const b=LEVEL_BOONS[index];b.apply(p);p.levelBuffs.push(b.name);p.pendingLevels.shift();log(g,p.name+' 獲得 '+b.name+'：'+b.desc,p.i===0);return true;}
function giveXP(g,p,n){p.xp+=n;while(p.level<10&&p.xp>=p.level*18){p.xp-=p.level*18;p.level++;p.maxHp+=4;p.maxMp+=5;p.atk++;if(p.level%2===0)p.def++;gainHp(p,8);gainMp(p,10);p.pendingLevels.push(shuffle(range(LEVEL_BOONS.length),g.rng).slice(0,3));grantAwake(g,p);log(g,p.name+' 升至 '+p.level+' 級！',p.i===0);if(p.i!==0&&!g.online)chooseLevel(g,p,p.pendingLevels[0][0]);}}
const RARE=['普通','高級','史詩','傳說'];
const RAR=[2,1,2,1,1,0,1,1,2,0,1,3,1,0,2,1,1,0,1,3,2,2,2,0,1,1,1,2,0,3];
const relicEffects=[['生命上限',4],['魔力上限',8],['基礎攻擊',1],['防禦',1],['回合魔力復原',2],['探索力加成',1]];
function relicInfo(i){const k=i%6,pow=RAR[i]+1,v=(k===5?1:relicEffects[k][1]*pow);return {name:ORIGINAL.treasures[i].name,rarity:RARE[RAR[i]],rar:RAR[i],k,v,desc:relicEffects[k][0]+' +'+v};}
function relicMod(p,k){return p.relics.reduce((s,i)=>s+(relicInfo(i).k===k?relicInfo(i).v:0),0);}
function gainRelic(g,p){p.loot=(p.loot||0)+1;log(g,p.name+' 取得1件怪物戰利品');return '怪物戰利品 ×1';}


function tileAt(g,k){return g.byKey.get(k);}
function near(g,k){const t=tileAt(g,k);return t?DIRS.map(([q,r])=>key(t.q+q,t.r+r)).filter(x=>g.byKey.has(x)):[];}
const radius=(g,k,r)=>{const t=tileAt(g,k);return g.tiles.filter(x=>dist(t,x)<=r);};
function visible(g,p,k){const a=tileAt(g,p.pos),b=tileAt(g,k);return !p.sleepUntil&&a&&b&&dist(a,b)<=(p.pet==='snow'?(p.awake?4:3):2);}
function reveal(g,p){for(const t of radius(g,p.pos,p.pet==='snow'?(p.awake?4:3):2))p.seen.add(t.id);recordHints(g,p);}
function alive(g,p){return !p.sleepUntil||g.round>=p.sleepUntil;}
function rollEvent(g){const v=g.rng();return v<.70?'plain':v<.81?'mob':v<.835?'elite':v<.85?'boss':v<.87?'relic':v<.90?'card':v<.935?'camp':v<.955?'shop':v<.99?'special':v<.997?'portal':'festival';}
const ROLES={fox:'戰鬥型',cat:'探索型',slime:'輔助型',rabbit:'探索型',deer:'輔助型',snow:'探索型'};
const ENTRY_ITEMS={"attack":{"name":"赤焰戰符","price":40,"desc":"開局攻擊力 +1","icon":0},"defense":{"name":"鐵壁護腕","price":40,"desc":"開局防禦力 +1","icon":1},"charm":{"name":"守護護符","price":40,"desc":"生命上限與生命 +5","icon":2},"moon":{"name":"月光墜飾","price":35,"desc":"魔力上限與魔力 +10","icon":3},"barrier":{"name":"聖盾寶珠","price":35,"desc":"首次受負面狀態時抵抗一次","icon":4},"spark":{"name":"雷光護符","price":35,"desc":"第1輪行動能量 +1","icon":5},"deckpack":{"name":"旅人卡袋","price":30,"desc":"開局額外抽1張卡","icon":6},"boots":{"name":"飛羽靴","price":40,"desc":"首次行動骰額外 +2 步","icon":7},"wreath":{"name":"森葉花環","price":30,"desc":"前2輪額外回復5 MP","icon":8},"luck":{"name":"幸運草吊墜","price":35,"desc":"開局額外獲得10局內絨幣","icon":9},"scroll":{"name":"旅人卷軸","price":30,"desc":"開局額外抽1張卡牌","icon":10},"compass":{"name":"暖雪指南針","price":35,"desc":"額外取得一條約略線索","icon":11},"potion":{"name":"暖心藥水","price":25,"desc":"額外攜帶一瓶暖心藥水","icon":0}};
const SUPPLIES={"health":{"name":"生命藥水","price":18,"desc":"回復20 HP","effect":"hp","value":20,"icon":0},"mana":{"name":"魔力藥水","price":18,"desc":"回復25 MP","effect":"mp","value":25,"icon":1},"medkit":{"name":"醫療包","price":30,"desc":"回復35 HP","effect":"hp","value":35,"icon":2},"bandage":{"name":"繃帶","price":12,"desc":"回復10 HP","effect":"hp","value":10,"icon":3},"antidote":{"name":"清淨藥水","price":20,"desc":"清除全部負面效果","effect":"clean","value":1,"icon":4},"energy":{"name":"活力藥水","price":22,"desc":"探索行動能量 +1","effect":"energy","value":1,"icon":5},"strength":{"name":"烈焰藥水","price":25,"desc":"下次攻擊骰上限 +3","effect":"atk","value":3,"icon":6},"guard":{"name":"護盾藥水","price":25,"desc":"下次防禦骰上限 +3","effect":"def","value":3,"icon":7},"food":{"name":"旅人乾糧","price":14,"desc":"回復10 HP、10 MP","effect":"food","value":10,"icon":8},"wind":{"name":"風行護符","price":22,"desc":"下次行動骰 +2 步","effect":"steps","value":2,"icon":9},"crystal":{"name":"魔力晶石","price":24,"desc":"回復35 MP","effect":"mp","value":35,"icon":10},"feather":{"name":"黎明羽毛","price":28,"desc":"清除負面效果並回復12 HP","effect":"feather","value":12,"icon":11},"potion":{"name":"暖心藥水","price":20,"desc":"回復30 HP、20 MP","effect":"potion","value":1,"icon":0}};
const AILMENTS={poison:"中毒",frost:"凍傷",curse:"詛咒",burn:"灼傷"};
const MAX_ROUNDS=45;
function createGame(n=3,pet='fox',rng=Math.random,reason='free',members=null){
 const g={online:!!members&&members.length===n&&members.every(m=>m.uid),n,radius:n===2?10:12,rng,tiles:[],byKey:new Map(),players:[],round:0,order:[],actor:0,turnIndex:0,phase:'roll',event:null,battle:null,logs:[],notice:'',noticeSeq:0,altar:null,gateReady:null,altarCleared:null,gateRound:0,gate:null,fragmentTotal:n===2?4:5,broadcasts:[],pubSeq:0,eventPool:shuffle(range(SPECIAL.length),rng),field:null,fieldDeck:shuffle(range(FIELDS.length),rng),winner:null,finished:false,turnSerial:0,lastBattle:null};
 for(let q=-g.radius;q<=g.radius;q++)for(let r=-g.radius;r<=g.radius;r++)if(Math.abs(q+r)<=g.radius){const v=rng(),terrain=v<.32?0:v<.68?1:v<.76?2:v<.81?3:v<.91?4:5,t={q,r,id:key(q,r),terrain,event:rollEvent(g),seed:rng()};g.tiles.push(t);g.byKey.set(t.id,t);}
 const candidates=shuffle(g.tiles.filter(t=>dist(t,{q:0,r:0})>=g.radius-3&&dist(t,{q:0,r:0})<=g.radius-2),rng);let starts=[];
 for(const t of candidates){if(starts.every(s=>dist(s,t)>=(n===2?10:9))){starts.push(t);if(starts.length===n)break;}}
 if(starts.length<n){const r=g.radius-2;starts=n===2?[tileAt(g,key(-r,0)),tileAt(g,key(r,0))]:[tileAt(g,key(-r,0)),tileAt(g,key(r,-r)),tileAt(g,key(0,r))];}
 const others=shuffle(Object.keys(PETS).filter(k=>k!==pet&&k!=='snow'),rng);
 // Each start has the same nearby minimum event supply; different locations remain random.
 starts.forEach((t,i)=>{t.event='plain';t.terrain=0;const ring=shuffle(near(g,t.id),rng);['mob','camp',rng()<.5?'card':'special','plain','plain','plain'].forEach((e,j)=>{if(ring[j]){const z=tileAt(g,ring[j]);z.event=e;z.terrain=j===1?5:j===2?4:j===5?1:0;}});g.players.push(createPlayer(g,i,members?.[i]?.pet||(i===0?pet:others[i-1]),t.id));});
 let f=0;const place=t=>{t.event='fragment';t.terrain=0;t.fragment='snow-'+(++f);t.claimed=false;};
 // No cache is visible at spawn. Each starting region gets 3 distant caches; others are global.
 for(const a of starts){const options=shuffle(g.tiles.filter(t=>dist(a,t)>=6&&dist(a,t)<=10&&t.event!=='fragment'&&t.event!=='altar'&&starts.every(b=>dist(b,t)>=5)),rng);for(const d of [7]){const t=options.find(t=>t.event!=='fragment'&&dist(a,t)===d&&g.tiles.filter(z=>z.event==='fragment').every(z=>dist(z,t)>=4))||options.find(t=>t.event!=='fragment'&&g.tiles.filter(z=>z.event==='fragment').every(z=>dist(z,t)>=3))||options.find(t=>t.event!=='fragment');if(t)place(t);}}
 const extras=shuffle(g.tiles.filter(t=>t.event!=='fragment'&&t.event!=='altar'&&starts.every(a=>dist(a,t)>=5)),rng);while(f<g.fragmentTotal)place(extras.pop());
 g.players.forEach(p=>{const m=members?.[p.i];p.reason=m?.reason&&REASONS[m.reason]?m.reason:p.i===0?(REASONS[reason]?reason:'free'):Object.keys(REASONS)[Math.floor(g.rng()*6)];p.name=m?.name||p.name;p.travelerId=m?.travelerId||null;p.avatar=typeof m?.avatar==="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(m.avatar)&&m.avatar.length<=50000?m.avatar:null;p.avatarPet=m?.avatarPet&&Object.hasOwn(PETS,m.avatarPet)?m.avatarPet:p.pet;p.adultForm=!!m?.adult;p.reasonNodes=Array.isArray(m?.reasonNodes)?normalizeReasonNodes(p.reason,m.reasonNodes):null;p.reasonLevel=p.reasonNodes?p.reasonNodes.length:Math.min(3,Math.max(0,Number(m?.reasonLevel)||0));p.loot=0;p.lootCoins=0;p.role=ROLES[p.pet];if(p.pet==='fox')p.atk+=1;if(p.pet==='cat')p.moveBonus+=1;if(p.pet==='rabbit')p.regenBonus+=2;if(p.pet==='slime')p.maxHp+=3;if(p.pet==='deer')p.def+=1;p.hp=p.maxHp;
 reveal(g,p);grantClue(g,p,2,'初始旅記・最近碎片');grantClue(g,p,1,'初始旅記・第二線索');for(const item of new Set(m?.items||[])){if(item==='compass')grantClue(g,p,1,'暖雪指南針');if(item==='potion')p.items.potion++;if(item==='scroll')draw(g,p,1);if(item==='charm'){p.maxHp+=5;gainHp(p,5);}if(item==='attack')p.atk++;if(item==='defense')p.def++;if(item==='moon'){p.maxMp+=10;gainMp(p,10);}if(item==='barrier')p.lifeGuard=1;if(item==='spark')p.startEnergy=1;if(item==='deckpack')draw(g,p,1);if(item==='boots')p.firstSteps=2;if(item==='wreath')p.wreath=2;if(item==='luck')p.coins+=10;}});startRound(g);return g;
}
const me=g=>g.players[0],actor=g=>g.players[g.actor],qualified=p=>p.fragments.length>=FRAGMENTS;
const carrying=p=>qualified(p)||!!p.seal;
const fragmentProgress=p=>Math.max(p.fragments.length,p.seal?FRAGMENTS:0);
function announce(g,text){g.broadcasts.unshift({text,r:g.round});if(g.broadcasts.length>50)g.broadcasts.pop();g.pubSeq++;log(g,'【全圖】'+text,true);}
// The altar does not exist until a traveler holds all three fragments.
function spawnAltar(g,p){if(g.gateRound||g.altar!==null||!qualified(p))return g.altar;const pos=tileAt(g,p.pos);
 const free=g.tiles.filter(t=>t.event==='plain'&&g.players.every(q=>q.pos!==t.id));
 const central=free.filter(t=>dist(t,{q:0,r:0})<=4&&dist(t,pos)>=5);
 const distant=free.filter(t=>dist(t,pos)>=5);
 const fallback=g.tiles.filter(t=>t.event!=='fragment'&&g.players.every(q=>q.pos!==t.id));
 const pool=central.length?central:distant.length?distant:free.length?free:fallback;
 const unseen=pool.filter(t=>!g.players.some(q=>q.visited.has(t.id)));
 const t=(unseen.length?unseen:pool)[Math.floor(g.rng()*(unseen.length||pool.length))];
 t.event='altar';g.altar=t.id;announce(g,p.name+' 集齊碎片，隱藏祭壇現世！');return t.id;
}
function claimFragment(g,p,t){if(!t||t.event!=='fragment'||t.claimed||qualified(p))return false;t.claimed=true;p.fragments.push(t.fragment);refreshClue(g,p);if(!qualified(p))grantClue(g,p,2,'碎片共鳴');announce(g,p.name+' 取得祭壇碎片！持有 '+p.fragments.length+'/'+FRAGMENTS);return true;}
function canUseItem(g,p,id){const x=SUPPLIES[id];return !!x&&Object.hasOwn(SUPPLIES,id)&&Number(p.items?.[id])>0&&!p.sleepUntil&&!g.finished&&p.itemRound!==g.round&&(g.battle?battleActor(g)===p:g.actor===p.i&&['roll','move'].includes(g.phase))&&!(x.effect==='energy'&&g.battle);}
function useItem(g,p,id){if(!canUseItem(g,p,id))return false;const x=SUPPLIES[id],v=x.value;p.items[id]--;p.itemRound=g.round;switch(x.effect){case 'hp':gainHp(p,v);break;case 'mp':gainMp(p,v);break;case 'potion':gainHp(p,30);gainMp(p,20);break;case 'food':gainHp(p,v);gainMp(p,v);break;case 'clean':p.ailments={};break;case 'feather':p.ailments={};gainHp(p,v);break;case 'energy':p.exploreEnergy=Math.min(4,p.exploreEnergy+1);break;case 'atk':p.itemAtk=3;break;case 'def':p.itemDef=3;break;case 'steps':p.extraSteps+=v;break;}outcome(g,p.name+' 使用'+x.name+'：'+x.desc);return true;}
// The altar creates a transferable seal, not an immediate victory. The gate manifests at dawn.
function spawnGate(g){
 if(!g.gateRound||g.round<g.gateRound||g.gate||g.finished)return false;
 const origin=tileAt(g,g.altar),holder=g.players.find(p=>p.seal),cur=holder&&tileAt(g,holder.pos);
 const free=g.tiles.filter(t=>t.event==='plain'&&g.players.every(p=>p.pos!==t.id));
 const distant=free.filter(t=>origin&&dist(origin,t)>=5&&dist(origin,t)<=8&&(!cur||dist(cur,t)>=4));
 const fallback=free.filter(t=>!cur||dist(cur,t)>=4);
 const pool=distant.length?distant:fallback.length?fallback:free;
 if(!pool.length)return false;
 const unseen=pool.filter(t=>!g.players.some(p=>p.visited.has(t.id))),choices=unseen.length?unseen:pool;
 const t=choices[Math.floor(g.rng()*choices.length)];t.event='gate';g.gate=t.id;
 if(holder)refreshClue(g,holder);
 announce(g,'終點大門現世！聖印持有者獲得距離線索，其他旅人可以攔截。');return true;
}
function offerFragments(g,p){
 if(g.phase!=='event'||g.event?.type!=='offering'||g.event.player!==p.i||g.actor!==p.i||g.altarCleared!==p.i||p.pos!==g.altar||!qualified(p)||g.gateRound||g.battle)return false;
 p.fragments.splice(0,FRAGMENTS);p.seal=true;g.gateRound=g.round+1;g.gateReady=null;
 g.event=null;g.phase='move';p.steps=0;
 announce(g,p.name+' 已供奉3枚碎片，取得聖印！下一大輪終點大門現世。');
 outcome(g,'聖印已收入背包；下一大輪尋找終點大門。',p.i===0);refreshClue(g,p);return true;
}
function openGate(g){
 const p=actor(g);
 if(g.finished||g.battle||g.phase!=='event'||g.event?.type!=='gate'||g.event.player!==p.i||!p.seal||!g.gate||p.pos!==g.gate||g.event.tile!==g.gate)return false;
 g.winner=p.i;g.event=null;g.finished=true;g.phase='finished';announce(g,p.name+' 持聖印抵達終點大門！');return true;
}
function initiative(g,ps){const groups=new Map();for(const p of ps){const v=roll(g);p.roll=v;if(!groups.has(v))groups.set(v,[]);groups.get(v).push(p);}const sort=(a,depth=0)=>{if(a.length<2||depth>20)return shuffle(a,g.rng);const m=new Map();for(const p of a){const v=roll(g);if(!m.has(v))m.set(v,[]);m.get(v).push(p);}return [...m.keys()].sort((a,b)=>b-a).flatMap(v=>sort(m.get(v),depth+1));};return [...groups.keys()].sort((a,b)=>b-a).flatMap(v=>sort(groups.get(v))).map(p=>p.i);}
function startRound(g){if(g.round>=MAX_ROUNDS){g.finished=true;g.phase='finished';g.timeout=true;g.winner=null;announce(g,'永夜封門：依碎片與等級結算');return;}g.round++;spawnGate(g);if(g.round>1&&(g.round-1)%5===0){if(!g.fieldDeck.length)g.fieldDeck=shuffle(range(FIELDS.length),g.rng);g.field=FIELDS[g.fieldDeck.pop()];announce(g,'場地事件・'+g.field.name+'：'+g.field.desc);}g.players.forEach(p=>{if(p.quitRank)return;if(p.sleepUntil&&g.round>=p.sleepUntil){p.sleepUntil=0;p.hp=p.maxHp;p.mp=p.maxMp;reveal(g,p);log(g,p.name+' 從沉睡中復甦！',p.i===0);}if(!p.sleepUntil&&g.round>1){p.hand=p.hand.filter(c=>!c.copy);gainMp(p,Math.ceil(p.maxMp*.1)+relicMod(p,4)+p.regenBonus+(g.field?.mp||0)+(p.wreath&&g.round<=2?5:0));p.ailments=p.ailments||{};for(const [k,until] of Object.entries(p.ailments)){if(until<g.round){delete p.ailments[k];continue;}if(k==='poison'||k==='burn')gainHp(p,-Math.min(Math.max(0,p.hp-1),k==='burn'?4:3));if(k==='curse')gainMp(p,-6);}gainHp(p,g.field?.hp||0);p.coins+=g.field?.coins||0;draw(g,p,1);}if(!p.sleepUntil&&!g.tutorial189&&g.round>1){refreshClue(g,p);if(!activeHints(g,p).length||g.round%3===0)grantClue(g,p,2,'森林探索指引');}p.steps=0;p.exploreEnergy=3+(g.round===1&&p.startEnergy?1:0);p.extraSteps=0;p.manualUsed=false;p.copyUsed=false;p.switchUsed=0;p.vowDone=false;p.vowLocked=false;});
 g.order=initiative(g,g.players.filter(p=>!p.quitRank&&!p.sleepUntil));g.turnIndex=0;g.turnSerial++;log(g,'第 '+g.round+' 大輪開始'+(me(g).sleepUntil?' · 沉睡中':' · 你的順序骰 '+me(g).roll),true);
 if(!g.order.length){startRound(g);return;}g.actor=g.order[0];g.phase='roll';}
function advance(g){if(g.finished||g.battle||g.event||g.phase==='gate')return false;const p=actor(g);p.steps=0;g.turnIndex++;while(g.turnIndex<g.order.length&&g.players[g.order[g.turnIndex]].sleepUntil)g.turnIndex++;if(g.turnIndex>=g.order.length)startRound(g);else{g.actor=g.order[g.turnIndex];g.phase='roll';g.turnSerial++;}return true;}
function rollMove(g){if(g.phase!=='roll'||g.finished)return 0;const p=actor(g),v=roll(g);p.lastRoll=v;p.steps=v+Math.min(2,relicMod(p,5))+p.moveBonus+p.extraSteps+(g.field?.steps||0)+(p.firstSteps||0)-(p.ailments?.frost>=g.round?1:0);p.steps=Math.max(1,p.steps);p.firstSteps=0;p.extraSteps=0;p.roam=0;g.phase='move';log(g,p.name+' 擲出 '+v+'，探索力 '+p.steps);return v;}
function canStep(g,k){if(g.phase!=='move')return false;const p=actor(g),t=tileAt(g,k);return !!t&&near(g,p.pos).includes(k)&&p.steps>=TERRAIN[t.terrain].cost;}
function occupied(g,p,k){return g.players.find(q=>q!==p&&!q.sleepUntil&&q.pos===k);}


// Site usage is private to each participant; repeatable service sites are once per big round.
function usableSite(g,p,t){if(t.event==='fragment')return p.visited.has(t.id)&&!t.claimed&&!qualified(p);if(t.event==='altar')return !g.gateRound&&qualified(p)&&(g.privateView||g.altar===t.id)&&p.visited.has(t.id);if(t.event==='gate')return p.visited.has(t.id)&&(!!p.seal||!p.sites.has(t.id));return t.event!=='plain'&&(t.event==='camp'||t.event==='shop'?!p.sites.has(t.id+'@'+g.round):!p.sites.has(t.id));}
function activeHints(g,p){if(g.privateView)return p.hints||[];return (p.hints||[]).filter(h=>{const t=tileAt(g,h.target);return t&&(h.kind==='gate'?!!p.seal&&g.gate===h.target:h.kind==='altar'?!g.gateRound&&qualified(p)&&g.altar===h.target:!p.seal&&!qualified(p)&&t.event==='fragment'&&!t.claimed);});}
function hintTargets(g,p){return p.seal?(g.gate?[tileAt(g,g.gate)]:[]):qualified(p)?(!g.gateRound&&g.altar!==null?[tileAt(g,g.altar)]:[]):g.tiles.filter(t=>t.event==='fragment'&&!t.claimed);}
function canGetClue(g,p,quality=2){const hs=activeHints(g,p);return hintTargets(g,p).some(t=>!hs.some(h=>h.target===t.id&&h.quality>=quality));}
function measurement(g,p,h){if(h.distance)return h.distance;const target=tileAt(g,h.target),cur=tileAt(g,p.pos);if(!target||!cur)return null;const d=dist(cur,target);return h.quality===2?{lo:d,hi:d}:{lo:Math.max(0,d-1),hi:d+1};}
function recordHints(g,p){for(const h of activeHints(g,p)){const m=measurement(g,p,h);if(!m)continue;h.obs=h.obs||[];if(!h.obs.some(o=>o.pos===p.pos))h.obs.push({pos:p.pos,...m});if(h.obs.length>16)h.obs.shift();}}
function hintCandidates(g,p,h){const obs=h.obs||[];return g.tiles.filter(t=>!p.visited.has(t.id)&&obs.every(o=>{const d=dist(tileAt(g,o.pos),t);return d>=o.lo&&d<=o.hi;}));}
function grantClue(g,p,quality=1,source='祕境事件'){const hs=activeHints(g,p),cur=tileAt(g,p.pos),targets=hintTargets(g,p);let options=targets.filter(t=>!hs.some(h=>h.target===t.id&&h.quality>=quality));if(!options.length)return null;
 options.sort((a,b)=>(quality===2?Number(hs.some(h=>h.target===b.id))-Number(hs.some(h=>h.target===a.id)):0)||dist(cur,a)-dist(cur,b));const t=options[0],kind=p.seal?'gate':qualified(p)?'altar':'fragment';
 const h={target:t.id,kind,quality,source,round:g.round,obs:[]};p.hints=p.hints.filter(o=>o.target!==t.id);p.hints.push(h);recordHints(g,p);return h;}
function refreshClue(g,p){if(p.seal){if(g.gate&&!activeHints(g,p).some(h=>h.kind==='gate'))grantClue(g,p,2,'聖印共鳴');}else if(qualified(p)&&!g.gateRound){spawnAltar(g,p);if(!activeHints(g,p).some(h=>h.kind==='altar'))grantClue(g,p,2,'祭壇共鳴');}p.signal=null;recordHints(g,p);return activeHints(g,p);}
function hintQuality(g,p,k){return activeHints(g,p).some(h=>h.quality===2&&h.target===k)?2:0;}
function clueText(g,p){const n=activeHints(g,p).length;return n?'線索簿：'+n+'條有效線索':'尚無有效線索，請探索事件或向商店購買。';}
function markSite(g,p,t){p.sites.add(t.event==='camp'||t.event==='shop'?t.id+'@'+g.round:t.id);}
const combatSites=new Set(['mob','elite','boss','fragment','altar']);
function triggerLanding(g,p,t){
 if(!t||p.sleepUntil||g.phase!=='move'||g.battle||g.event||g.finished||p.pos!==t.id)return false;
 const target=occupied(g,p,t.id);
 if(target){startBattle(g,p,target,'pvp',t);return true;}
 if(!usableSite(g,p,t))return false;
 if(combatSites.has(t.event)){startBattle(g,p,makeMonster(g,p,t.event,t),t.event,t);return true;}
 g.event=makeEvent(g,p,t);g.phase='event';return true;
}
function step(g,k){if(!canStep(g,k))return false;const p=actor(g),t=tileAt(g,k);p.last=p.pos;p.pos=k;p.steps-=TERRAIN[t.terrain].cost;p.roam++;const fresh=!p.visited.has(k);p.visited.add(k);reveal(g,p);if(p.pet==='snow'&&fresh){if(p.snowRound!==g.round){p.snowRound=g.round;p.snowTrail=0;}p.snowTrail=(p.snowTrail||0)+1;if(p.snowTrail>=(p.awake?2:3)&&p.snowClueRound!==g.round){const clue=grantClue(g,p,2,'雪徑尋蹤');if(clue){p.snowClueRound=g.round;outcome(g,'雪徑尋蹤・獲得精確線索',p.i===0);}}}triggerLanding(g,p,t);return true;}
function makeEvent(g,p,t){const e={tile:t.id,type:t.event,player:p.i};if(t.event==='special'){if(!g.eventPool.length)g.eventPool=shuffle(range(SPECIAL.length),g.rng);e.special=SPECIAL[g.eventPool.pop()];}return e;}
function effectAllowed(p,fx){return (fx.coins||0)+p.coins>=0&&(fx.mp||0)+p.mp>=0&&(fx.hp||0)+p.hp>0;}
function applySpecial(g,p,fx){if(fx.risk){const d=roll(g),branch=d>=fx.risk.min?fx.risk.yes:fx.risk.no;return '骰 '+d+' · '+applySpecial(g,p,branch);}const a=[];if(fx.hp){gainHp(p,fx.hp);a.push('HP '+(fx.hp>0?'+':'')+fx.hp)}if(fx.mp){gainMp(p,fx.mp);a.push('MP '+(fx.mp>0?'+':'')+fx.mp)}if(fx.coins){p.coins+=fx.coins;a.push('絨幣 '+(fx.coins>0?'+':'')+fx.coins)}if(fx.xp){giveXP(g,p,fx.xp);a.push('經驗 +'+fx.xp)}if(fx.draw){draw(g,p,fx.draw);a.push('抽 '+fx.draw+' 張牌')}if(fx.steps){p.steps+=fx.steps;a.push('步數 +'+fx.steps)}if(fx.potion){p.items.potion+=fx.potion;a.push('藥水 +'+fx.potion)}if(fx.loot||fx.relic)a.push(gainRelic(g,p));if(fx.clue){const paid=(fx.coins||0)<0,h=grantClue(g,p,2,paid?'付費占卜':'祕境事件');if(h)a.push('精確密報已收入線索簿');else{if(paid){p.coins-=fx.coins;a.push('線索已全部掌握，退還占卜費');}else{giveXP(g,p,6);a.push('無新線索，改獲6經驗');}}}return a.join('、');}
function encounterCurrent(g){if(g.phase!=='move')return false;const p=actor(g);return triggerLanding(g,p,tileAt(g,p.pos));}
function outcome(g,text,mine=g.actor===0){g.notices=g.notices||{};const ids=g.battle?g.battle.fighters.filter(p=>!p.npc).map(p=>p.i):[g.actor];for(const i of ids){const x=g.notices[i]||{seq:0};g.notices[i]={text,seq:x.seq+1};}if(mine){g.notice=text;g.noticeSeq++;}log(g,text,mine);}
function resolveEvent(g,choice){const ev=g.event;if(!ev||g.phase!=='event')return false;const p=g.players[ev.player],t=tileAt(g,ev.tile),e=ev.type;let msg='';if(choice==='leave')return false;
 if(e==='offering')return choice==='offer'&&offerFragments(g,p);
 if(e==='gate'){if(choice==='enter')return openGate(g);if(choice!=='inspect'||p.seal||p.pos!==t.id)return false;markSite(g,p,t);g.event=null;g.phase='move';outcome(g,'終點大門需要聖印才能通過。');return true;}
 if(e==='special'&&choice==='blocked'){if(ev.special.options.some(o=>effectAllowed(p,o.fx)))return false;markSite(g,p,t);g.event=null;g.phase='move';outcome(g,'事件結束：目前資源不足，無法完成任何選項。',p.i===0);return true;}
 if(e==='special'){const o=ev.special.options[+choice];if(!o||!effectAllowed(p,o.fx))return false;msg=ev.special.name+' · '+applySpecial(g,p,o.fx);markSite(g,p,t);triggerVow(g,p,'harvest');g.event=null;g.phase='move';outcome(g,p.name+' · '+msg);return true;}
 if(['mob','elite','boss','fragment','altar'].includes(e)){if(e==='fragment'&&(t.claimed||qualified(p)))return false;if(e==='altar'&&(g.gateRound||!qualified(p)||g.altar!==t.id||p.pos!==t.id))return false;if(choice!=='fight')return false;g.event=null;startBattle(g,p,makeMonster(g,p,e,t),e,t);return true;}
 if(e==='camp'){if(choice==='heal'){gainHp(p,Math.ceil(p.maxHp*.45));gainMp(p,Math.ceil(p.maxMp*.35));msg='營地休憩：回復生命與魔力';}else if(choice==='train'){giveXP(g,p,6);draw(g,p,2);msg='營地修習：6經驗、補2張手牌';}else return false;}
 else if(e==='card'){if(choice==='draw'){draw(g,p,3);msg='魔法之樹贈送3張卡牌';}else if(choice==='focus'){gainMp(p,25);draw(g,p,1);msg='恢復25魔力、抽1張牌';}else return false;}
 else if(e==='relic'){if(choice==='inspect'&&p.mp<12)return false;if(choice==='inspect'){gainMp(p,-12);msg='鑑定成功：'+gainRelic(g,p);}else if(choice==='open'){if(g.rng()<.27){gainHp(p,-12);msg='陷阱！失去12生命，仍獲得 '+gainRelic(g,p);}else msg='發現 '+gainRelic(g,p);}else return false;}
 else if(e==='shop'){if(choice.startsWith('supply:')){const id=choice.slice(7),x=SUPPLIES[id];if(!Object.hasOwn(SUPPLIES,id)||!x||p.coins<x.price)return false;p.coins-=x.price;p.items[id]=(p.items[id]||0)+1;msg=x.name+'已收入背包';}else if(choice==='clue'&&p.coins>=25&&canGetClue(g,p,2)){p.coins-=25;grantClue(g,p,2,'商店密報');msg='精確距離密報已收入線索簿';}else if(choice==='potion'&&p.coins>=20){p.coins-=20;p.items.potion++;msg='暖心藥水已收入背包';}else if(choice==='cards'&&p.coins>=25){p.coins-=25;draw(g,p,3);msg='花25絨幣，補3張手牌';}else if(choice==='greet'){gainMp(p,3);msg='店主贈送一杯暖茶：魔力+3';}else return false;}
 else if(e==='trial'){if(choice==='focus'&&p.mp>=15){gainMp(p,-15);giveXP(g,p,4);msg='魔法試煉成功！補2張卡牌';draw(g,p,2);}else if(choice==='risk'){const v=roll(g);if(v<=2)gainHp(p,-10);else p.coins+=15;draw(g,p,1);msg='試煉骰 '+v+'，抽1張牌'+(v<=2?'，生命−10':'，絨幣+15');}else return false;}
 else if(e==='portal'){if(choice!=='warp')return false;const options=g.tiles.filter(x=>dist(t,x)>=3&&dist(t,x)<=6&&!occupied(g,p,x.id));const dest=options[Math.floor(g.rng()*options.length)];if(dest){p.last=p.pos;p.pos=dest.id;p.visited.add(dest.id);reveal(g,p);}msg='星門傳送！';}
 else if(e==='festival'){if(choice==='gift'){p.coins+=25;gainMp(p,15);msg='暖雪禮物：25絨幣、15魔力';}else if(choice==='bless'){gainHp(p,20);draw(g,p,2);msg='暖雪祝願：20生命、2張卡牌';}else return false;}else return false;
 markSite(g,p,t);triggerVow(g,p,'harvest');g.event=null;g.phase='move';outcome(g,p.name+' · '+msg);if(p.hp<=0){knockout(g,p);advance(g);}else if(e==='portal'&&p.pos!==t.id){triggerLanding(g,p,tileAt(g,p.pos));}return true;}


const MONSTER_ROSTER={
 mob:[['水晶史萊姆','monster-0'],['暮影蝙蝠','monster-1'],['萌芽樹精','monster-2'],['山林獠豬','monster-3']],
 elite:[['紫焰影狼','monster-4'],['翡翠石像','monster-5'],['赤晶巨蠍','monster-6'],['寒霜幼龍','monster-7']],
 boss:[['赤焰巨龍','boss-0'],['幽林蛛后','boss-1'],['月翼梟王','boss-2'],['霜晶古樹','boss-3'],['聖焰獅鷲','boss-4'],['銀月幻狐','boss-5'],['冰晶巨龜','boss-6'],['雷霆夢魘','boss-7']],
 fragment:[['碎片守衛・翡翠石像','monster-5'],['碎片守衛・赤晶巨蠍','monster-6'],['碎片守衛・寒霜幼龍','monster-7'],['碎片守衛・紫焰影狼','monster-4']],
 altar:[['祭壇守護獸・聖焰獅鷲','boss-4']]
};
function monsterEntry(type,t){const roster=MONSTER_ROSTER[type]||MONSTER_ROSTER.mob,seed=Number.isFinite(t?.seed)?t.seed:0;return roster[Math.min(roster.length-1,Math.max(0,Math.floor(seed*roster.length)))];}
function makeMonster(g,p,type,t){const level=type==='boss'?Math.max(2,p.level):Math.max(1,p.level-1),stats={mob:[17,6,3],elite:[28,9,4],fragment:[30,10,4],altar:[65,16,7],boss:[45,12,5]}[type]||[17,6,3],entry=monsterEntry(type,t),hp=stats[0]+(type==='altar'?0:level*2);return {name:entry[0],art:entry[1],atk:stats[1],def:stats[2],npc:true,type,hp,maxHp:hp,mp:0,maxMp:0,shield:0,weak:0,turns:0,level};}
const die=(g,n)=>g.tutorial189?(g.tutorial189.step==='finalAtk'?Math.max(1,Math.round(n)):g.tutorial189.step==='enemyAtk'?Math.min(6,Math.max(1,Math.round(n))):1):g.training187?Math.min(4,Math.max(1,Math.round(n))):1+Math.floor(g.rng()*Math.max(1,Math.round(n)));
const budget=()=>({atk:3,def:3,act:3});
function startBattle(g,a,b,type,t=null){g.event=null;const x=roll(g),y=roll(g),boost=type==='pvp'?1:0;let first=g.tutorial189?0:x+boost>y?0:x+boost<y?1:g.rng()<.5?0:1;
 for(const p of [a,b]){p.shield=0;p.weak=0;}
 g.battle={fighters:[a,b],type,tile:t?.id??null,turn:first,first,initiative:[x+boost,y],round:1,strikes:0,stage:'attack',attacker:first,energy:[budget(),budget()],buff:[0,0],attackRoll:0,attackMax:0,defenseRoll:0,actions:0,history:[],resumeActor:g.actor,last:'',effectId:0};g.phase='battle';log(g,a.name+' 遭遇 '+b.name+'｜先攻 '+(first===0?a.name:b.name));return g.battle;}
const battleActor=g=>g.battle?.fighters[g.battle.turn];
const enemyOf=(g,p)=>g.battle.fighters.find(x=>x!==p);
function postRollBonus(g,p,type){return (g.battle.buff[g.battle.fighters.indexOf(p)]||0)+(type==='atk'?(p.reasonAttack||0)+(p.itemAtk||0):(p.itemDef||0));}
function rollMax(g,p,type){const b=g.battle,bonus=b.buff[b.fighters.indexOf(p)]||0,form=p.pet==='deer'&&((type==='atk'&&p.deerForm==='crown')||(type==='def'&&p.deerForm==='grove'))?1:0;return Math.max(1,(type==='atk'?p.atk-(p.weak?3:0):p.def)+(g.field?.[type]||0)+form+(type==='atk'?-(p.ailments?.burn>=g.round?1:0):0));}
function validCard(p,c){return !!c&&p.hand.includes(c)&&p.mp>=cardCost(p,c);}
function canPlay(g,p,c){if(!validCard(p,c)||p.sleepUntil||g.finished)return false;const k=cardType(p,c);if(k==='awake')return !p.awake&&p.level>=5&&ownAction(g,p);if(g.battle){const b=g.battle;return battleActor(g)===p&&b.energy[b.turn][k]>=c.lv&&(k==='act'||k===(b.stage==='attack'?'atk':'def'));}return g.actor===p.i&&['roll','move'].includes(g.phase)&&k==='act'&&p.exploreEnergy>=c.lv;}
function combatText(g,t){const b=g.battle;b.last=t;b.effectId++;b.history.unshift(t);if(b.history.length>30)b.history.pop();log(g,t);}
function cardPlay(g,p,c){if(!canPlay(g,p,c))return false;if(c.kind===7){discardCard(p,c);return awaken(g,p);}
 const s=stats(p,c),b=g.battle,k=s.type,name=cardName(p,c),raw=SKILLS[p.pet][c.kind];p.mp-=cardCost(p,c);discardCard(p,c);let text=[],modeBonus=0;
 if(p.pet==='fox'){p.stack=Math.min(p.awake?12:8,p.stack+(raw.stack||1));}
 if(p.pet==='rabbit'){if(p.mode==='over'&&p.energy>0){modeBonus=2;p.energy--;if(raw.over&&p.energy>0){const n=Math.min(2,p.energy);p.energy-=n;modeBonus+=n*2;}if(!p.energy)p.mode='eco';}else{p.energy=Math.min(p.awake?10:6,p.energy+(raw.charge||1));}}
 if(p.pet==='cat'){p.catPlays++;if(p.catPlays%2===0){draw(g,p,1);text.push('捨牌連鎖・抽1');}}
 if(b){b.energy[b.turn][k]-=c.lv;if(k!=='act'){let bonus=s.bonus+modeBonus;
 if(p.pet==='fox'&&k==='atk'){if(s.trait==='burst'){bonus+=p.stack+(p.awake?2:0);p.stack=0;}else bonus+=Math.floor(p.stack/3);}
 if(p.pet==='cat'&&p.awake)bonus+=2;if(p.pet==='slime'&&p.awake&&k==='def')bonus+=2;
 if(k==='atk')bonus+=triggerVow(g,p,'glory');else triggerVow(g,p,'mercy');b.buff[b.turn]+=bonus;text.push(DICE_NAMES[k]+'骰後固定 +'+bonus);
 if(s.trait==='weak'){const target=enemyOf(g,p);if(target.reasonGuard>0){target.reasonGuard--;text.push('心契抵銷虛弱');}else target.weak=1;}
 if(s.heal){gainHp(p,s.heal);text.push('HP +'+s.heal);}}
 else{if(s.hp){gainHp(p,s.hp);triggerVow(g,p,'mercy');text.push('HP +'+s.hp)}if(s.mp){gainMp(p,s.mp);text.push('MP +'+s.mp)}const add=(s.bonus||(!s.hp&&!s.mp?3*c.lv:0))+modeBonus;if(add){b.buff[b.turn]+=add;text.push('本次骰後固定 +'+add);}}
 combatText(g,p.name+'・'+name+'：'+text.join('、'));}
 else{p.exploreEnergy-=c.lv;if(g.phase==='roll')p.extraSteps+=s.steps;else p.steps+=s.steps;gainHp(p,s.hp||0);gainMp(p,s.mp||0);if(s.hp)triggerVow(g,p,'mercy');outcome(g,p.name+'・'+name+'：探索 +'+s.steps+'步'+(s.hp?'、HP +'+s.hp:'')+(s.mp?'、MP +'+s.mp:''));}return true;}

function npcIntent(p){return {name:p.type==='altar'?'霜光審判':'寒霜之擊'};}
function battleAction(g,action,c=null){const b=g.battle,p=battleActor(g);if(!b||!p||p.hp<=0)return false;
 if(action==='card')return cardPlay(g,p,c);
 if(action==='flee'){if(p.npc||b.stage!=='attack'||b.type!=='pvp')return false;if(roll(g)>=4){finishBattle(g,null,p,'flee');return true;}combatText(g,p.name+' 撤退失敗，必須擲攻擊骰');}
 else if(action!=='roll'&&action!=='npc'&&action!=='attack'&&action!=='defend')return false;
 if(b.stage==='attack'){const max=rollMax(g,p,'atk');b.attackMax=max;const raw=die(g,max),bonus=postRollBonus(g,p,'atk');b.attackRoll=raw+bonus;if(g.tutorial189){b.rawAttack=raw;b.attackBonus=bonus;}p.itemAtk=0;p.weak=0;p.reasonAttack=0;b.buff[b.turn]=0;b.stage='defense';b.turn=1-b.attacker;combatText(g,p.name+' 攻擊力 '+max+'，'+(g.tutorial189?'骰面 '+raw+' + 固定 '+bonus+' = '+b.attackRoll:'擲出 '+b.attackRoll)+'，等待防禦');return true;}
 const a=b.fighters[b.attacker],max=rollMax(g,p,'def'),raw=die(g,max),bonus=postRollBonus(g,p,'def'),d=raw+bonus;b.defenseRoll=d;if(g.tutorial189){b.rawDefense=raw;b.defenseBonus=bonus;}p.itemDef=0;const damage=Math.max(1,b.attackRoll-d);b.lastDamage=damage;p.hp=Math.max(0,p.hp-damage);if(a.npc&&!p.npc)b.npcHit=true;b.buff[b.turn]=0;b.actions++;b.strikes++;combatText(g,a.name+' 攻擊 '+b.attackRoll+' − '+p.name+' 防禦 '+(g.tutorial189?'（骰面 '+raw+' + 固定 '+bonus+'） '+d:d)+' → '+damage+' 傷害'+(b.attackRoll-d<1?'（最低1）':''));
 if(p.hp<=0){finishBattle(g,a,p,'defeat');return true;}
 if(b.strikes>=44){finishBattle(g,null,null,'timeout');return true;}
 b.attacker=1-b.attacker;b.turn=b.attacker;b.stage='attack';if(b.strikes%2===0){b.round++;b.energy=[budget(),budget()];}return true;
}
function knockout(g,p){p.hp=0;p.sleepUntil=g.round+4;p.steps=0;const targets=g.tiles.filter(t=>g.players.filter(q=>q!==p&&!q.sleepUntil).every(q=>dist(tileAt(g,q.pos),t)>=6&&!visible(g,q,t.id)));let pool=targets.length?targets:g.tiles.filter(t=>g.players.filter(q=>q!==p&&!q.sleepUntil).every(q=>!visible(g,q,t.id)));if(!pool.length)pool=g.tiles;const t=pool[Math.floor(g.rng()*pool.length)];p.pos=t.id;p.last=null;log(g,p.name+' 沉睡3大輪，已傳送至安全地塊。',p.i===0);}
function separate(g,p){if(!p||p.npc)return;const options=near(g,p.pos).filter(k=>!occupied(g,p,k));if(options.length){p.pos=options.includes(p.last)?p.last:options[0];reveal(g,p);}}
function finishBattle(g,winner,loser,why){const b=g.battle;if(!b)return;const human=b.fighters.find(p=>!p.npc&&p.i===0);for(const p of b.fighters){p.shield=0;p.weak=0;if(!p.npc){p.hand=p.hand.filter(x=>!x.copy);}}
 let ailmentText='';const enemy=b.fighters.find(p=>p.npc),traveler=b.fighters.find(p=>!p.npc),ailment=({ 'monster-1':'curse','monster-6':'poison','monster-7':'frost','boss-0':'burn','boss-1':'poison','boss-3':'frost','boss-7':'curse'})[enemy?.art];if(b.npcHit&&traveler?.hp>0&&ailment){if(traveler.lifeGuard){traveler.lifeGuard=0;ailmentText=' · 聖盾抵抗負面效果';}else{traveler.ailments=traveler.ailments||{};traveler.ailments[ailment]=g.round+2;ailmentText=' · '+AILMENTS[ailment]+'（接下來2大輪）';}}
 let msg=why==='flee'?loser.name+' 成功撤退':why==='timeout'?'戰鬥達到回合上限，雙方脫離':winner.name+' 獲勝！';msg+=ailmentText;
 if(winner&&!winner.npc){
 if(b.type==='altar'){
  g.altarCleared=winner.i;g.actor=winner.i;winner.mobs++;winner.bosses++;giveXP(g,winner,36);winner.coins+=65;winner.loot=(winner.loot||0)+4;winner.lootCoins=(winner.lootCoins||0)+8;
  g.lastBattle={title:'祭壇守護獸已擊敗',detail:'請供奉3枚祭壇碎片',human:!!human};g.battle=null;g.phase='event';g.event={tile:g.altar,type:'offering',player:winner.i};outcome(g,'守護獸已擊敗！現在可以供奉碎片。',!!human);return;
 }
 if(b.type==='pvp'){winner.pvp++;giveXP(g,winner,25);winner.coins+=35;msg+=' · 25經驗、35絨幣';if(loser.seal){loser.seal=false;winner.seal=true;refreshClue(g,winner);refreshClue(g,loser);announce(g,winner.name+' 從 '+loser.name+' 奪得聖印！');msg+=' · 奪得聖印';}if(loser.fragments?.length&&!qualified(winner)){winner.fragments.push(loser.fragments.pop());refreshClue(g,winner);refreshClue(g,loser);msg+=' · 奪得1枚祭壇碎片';announce(g,winner.name+' 從 '+loser.name+' 奪得1枚碎片！'+winner.name+' '+winner.fragments.length+'/'+FRAGMENTS+' · '+loser.name+' '+loser.fragments.length+'/'+FRAGMENTS);}}
 else{const t=tileAt(g,b.tile);markSite(g,winner,t);triggerVow(g,winner,'harvest');winner.mobs++;if(b.type==='fragment'&&claimFragment(g,winner,t))msg+=' · 取得1枚祭壇碎片';if(b.type==='boss'){winner.bosses++;}const xp=b.type==='boss'?36:b.type==='fragment'?24:b.type==='elite'?20:12,coins=b.type==='boss'?65:b.type==='fragment'?38:b.type==='elite'?32:18;giveXP(g,winner,xp);winner.coins+=coins;winner.loot=(winner.loot||0)+(b.type==='boss'?4:b.type==='elite'||b.type==='fragment'?2:1);winner.lootCoins=(winner.lootCoins||0)+(b.type==='boss'?8:b.type==='fragment'||b.type==='elite'?4:2);msg+=' · '+xp+'經驗、'+coins+'局內絨幣、怪物戰利品';if(b.type==='elite'||b.type==='boss'||b.type==='fragment'||g.rng()<.35){const keys=Object.keys(SUPPLIES).filter(k=>k!=='potion');const id=keys[Math.floor(g.rng()*keys.length)];winner.items[id]=(winner.items[id]||0)+1;msg+='、'+SUPPLIES[id].name+'×1';}}}
 if(loser&&!loser.npc&&why==='defeat')knockout(g,loser);
 if(why==='flee'||why==='timeout'){const p=loser&&!loser.npc?loser:b.fighters[0];separate(g,p);}
 g.lastBattle={title:msg,detail:loser&&!loser.npc&&why==='defeat'?'沉睡3大輪，安全傳送':'戰鬥結束，回到探索世界',human:!!human};g.battle=null;g.phase='move';outcome(g,msg,!!human);
 if(actor(g).sleepUntil)advance(g);else if(b.type==='pvp'&&why==='defeat'){const p=actor(g);triggerLanding(g,p,tileAt(g,p.pos));}
}
function ranking(g){
 const cmp=(a,b)=>Number(b.i===g.winner)-Number(a.i===g.winner)||fragmentProgress(b)-fragmentProgress(a)||b.level-a.level;
 const active=g.players.filter(p=>!p.quitRank).sort(cmp);
 return [...active.map(p=>({p,rank:active.findIndex(q=>cmp(p,q)===0)+1})),...g.players.filter(p=>p.quitRank).sort((a,b)=>a.quitRank-b.quitRank).map(p=>({p,rank:p.quitRank}))];
}


function aiBattle(g){const b=g.battle,p=battleActor(g);if(p.npc)return battleAction(g,'npc');const aw=p.hand.find(c=>c.kind===7&&canPlay(g,p,c));if(aw)return cardPlay(g,p,aw);if(!p.reasonUsed&&p.level>=2&&p.hp<p.maxHp*.75&&(p.mp<p.maxMp*.7||g.battle.stage==='attack')){useReason(g,p);return true;}if(p.pet==='rabbit'&&p.mode==='eco'&&p.energy>=3&&canTrait(g,p,'switch'))traitAction(g,p,'switch');if(p.pet==='slime'&&!p.copyUsed&&p.hand.length<CAP){const c=p.hand.find(c=>canTrait(g,p,'copy',c)&&cardType(p,c)===(g.battle.stage==='attack'?'atk':'def'));if(c)traitAction(g,p,'copy',c);}const q=enemyOf(g,p),phase=b.stage==='attack'?'atk':'def';const cards=p.hand.filter(c=>canPlay(g,p,c)).map(c=>{const s=stats(p,c);return {c,v:s.type===phase?(s.bonus||0)*(phase==='def'&&b.attackRoll<=p.def*.6?.15:.8):(s.hp||0)*(p.hp<p.maxHp*.65?.85:0)+(s.mp||0)*(p.mp<p.maxMp*.3?.65:0)+(s.bonus||0)*.45};}).sort((a,b)=>b.v-a.v);if(cards.length&&cards[0].v>3.5&&b.buff[b.turn]<8&&p.mp>=cardCost(p,cards[0].c))return battleAction(g,'card',cards[0].c);return battleAction(g,'roll');}
function aiEvent(g){const e=g.event,p=actor(g);if(e.type==='special'){const ops=e.special.options.map((o,i)=>({i,v:effectAllowed(p,o.fx)?(o.fx.hp||0)*(p.hp<p.maxHp*.75?1:.1)+(o.fx.mp||0)*(p.mp<p.maxMp*.5?.7:.1)+(o.fx.draw||0)*(p.hand.length<6?8:1)+(o.fx.xp||0)*1.3+(o.fx.coins||0)*.15+(o.fx.steps||0)*4+(o.fx.loot||o.fx.relic||0)*18+((o.fx.clue&&canGetClue(g,p,2))?(activeHints(g,p).length?9:27):0)+g.rng()*3:-999})).sort((a,b)=>b.v-a.v);return resolveEvent(g,ops[0].v>-900?String(ops[0].i):'blocked');}const c={offering:'offer',gate:p.seal?'enter':'inspect',mob:'fight',elite:'fight',boss:'fight',fragment:'fight',altar:'fight',camp:p.hp<p.maxHp*.85||p.mp<p.maxMp*.6?'heal':'train',card:p.mp<30?'focus':'draw',relic:p.mp>=12?'inspect':'open',shop:p.coins>=25&&canGetClue(g,p,2)&&(!activeHints(g,p).length||activeHints(g,p).every(h=>h.quality===1))?'clue':p.coins>=25&&p.hand.length<=4?'cards':p.coins>=20&&p.items.potion<2?'potion':'greet',trial:p.mp>=15?'focus':'risk',portal:'warp',festival:p.hp<p.maxHp*.7?'bless':'gift'}[e.type];return resolveEvent(g,c);}
function aiStep(g){const p=actor(g);const aw=p.hand.find(c=>c.kind===7&&canPlay(g,p,c));if(aw)return cardPlay(g,p,aw);if(!p.reasonUsed&&p.level>=2&&p.mp<p.maxMp*.5&&ownAction(g,p))useReason(g,p);if(p.pendingLevels.length)chooseLevel(g,p,p.pendingLevels[0][0]);if(g.phase==='gate')return openGate(g);if(g.phase==='roll'){if(p.items.potion&&(p.hp<p.maxHp*.7||p.mp<p.maxMp*.6))useItem(g,p,'potion');rollMove(g);return true;}if(g.phase==='event')return aiEvent(g);if(g.phase!=='move')return false;
 if(p.items.potion&&(p.hp<p.maxHp*.65||p.mp<p.maxMp*.35))useItem(g,p,'potion');
 const action=p.hand.find(c=>cardType(p,c)==='act'&&canPlay(g,p,c)&&((stats(p,c).hp&&p.hp<p.maxHp*.65)||(p.steps<2&&p.mp>35)));if(action)cardPlay(g,p,action);
 const current=tileAt(g,p.pos),ready=qualified(p)||!!p.seal;
 if(p.steps<=0||p.roam>=8){advance(g);return true;}
 const low=p.hp<p.maxHp*.65||p.mp<p.maxMp*.25;
 const value=t=>t.event==='gate'?(p.seal?220:-30):t.event==='camp'?(low?45:1):t.event==='fragment'?(ready?-30:80):t.event==='altar'?(ready&&!low?120:-30):t.event==='relic'?9:t.event==='mob'?(low?-15:p.level<3?25:6):t.event==='elite'?(p.level>=2&&!low?12:-10):t.event==='boss'?-35:t.event==='portal'?-15:t.event==='shop'?(p.coins>=25&&canGetClue(g,p,2)&&!activeHints(g,p).some(h=>h.quality===2)?42:p.coins>=25&&p.hand.length<4?20:p.items.potion<2&&p.coins>=20?12:0):t.event==='special'?(!activeHints(g,p).length?19:10):t.event==='card'&&p.hand.length<5?16:0;
 const targets=g.tiles.filter(t=>p.seen.has(t.id)&&usableSite(g,p,t)&&t.id!==p.pos&&value(t)>4);
 const best=targets.sort((a,b)=>value(b)-dist(current,b)*3-(value(a)-dist(current,a)*3))[0];
 const frontier=g.tiles.filter(t=>!p.visited.has(t.id));const explore=frontier.sort((a,b)=>dist(current,a)-dist(current,b)||a.seed-b.seed)[0];
 const leads=activeHints(g,p).flatMap(h=>hintCandidates(g,p,h).map(t=>({t,q:h.quality}))).sort((a,b)=>dist(current,a.t)-dist(current,b.t)-(a.q-b.q)*4);
 const clue=leads[0]?.t;const hunt=g.players.filter(q=>q!==p&&!q.sleepUntil&&(q.seal||q.fragments.length&&(carrying(q)||visible(g,p,q.pos)&&!g.tiles.some(t=>t.event==='fragment'&&!t.claimed)))).sort((a,b)=>dist(current,tileAt(g,a.pos))-dist(current,tileAt(g,b.pos)))[0];
 const target=hunt&&(hunt.seal&&!p.seal||!ready&&!low)?tileAt(g,hunt.pos):best&&(value(best)>32||(!clue&&!explore))?best:clue||best||explore;
 const options=near(g,p.pos).filter(k=>canStep(g,k)).map(k=>{const t=tileAt(g,k);return {k,v:(!p.visited.has(k)?5:0)+(k===p.last?-8:0)+(target?(dist(current,target)-dist(t,target))*12:explore?(dist(current,explore)-dist(t,explore))*7:0)+(usableSite(g,p,t)?value(t)*.12:0)-TERRAIN[t.terrain].cost+g.rng()*1.5};}).sort((a,b)=>b.v-a.v);
 if(!options.length){advance(g);return true;}step(g,options[0].k);return true;}

// Authoritative shared actions and private per-player projections.
const rngSecure=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
function snapshotGame(g){
 const clean={...g,byKey:undefined,rng:undefined,battle:g.battle?{...g.battle,fighters:g.battle.fighters.map(p=>p.npc?p:{player:p.i})}:null};
 return JSON.parse(JSON.stringify(clean,(_,v)=>v instanceof Set?{$set:[...v]}:v));
}
function restoreGame(data,rng=Math.random){
 const g=JSON.parse(JSON.stringify(data),(_,v)=>v&&typeof v==='object'&&Array.isArray(v.$set)?new Set(v.$set):v);
 g.rng=rng;g.byKey=new Map(g.tiles.map(t=>[t.id,t]));
 // A game saved before this update may be waiting at the old immediate-win phase.
 if(!g.privateView&&g.phase==='gate'&&g.gateReady!=null&&!g.finished){const p=g.players[g.gateReady];g.altarCleared=p.i;g.actor=p.i;g.phase='event';g.event={tile:g.altar,type:'offering',player:p.i};g.gateReady=null;}
 if(g.battle)g.battle.fighters=g.battle.fighters.map(p=>p.npc?p:g.players[p.player]);return g;
}
function publicView(g,seat){
 const own=g.players[seat],order=[seat,...g.players.map(p=>p.i).filter(i=>i!==seat)],map=i=>i==null?i:order.indexOf(i),inBattle=g.battle?.fighters.some(p=>!p.npc&&p.i===seat);
 const hints=activeHints(g,own).map(h=>({kind:h.kind,quality:h.quality,source:h.source,distance:measurement(g,own,h),...(h.quality===2?{target:h.target}:{})})),exact=new Set(hints.filter(h=>h.target).map(h=>h.target));
 const pList=order.map((i,j)=>{const p=g.players[i];if(!j)return {...p,i:j,hints,deck:Array(p.deck.length).fill(null)};
 const show=!p.quitRank&&!p.sleepUntil&&(carrying(p)||visible(g,own,p.pos)||(inBattle&&g.battle.fighters.includes(p)));
 return {i:j,pet:p.pet,avatarPet:p.avatarPet||p.pet,avatar:p.avatar||null,travelerId:g.finished?p.travelerId:null,name:p.name,role:p.role,quitRank:p.quitRank||null,adultForm:p.adultForm,hp:show?p.hp:0,maxHp:show?p.maxHp:1,mp:show?p.mp:0,maxMp:show?p.maxMp:1,atk:show?p.atk:0,def:show?p.def:0,level:show||g.finished?p.level:0,awake:show&&p.awake,seal:!!p.seal,fragments:Array(p.fragments.length).fill('hidden'),pos:show?p.pos:null,sleepUntil:p.sleepUntil,hand:[],deck:[],discard:[],seen:new Set(),visited:new Set(),sites:new Set(),vows:new Set(),hints:[],pendingLevels:[],reasonAttack:show?p.reasonAttack:0,weak:show?p.weak:0,deerForm:show?p.deerForm:null};
 });
 const tiles=g.tiles.map(t=>{const seen=own.seen.has(t.id),live=visible(g,own,t.id),reveal=exact.has(t.id)||(t.event==='fragment'?own.visited.has(t.id)&&!t.claimed:t.event==='altar'?!g.gateRound&&qualified(own)&&own.visited.has(t.id):t.event==='gate'?own.visited.has(t.id):seen&&live);return {id:t.id,q:t.q,r:t.r,terrain:seen?t.terrain:0,seed:reveal?t.seed:0,event:reveal?t.event:'plain',claimed:reveal?!!t.claimed:false,fragment:reveal&&t.event==='fragment'?'found':undefined}});
 let battle=null;
 if(inBattle){battle={...g.battle,fighters:g.battle.fighters.map(p=>p.npc?{...p}:{player:map(p.i)}),resumeActor:map(g.battle.resumeActor),history:[]};if(battle.fighters[1].player===0){battle.fighters.reverse();battle.energy=[...battle.energy].reverse();battle.buff=[...battle.buff].reverse();battle.initiative=[...battle.initiative].reverse();for(const k of ['turn','first','attacker'])battle[k]=1-battle[k];}}
 const note=g.notices?.[seat]||{text:'',seq:0};
 const out={n:g.n,radius:g.radius,tiles,players:pList,round:g.round,order:g.order.map(map),actor:map(g.actor),turnIndex:g.turnIndex,phase:!g.finished&&(g.battle?!inBattle:g.actor!==seat)?'busy':g.phase,event:g.event?.player===seat?{...g.event,player:0}:null,battle,logs:g.logs.filter(l=>l.audience?.includes(seat)).map(l=>({text:l.text,r:l.r,mine:true})),notice:note.text,noticeSeq:note.seq,altar:hints.some(h=>h.kind==='altar'&&h.quality===2)?g.altar:null,gateReady:null,gateRound:g.gateRound||0,gate:g.gate&&own.visited.has(g.gate)?g.gate:null,publicActor:map(g.battle?(battleActor(g).npc?g.actor:battleActor(g).i):g.actor),fragmentTotal:g.fragmentTotal,fragmentLeft:g.tiles.filter(t=>t.event==='fragment'&&!t.claimed).length,broadcasts:g.broadcasts,pubSeq:g.pubSeq,field:g.field,winner:map(g.winner),finished:g.finished,winByForfeit:!!g.winByForfeit,timeout:g.timeout,turnSerial:g.turnSerial,clockExpired:Object.fromEntries(Object.entries(g.clockExpired||{}).filter(([i])=>Number(i)===seat).map(([,v])=>[0,v])),lastBattle:null,privateView:true};
 return JSON.parse(JSON.stringify(out,(_,v)=>v instanceof Set?{$set:[...v]}:v));
}
function applyAction(g,seat,op,payload={}){
 if(g.finished)throw Error('對局已結束');const p=g.players[seat];if(!p)throw Error('非房間成員');if(p.quitRank)throw Error('已退出本局');
 const isOwn=g.battle?battleActor(g)===p:g.actor===seat;
 if(op==='level'){if(!Number.isInteger(payload.index)||!chooseLevel(g,p,payload.index))throw Error('無效升級');return {};}
 if(!isOwn||p.sleepUntil)throw Error('尚未輪到你');
 const card=i=>Number.isInteger(i)&&i>=0&&i<p.hand.length?p.hand[i]:null;
 let ok=false,value=null;
 if(op==='roll'&&!g.battle){value=rollMove(g);ok=value>0;}
 else if(op==='move'&&typeof payload.tile==='string'){ok=step(g,payload.tile);}
 else if(op==='pass'&&['move','roll'].includes(g.phase)){ok=advance(g);}
 else if(op==='event'&&g.event?.player===seat){ok=resolveEvent(g,String(payload.choice));}
 else if(op==='battle'&&g.battle){const b=g.battle,stage=b.stage;if(['roll','flee'].includes(payload.action)){ok=battleAction(g,payload.action);if(ok&&payload.action==='roll')value=stage==='attack'?b.attackRoll:b.defenseRoll;}}
 else if(op==='play'){ok=cardPlay(g,p,card(payload.card));}
 else if(op==='merge'&&ownAction(g,p)){ok=!!merge(g,p,card(payload.a),card(payload.b));}
 else if(op==='reason'){ok=useReason(g,p);}
 else if(op==='trait'&&['copy','discard','switch','form','vow'].includes(payload.key)){ok=traitAction(g,p,payload.key,['copy','discard'].includes(payload.key)?card(payload.card):payload.vow);}
 else if(op==='item'){ok=useItem(g,p,payload.key||'potion');}
 else if(op==='gate'){ok=openGate(g);}
 if(!ok)throw Error('行動無效，請重新同步');return {value};
}
// A single five-minute clock per continuous action phase; playing cards never resets it.
const TURN_LIMIT_MS=300000;
function clockActor(g){return g.battle?battleActor(g):g.players[g.actor];}
function clockKey(g){if(g.finished)return 'finished';const b=g.battle;return b?[g.turnSerial,'battle',b.type,b.tile,b.strikes,b.stage,clockActor(g)?.i,b.turn].join(':'):[g.turnSerial,'explore',g.actor].join(':');}
function expiredSeat(g,p){return !!p&&!p.npc&&g.clockExpired?.[p.i]===g.turnSerial;}
function expireTurn(g){
 if(g.finished)return false;
 const p=clockActor(g),serial=g.turnSerial;if(!p)return false;
 if(p.npc)return battleAction(g,'npc');
 g.clockExpired=g.clockExpired||{};g.clockExpired[p.i]=serial;
 if(g.battle)return battleAction(g,'roll');
 while(p.pendingLevels.length)if(!chooseLevel(g,p,p.pendingLevels[0][0]))break;
 if(g.phase==='event'){
  if(!aiEvent(g))return false;
  if(g.finished||g.battle||g.turnSerial!==serial)return true;
 }
 if(g.phase==='gate')return openGate(g);
 return advance(g);
}
function runTimeout(g){if(g.finished)return false;if(g.battle)return aiBattle(g);return aiStep(g);}
function masteryAward(g,p,rank){
 const level=p.level||1,mobs=p.mobs||0;
 if(!g.online&&!p.quitRank)return Math.min(15,3+level+Math.floor(mobs/2)+(g.winner===p.i?3:0));
 if(g.finished&&ranking(g).every(x=>x.rank===1))return 0;
 if(rank===1)return Math.min(90,40+5*level+3*mobs);
 if(rank===g.n)return -Math.max(10,Math.min(30,32-level*2-mobs));
 return Math.min(35,5+3*level+mobs*2);
}
function awardFor(g,p,rank){return {seat:p.i,rank,score:fragmentProgress(p)*2+(g.winner===p.i?3:0),loot:p.loot||0,extra:p.lootCoins||0,pet:p.pet,mastery:masteryAward(g,p,rank)};}
function matchAwards(g){return ranking(g).map(({p,rank})=>p.quitAward||awardFor(g,p,rank));}
function surrender(g,seat){
 const p=g.players[seat];if(!p||g.finished||p.quitRank)return false;
 const remaining=g.players.filter(q=>!q.quitRank);if(remaining.length<2)return false;
 p.quitRank=remaining.length;p.quitAward=awardFor(g,p,p.quitRank);
 // Preserve earned rewards, but release unique objectives so the other two players can still win.
 const fragments=new Set(p.fragments);if(p.seal){
  const held=new Set(g.players.filter(q=>q!==p&&!q.quitRank).flatMap(q=>q.fragments));
  for(const t of g.tiles.filter(t=>t.event==='fragment'&&t.claimed&&!held.has(t.fragment)&&!fragments.has(t.fragment)).slice(0,FRAGMENTS))fragments.add(t.fragment);
  if(g.gate){const gate=tileAt(g,g.gate);if(gate?.event==='gate')gate.event='plain';}
  g.gate=null;g.gateRound=0;g.gateReady=null;
 }
 for(const t of g.tiles)if(t.event==='fragment'&&fragments.has(t.fragment))t.claimed=false;
 p.fragments=[];p.seal=false;p.steps=0;p.sleepUntil=999999;p.pos=null;
 if(g.altarCleared===seat)g.altarCleared=null;
 const active=g.players.filter(q=>!q.quitRank);
 announce(g,p.name+' 已離開對局 · 第'+p.quitRank+'名');
 if(active.length===1){g.finished=true;g.phase='finished';g.winner=active[0].i;g.winByForfeit=true;g.battle=null;g.event=null;announce(g,active[0].name+' 為最後留場旅人，直接獲勝！');return true;}
 if(!g.gateRound&&!active.some(qualified)&&g.altar!==null){
  const altar=tileAt(g,g.altar);if(altar?.event==='altar')altar.event='plain';g.altar=null;g.altarCleared=null;
 }
 // A battle involving the departing player is ended without inventing combat loot.
 const wasBattle=g.battle&&g.battle.fighters.some(q=>!q.npc&&q.i===seat);
 if(wasBattle){
  for(const q of g.battle.fighters){q.shield=0;q.weak=0;if(!q.npc)q.hand=q.hand.filter(c=>!c.copy);}
  g.battle=null;g.phase='move';
 }
 if(g.event?.player===seat){g.event=null;g.phase='move';}
 if(g.actor===seat){g.event=null;g.battle=null;g.phase='move';advance(g);}
 else if(wasBattle&&!g.finished){const current=actor(g);triggerLanding(g,current,tileAt(g,current.pos));}
 for(const q of active){if(!q.sleepUntil){q.hints=(q.hints||[]).filter(h=>h.kind==='fragment'||(h.kind==='gate'&&g.gate)||(h.kind==='altar'&&g.altar));refreshClue(g,q);}}
 if(fragments.size)announce(g,'離場旅人的祭壇碎片已回到祕境，其他旅人仍可探索。');
 return true;
}


// V0.18.9: a two-round, action-gated tutorial using the real exploration/combat engine.
const LESSON189={
 roll1:[1,'點中央黑金骰子，親自擲出探索步數。'],
 move1:[2,'點唯一金色發光的相鄰地塊，尋找祭壇碎片。'],
 attackCard:[3,'先點手牌中發光的攻擊卡，再按「施放增益」。'],
 attackRoll:[4,'點攻擊骰。這次故意擲出1，觀察卡牌的固定加成仍完整加入。'],
 enemyDef:[4,'怪物正在擲防禦骰，請觀察傷害結算。'],
 enemyAtk:[4,'怪物反擊，接下來由你防禦。'],
 defCard:[5,'點發光的防禦卡，再按「施放增益」。'],
 defRoll:[6,'點防禦骰，觀察防禦增益與最低1點傷害。'],
 finalAtk:[7,'再擲一次攻擊骰，擊倒碎片守衛。'],
 finalDef:[7,'等待守衛防禦，確認戰鬥結算。'],
 level1:[8,'取得碎片並升級！親自選擇一項永久增益。'],
 end1:[9,'碎片已收入背包。按「結束回合」進入第二大輪。'],
 merge2:[10,'點一張發光的同名行動卡，再按「合成 2階」，或點另一張同名卡。'],
 act2:[11,'選中合成後的2階行動卡，按「使用行動卡」，增加探索步數。'],
 reason2:[12,'點右上愛心，再按「發動理由技能」；每局只能使用一次。'],
 roll2:[13,'再次擲探索骰，觀察行動卡增加的步數。'],
 move2:[14,'前往唯一金色發光的營地地塊。'],
 camp2:[15,'選擇營地休憩或修習，實際取得回復或經驗、手牌。'],
 end2:[16,'按「結束回合」，完成兩輪實戰。']
};
function initTutorial189(g){
 const p=me(g),t=tileAt(g,'1,0'),camp=tileAt(g,'2,0'),home=tileAt(g,'0,0');
 g.training187=true;g.tutorial189={step:'roll1',target:t.id,camp:camp.id};
 // Fixed conditions are limited to the lesson, not normal computer/ranked play.
 for(const z of g.tiles){if(z.event==='fragment'){z.event='plain';delete z.fragment;delete z.claimed;}}g.fragmentTotal=1;
 for(const z of [home,t,camp]){z.terrain=0;delete z.fragment;delete z.claimed;}
 home.event='plain';t.event='fragment';t.fragment='tutorial-fragment';t.claimed=false;t.seed=0;camp.event='camp';
 p.pos=p.start=home.id;p.seen=new Set();p.visited=new Set([home.id]);p.sites=new Set();p.hints=[];p.clue=null;p.clueDir=null;reveal(g,p);grantClue(g,p,1,'森林女神的練習線索');
 g.players.slice(1).forEach(q=>{q.sleepUntil=99999;});g.order=[0];g.actor=0;g.turnIndex=0;g.phase='roll';g.round=1;g.logs=[];
 const cheapest=type=>KINDS.filter(k=>cardType(p,{kind:k})===type).sort((a,b)=>cardCost(p,{kind:a,lv:1})-cardCost(p,{kind:b,lv:1}))[0];
 const a=cheapest('atk'),d=cheapest('def'),m=cheapest('act');
 g.tutorial189.actKind=m;
 p.hand=[freshCard(p,a,100),freshCard(p,d,101),freshCard(p,m,102),freshCard(p,m,103)];
 log(g,'森林女神：第一輪，尋找祭壇碎片並練習攻防。',true);
}
const trainingStep189=g=>g.tutorial189?.step;
function trainingCard189(g,p,c){
 if(!g.tutorial189)return true;
 if(p!==me(g)||!c)return false;
 switch(trainingStep189(g)){
 case 'attackCard':return cardType(p,c)==='atk';
 case 'defCard':return cardType(p,c)==='def';
 case 'act2':return c.kind===g.tutorial189.actKind&&c.lv===2;
 default:return false;
 }
}
function trainingMerge189(g,p,a,b){
 return !g.tutorial189||(trainingStep189(g)==='merge2'&&p===me(g)&&a?.kind===g.tutorial189.actKind&&a.lv===1&&same(a,b));
}
function trainingDice189(g){return !g.tutorial189||['roll1','roll2','attackRoll','defRoll','finalAtk'].includes(trainingStep189(g));}
function trainingEnd189(g){return !g.tutorial189||['end1','end2'].includes(trainingStep189(g));}
const lessonCore189={rollMove,canStep,step,canPlay,cardPlay,battleAction,advance,merge,useReason,resolveEvent,chooseLevel,canTrait,canUseItem,startBattle};
rollMove=function(g){if(g.tutorial189&&!['roll1','roll2'].includes(trainingStep189(g)))return 0;const r=lessonCore189.rollMove(g);if(r&&g.tutorial189)g.tutorial189.step=trainingStep189(g)==='roll1'?'move1':'move2';return r;};
canStep=function(g,k){if(g.tutorial189){const t=g.tutorial189;if(!((t.step==='move1'&&k===t.target)||(t.step==='move2'&&k===t.camp)))return false;}return lessonCore189.canStep(g,k);};
startBattle=function(g,a,b,type,t=null){const r=lessonCore189.startBattle(g,a,b,type,t);if(g.tutorial189&&trainingStep189(g)==='move1'&&a===me(g)&&b.npc){
 // First strike is nonlethal even with the guaranteed attack card. The next finishes.
 b.hp=b.maxHp=12;b.atk=6;b.def=1; r.first=r.turn=r.attacker=0;r.initiative=[6,1];
 }return r;};
step=function(g,k){const r=lessonCore189.step(g,k);if(r&&g.tutorial189){if(trainingStep189(g)==='move1'&&g.battle)g.tutorial189.step='attackCard';else if(trainingStep189(g)==='move2'&&g.event?.type==='camp')g.tutorial189.step='camp2';}return r;};
canPlay=function(g,p,c){return trainingCard189(g,p,c)&&lessonCore189.canPlay(g,p,c);};
cardPlay=function(g,p,c){const stage=trainingStep189(g);const r=lessonCore189.cardPlay(g,p,c);if(r&&g.tutorial189)g.tutorial189.step={attackCard:'attackRoll',defCard:'defRoll',act2:'reason2'}[stage];return r;};
battleAction=function(g,action,c=null){
 if(!g.tutorial189)return lessonCore189.battleAction(g,action,c);
 const p=battleActor(g),stage=trainingStep189(g);
 if(action==='card')return cardPlay(g,p,c);
 if(!p||(!p.npc&&!['attackRoll','defRoll','finalAtk'].includes(stage))||(p.npc&&!['enemyDef','enemyAtk','finalDef'].includes(stage))||!['roll','npc','attack','defend'].includes(action))return false;
 const r=lessonCore189.battleAction(g,action,c);
 if(r)g.tutorial189.step=!g.battle?'level1':({attackRoll:'enemyDef',enemyDef:'enemyAtk',enemyAtk:'defCard',defRoll:'finalAtk',finalAtk:'finalDef',finalDef:'finalAtk'}[stage]);
 return r;
};
chooseLevel=function(g,p,i){if(g.tutorial189&&trainingStep189(g)!=='level1')return false;const r=lessonCore189.chooseLevel(g,p,i);if(r&&g.tutorial189&&!p.pendingLevels.length)g.tutorial189.step='end1';return r;};
advance=function(g){
 if(!g.tutorial189)return lessonCore189.advance(g);
 if(!trainingEnd189(g))return false;
 if(trainingStep189(g)==='end2'&&g.round===2&&me(g).fragments.length===1&&me(g).reasonUsed&&!g.battle&&!g.event&&!me(g).pendingLevels.length){
   me(g).steps=0;g.tutorial189.step='done';g.tutorialComplete=true;g.finished=true;g.phase='finished';return true;
 }
 if(trainingStep189(g)!=='end1')return false;
 const r=lessonCore189.advance(g);if(r&&g.round===2)g.tutorial189.step='merge2';return r;
};
merge=function(g,p,a,b){if(!trainingMerge189(g,p,a,b))return false;const r=lessonCore189.merge(g,p,a,b);if(r&&g.tutorial189)g.tutorial189.step='act2';return r;};
useReason=function(g,p){if(g.tutorial189&&trainingStep189(g)!=='reason2')return false;const r=lessonCore189.useReason(g,p);if(r&&g.tutorial189)g.tutorial189.step='roll2';return r;};
resolveEvent=function(g,c){if(g.tutorial189&&(trainingStep189(g)!=='camp2'||!['heal','train'].includes(c)))return false;const r=lessonCore189.resolveEvent(g,c);if(r&&g.tutorial189)g.tutorial189.step='end2';return r;};
canTrait=function(g,p,k,c){return !g.tutorial189&&lessonCore189.canTrait(g,p,k,c);};
canUseItem=function(g,p,k){return !g.tutorial189&&lessonCore189.canUseItem(g,p,k);};

const ART = {"fox":"assets/assets/exploration/beasts/fox.webp","fox-0":"assets/assets/exploration/cards/fox-0.webp","fox-1":"assets/assets/exploration/cards/fox-1.webp","fox-2":"assets/assets/exploration/cards/fox-2.webp","fox-3":"assets/assets/exploration/cards/fox-3.webp","fox-4":"assets/assets/exploration/cards/fox-4.webp","fox-5":"assets/assets/exploration/cards/fox-5.webp","fox-6":"assets/assets/exploration/cards/fox-6.webp","fox-7":"assets/assets/exploration/cards/fox-7.webp","fox-8":"assets/assets/exploration/cards/fox-8.webp","fox-9":"assets/assets/exploration/cards/fox-9.webp","cat":"assets/assets/exploration/beasts/cat.webp","cat-0":"assets/assets/exploration/cards/cat-0.webp","cat-1":"assets/assets/exploration/cards/cat-1.webp","cat-2":"assets/assets/exploration/cards/cat-2.webp","cat-3":"assets/assets/exploration/cards/cat-3.webp","cat-4":"assets/assets/exploration/cards/cat-4.webp","cat-5":"assets/assets/exploration/cards/cat-5.webp","cat-6":"assets/assets/exploration/cards/cat-6.webp","cat-7":"assets/assets/exploration/cards/cat-7.webp","cat-8":"assets/assets/exploration/cards/cat-8.webp","cat-9":"assets/assets/exploration/cards/cat-9.webp","slime":"assets/assets/exploration/beasts/slime.webp","slime-0":"assets/assets/exploration/cards/slime-0.webp","slime-1":"assets/assets/exploration/cards/slime-1.webp","slime-2":"assets/assets/exploration/cards/slime-2.webp","slime-3":"assets/assets/exploration/cards/slime-3.webp","slime-4":"assets/assets/exploration/cards/slime-4.webp","slime-5":"assets/assets/exploration/cards/slime-5.webp","slime-6":"assets/assets/exploration/cards/slime-6.webp","slime-7":"assets/assets/exploration/cards/slime-7.webp","slime-8":"assets/assets/exploration/cards/slime-8.webp","slime-9":"assets/assets/exploration/cards/slime-9.webp","rabbit":"assets/assets/exploration/beasts/rabbit.webp","rabbit-0":"assets/assets/exploration/cards/rabbit-0.webp","rabbit-1":"assets/assets/exploration/cards/rabbit-1.webp","rabbit-2":"assets/assets/exploration/cards/rabbit-2.webp","rabbit-3":"assets/assets/exploration/cards/rabbit-3.webp","rabbit-4":"assets/assets/exploration/cards/rabbit-4.webp","rabbit-5":"assets/assets/exploration/cards/rabbit-5.webp","rabbit-6":"assets/assets/exploration/cards/rabbit-6.webp","rabbit-7":"assets/assets/exploration/cards/rabbit-7.webp","rabbit-8":"assets/assets/exploration/cards/rabbit-8.webp","rabbit-9":"assets/assets/exploration/cards/rabbit-9.webp","deer":"assets/assets/exploration/beasts/deer.webp","deer-0":"assets/assets/exploration/cards/deer-0.webp","deer-1":"assets/assets/exploration/cards/deer-1.webp","deer-2":"assets/assets/exploration/cards/deer-2.webp","deer-3":"assets/assets/exploration/cards/deer-3.webp","deer-4":"assets/assets/exploration/cards/deer-4.webp","deer-5":"assets/assets/exploration/cards/deer-5.webp","deer-6":"assets/assets/exploration/cards/deer-6.webp","deer-7":"assets/assets/exploration/cards/deer-7.webp","deer-8":"assets/assets/exploration/cards/deer-8.webp","deer-9":"assets/assets/exploration/cards/deer-9.webp","treasure-0":"assets/assets/exploration/treasures/treasure-0.webp","treasure-1":"assets/assets/exploration/treasures/treasure-1.webp","treasure-2":"assets/assets/exploration/treasures/treasure-2.webp","treasure-3":"assets/assets/exploration/treasures/treasure-3.webp","treasure-4":"assets/assets/exploration/treasures/treasure-4.webp","treasure-5":"assets/assets/exploration/treasures/treasure-5.webp","treasure-6":"assets/assets/exploration/treasures/treasure-6.webp","treasure-7":"assets/assets/exploration/treasures/treasure-7.webp","treasure-8":"assets/assets/exploration/treasures/treasure-8.webp","treasure-9":"assets/assets/exploration/treasures/treasure-9.webp","treasure-10":"assets/assets/exploration/treasures/treasure-10.webp","treasure-11":"assets/assets/exploration/treasures/treasure-11.webp","treasure-12":"assets/assets/exploration/treasures/treasure-12.webp","treasure-13":"assets/assets/exploration/treasures/treasure-13.webp","treasure-14":"assets/assets/exploration/treasures/treasure-14.webp","treasure-15":"assets/assets/exploration/treasures/treasure-15.webp","treasure-16":"assets/assets/exploration/treasures/treasure-16.webp","treasure-17":"assets/assets/exploration/treasures/treasure-17.webp","treasure-18":"assets/assets/exploration/treasures/treasure-18.webp","treasure-19":"assets/assets/exploration/treasures/treasure-19.webp","treasure-20":"assets/assets/exploration/treasures/treasure-20.webp","treasure-21":"assets/assets/exploration/treasures/treasure-21.webp","treasure-22":"assets/assets/exploration/treasures/treasure-22.webp","treasure-23":"assets/assets/exploration/treasures/treasure-23.webp","treasure-24":"assets/assets/exploration/treasures/treasure-24.webp","treasure-25":"assets/assets/exploration/treasures/treasure-25.webp","treasure-26":"assets/assets/exploration/treasures/treasure-26.webp","treasure-27":"assets/assets/exploration/treasures/treasure-27.webp","treasure-28":"assets/assets/exploration/treasures/treasure-28.webp","treasure-29":"assets/assets/exploration/treasures/treasure-29.webp","building-0-1":"assets/assets/exploration/scenes/building-0-1.webp","building-6-1":"assets/assets/exploration/scenes/building-6-1.webp","terrain":"assets/assets/exploration/scenes/terrain.png","bg-snow":"assets/assets/exploration/scenes/bg-snow.png","bg-goddess":"assets/assets/exploration/scenes/bg-goddess.gif"};
ART.snow=window.FCChristmasArt('snow-pet.webp');ART['adult-snow']=window.FCChristmasArt('snow-adult.webp');for(let k=0;k<10;k++)ART['snow-'+k]=window.FCChristmasArt('card-'+k+'.webp');

Object.assign(ART, { "en-atk": "assets/assets/exploration/icon/en-atk.webp", "en-def": "assets/assets/exploration/icon/en-def.webp", "en-act": "assets/assets/exploration/icon/en-act.webp", "stat-hp": "assets/assets/exploration/icon/stat-hp.webp", "stat-mp": "assets/assets/exploration/icon/stat-mp.webp", "stat-atk": "assets/assets/exploration/icon/stat-atk.webp", "stat-def": "assets/assets/exploration/icon/stat-def.webp", "stat-xp": "assets/assets/exploration/icon/stat-xp.webp", "stat-awake": "assets/assets/exploration/icon/stat-awake.webp", "ui-move": "assets/assets/exploration/icon/ui-move.webp", "ui-clue": "assets/assets/exploration/icon/ui-clue.webp", "ui-fragment": "assets/assets/exploration/icon/ui-fragment.webp", "ui-bag": "assets/assets/exploration/icon/ui-bag.webp", "monster-0": "assets/assets/exploration/monsters/monster-0.webp", "monster-1": "assets/assets/exploration/monsters/monster-1.webp", "monster-2": "assets/assets/exploration/monsters/monster-2.webp", "monster-3": "assets/assets/exploration/monsters/monster-3.webp", "monster-4": "assets/assets/exploration/monsters/monster-4.webp", "monster-5": "assets/assets/exploration/monsters/monster-5.webp", "monster-6": "assets/assets/exploration/monsters/monster-6.webp", "monster-7": "assets/assets/exploration/monsters/monster-7.webp", "boss-0": "assets/assets/exploration/monsters/boss-0.webp", "boss-1": "assets/assets/exploration/monsters/boss-1.webp", "boss-2": "assets/assets/exploration/monsters/boss-2.webp", "boss-3": "assets/assets/exploration/monsters/boss-3.webp", "boss-4": "assets/assets/exploration/monsters/boss-4.webp", "boss-5": "assets/assets/exploration/monsters/boss-5.webp", "boss-6": "assets/assets/exploration/monsters/boss-6.webp", "boss-7": "assets/assets/exploration/monsters/boss-7.webp", "site-shop": "assets/assets/exploration/icon/site-shop.webp", "site-camp": "assets/assets/exploration/icon/site-camp.webp", "site-relic": "assets/assets/exploration/icon/site-relic.webp", "site-portal": "assets/assets/exploration/icon/site-portal.webp", "site-special": "assets/assets/exploration/icon/site-special.webp", "site-altar": "assets/assets/exploration/icon/site-altar.webp", "ann-fragment": "assets/assets/exploration/icon/ann-fragment.webp", "ann-field": "assets/assets/exploration/icon/ann-field.webp", "ann-altar": "assets/assets/exploration/icon/ann-altar.webp", "ann-gate": "assets/assets/exploration/icon/ann-gate.webp", "table-rabbit": "assets/assets/exploration/scenes/table-rabbit.webp" });
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bridge = window.parent && window.parent !== window ? window.parent.FCExploreBridge : null;
const boot = bridge?.boot?.() || null;
const online = boot?.mode === 'online';
const exitBtn = $('exitMatch');
if (exitBtn) {
    exitBtn.hidden = !bridge;
    exitBtn.onclick = () => showExitConfirm();
}
const chatBtn = $('matchChat');
if (chatBtn) {
    chatBtn.hidden = !online;
    chatBtn.onclick = () => bridge?.openChat?.();if(online)setInterval(()=>chatBtn.classList.toggle('fcUnread191',!!bridge?.chatUnread?.()),700);
}
let presence188=boot?.room?.presence||[],connectionLost188=false;
let remoteDeadline = Date.parse(boot?.room?.deadline || ""), serverOffset = Number.isFinite(boot?.room?.serverNow) ? boot.room.serverNow - Date.now() : 0;
let localClockKey = null, localDeadline = 0;
let remoteRev = boot?.room?.revision ?? -1, remoteBusy = false, remoteTimer = null, resultSent = false;
let countdownActive = true, countdownTimer = null, sceneLoading = true;
let practiceSeed=(boot?.resume?.seed??(crypto.getRandomValues(new Uint32Array(1))[0]))>>>0;
function practiceRng(){practiceSeed=(practiceSeed+0x6D2B79F5)>>>0;let t=practiceSeed;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}
const isPractice=boot?.mode==="practice";
const savedPractice=isPractice?boot?.resume:null;
let g = online ? restoreGame(boot.room.game) : savedPractice ? restoreGame(savedPractice.game,practiceRng) : createGame(boot?.n || 3, boot?.pet || 'fox', isPractice?practiceRng:Math.random, boot?.reason || 'free', boot ? [{ pet: boot.pet, reason: boot.reason, adult: boot.adult, reasonLevel: boot.reasonLevel, reasonNodes: boot.reasonNodes, name: boot.name }] : null), session = 0, autoTimer = null, selected = null, hovered = null, modalName = null, lastNotice = 0, lastPub = 0, diceBusy = false, diceTimer = null, toastTimer = null, lastFx = -1, settingsN = boot?.n || g.n, settingsPet = boot?.pet || me(g).pet, settingsReason = boot?.reason || me(g).reason, theme = (/^(mastery191-table-|xmasTable|xmasIceTable)/.test(boot?.tableSkin||''))?'mastery':boot?.tableSkin === 'electronicTable' ? 'rabbit' : boot?.tableSkin === 'goddessTable' ? 'goddess' : 'wood', annQueue = [], annTimer = null;
if(boot?.mode==="tutorial"){initTutorial189(g);document.body.classList.add("tutorial189");}
function savePracticeNow(){
 if(!isPractice)return true;
 const remaining=localClockKey===session+":"+clockKey(g)?Math.max(0,localDeadline-Date.now()):TURN_LIMIT_MS;
 const ok=bridge?.savePractice?.({game:snapshotGame(g),seed:practiceSeed,clockKey:clockKey(g),remaining})!==false;
 if(g.finished&&!resultSent){resultSent=true;void bridge?.finished?.(matchAwards(g).find(x=>x.seat===0));}
 const warning=document.getElementById('fcLocalSave188');if(warning)warning.hidden=ok;
 return ok;
}
if(savedPractice?.clockKey===clockKey(g)&&Number.isFinite(savedPractice.remaining)){localClockKey=session+':'+clockKey(g);localDeadline=Date.now()+Math.min(TURN_LIMIT_MS,Math.max(0,savedPractice.remaining));}
savePracticeNow();
window.addEventListener("pagehide",savePracticeNow);
document.addEventListener("visibilitychange",()=>{if(document.hidden)savePracticeNow();});
const world = $('world'), mini = $('minimap'), ctx = world.getContext('2d'), mctx = mini.getContext('2d'), images = {}, S = 33, ISO = .63;
let pawnTouchRect = null, petTouch = null, petSpeechTimer = null, petLast = 0, petPulseUntil = 0, petLineLast = '';
let W = 800, H = 500, D = 1, zoom = 1, camera = { x: 0, y: 0 }, hit = [], needsDraw = false, drag = null, pointers = new Map(), pinch = null, handSig = '', pawnMotion = null, pendingStep191=null, riseStarts = new Map(), raisedTiles = new Set();
const ICONS = { atk: 'en-atk', def: 'en-def', act: 'en-act', awake: 'stat-awake' };
const SITE_ART = { camp: 'site-camp', shop: 'site-shop', relic: 'site-relic', card: 'stat-awake', portal: 'site-portal', festival: 'stat-xp', fragment: 'ui-fragment', altar: 'site-altar', offering: 'site-altar', gate: 'ann-gate', special: 'site-special', trial: 'ui-clue' };
const iconImg = (k, alt = '', cls = '') => '<img class="assetIcon ' + cls + '" src="' + art(k) + '" alt="' + esc(alt) + '" draggable="false">';
const eventArt = (type, t) => SITE_ART[type] || (MONSTER_ROSTER[type] ? monsterEntry(type, t)[1] : 'site-special');
function announcementArt(message) { return message.includes('終點大門') ? 'ann-gate' : message.includes('祭壇現世') ? 'ann-altar' : message.includes('場地事件') ? 'ann-field' : 'ann-fragment'; }
const ADULTS = { fox: 'assets/explore-adult-fox.png', cat: 'assets/explore-adult-cat.png', slime: 'assets/explore-adult-slime.png', deer: 'assets/explore-adult-deer.png', rabbit: 'assets/explore-adult-rabbit.png', snow:window.FCChristmasArt('snow-adult.webp') };
const adultLoaded = {};
const art = k => ART[k] || '', petArt = p => p.adultForm && adultLoaded[p.pet] ? ADULTS[p.pet] : art(p.pet), cardArt = (p, c) => art(p.pet + '-' + c.kind), relicArt = i => art('treasure-' + i);
const reasonArt = k => 'assets/reason-' + k + '.webp';
const reasonImg = k => '<img class="reasonHeart" src="' + reasonArt(k) + '" alt="心契" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="heartFallback" hidden>♥</span>';
const woodWallpaper = 'assets/f064024d5af80ddc4324.webp';
const rabbitWallpaper = ART['table-rabbit'];
function setWallpaper() {
    const sources = theme==='mastery'?[boot?.tableArt,woodWallpaper]:theme === 'wood' ? [woodWallpaper, 'assets/assets/f064024d5af80ddc4324.webp', art('bg-snow')] :
        theme === 'rabbit' ? [boot?.tableArt, rabbitWallpaper, woodWallpaper] :
            theme === 'goddess' ? [boot?.tableArt, art('bg-goddess'), woodWallpaper] : [art('bg-snow'), woodWallpaper];
    for (const id of ['wallpaper', 'wallpaperFill']) {
        const el = $(id), urls = [...new Set(sources.filter(Boolean))];
        let i = 0;
        el.onerror = () => { if (++i < urls.length)
            el.src = urls[i];
        else
            el.onerror = null; };
        el.src = urls[0];
    }
    document.body.dataset.theme = theme;
}
function applyDiceSkin(id = boot?.diceSkin||'obsidian') {const el=$('diceStage'),custom=['fox','cat','slime','rabbit','deer','xmasDice'].includes(id);el.dataset.skin=custom?id:'obsidian';el.style.setProperty('--die-art191',custom?(id==='xmasDice'?'url('+window.FCChristmasArt('dice.webp')+')':'url(assets/mastery191/dice-'+id+'.png)'):'none');}
function fitAnnouncement190(){
 const el=$('announcement'),txt=$('announceText');
 if(!el||el.hidden||!txt)return;
 txt.style.removeProperty('font-size');el.classList.remove('scrollText190');el.style.removeProperty('--announce-shift190');
 // Keep the message readable in the dedicated lane; shrink only if very long.
 const content=txt.parentElement,maxH=el.clientHeight-6;
 const base=parseFloat(getComputedStyle(txt).fontSize)||14;
 if(content&&maxH>0){
  for(let size=base;content.scrollHeight>maxH&&size>10;){size=Math.max(10,size-1);txt.style.fontSize=size+'px';}
  const extra=Math.max(0,content.scrollHeight-maxH);if(extra>1){el.style.setProperty('--announce-shift190',extra+'px');el.classList.add('scrollText190');}
 }
}
function showNextAnnouncement() { if (annTimer || !annQueue.length)
    return; const a = annQueue.shift(), el = $('announcement'); $('announceSymbol').innerHTML = iconImg(announcementArt(a.text), '', 'announceAsset'); $('announceText').textContent = a.text; el.hidden = false; el.classList.remove('burst'); void el.offsetHeight; fitAnnouncement190(); el.classList.add('burst'); annTimer = setTimeout(() => { annTimer = null; el.hidden = true; showNextAnnouncement(); }, Math.max(el.classList.contains('scrollText190')?5700:3600,clamp(3000+a.text.length*42,3600,6700))); }
function queueAnnouncements() { if (g.pubSeq !== lastPub) {
    annQueue.push(...g.broadcasts.slice(0, Math.min(g.pubSeq - lastPub, g.broadcasts.length)).reverse());
    lastPub = g.pubSeq;
    showNextAnnouncement();
} }
function loadArt(name) { if (images[name] || !ART[name])
    return; const im = new Image(); im.onload = () => redraw(); images[name] = im; im.src = ART[name]; }
function picture(c, k, x, y, w, h) { if (!images[k])
    loadArt(k); const im = images[k]; if (!im?.complete || !im.naturalWidth)
    return; const r = Math.min(w / im.naturalWidth, h / im.naturalHeight); const iw = im.naturalWidth * r, ih = im.naturalHeight * r; c.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); }
const pos = t => ({ x: Math.sqrt(3) * S * (t.q + t.r / 2), y: 1.5 * S * t.r * ISO });
// The desktop class uses the measured game viewport, not the physical screen.
let desktop190=false,playTop190=102,handPeek190=70;
function isDesktop190(w,h,fine=window.matchMedia?.('(any-hover: hover) and (any-pointer: fine)').matches){return !!fine&&w>=960&&h>=500;}
function layoutRails(w=W,h=H,desktop=desktop190){return desktop?{left:clamp(w*.15,190,265),right:clamp(w*.14,185,245)}:h<=390?{left:clamp(w*.13,90,145),right:clamp(w*.10,70,112)}:{left:clamp(w*.15,118,205),right:clamp(w*.12,100,166)};}
function fitMapZoom(){const rails=layoutRails(),height=Math.max(80,H-playTop190-handPeek190-14);return clamp(Math.min((W-rails.left-rails.right-24)/350,height/225),.48,1.85);}
function mapCenter(){const rails=layoutRails(),left=rails.left+12,right=rails.right+12,bottom=Math.max(playTop190+44,H-handPeek190-10);return {x:(left+W-right)/2,y:(playTop190+bottom)/2};}
function screen(t) { const p = pos(t), c = mapCenter(); return { x: (p.x - camera.x) * zoom + c.x, y: (p.y - camera.y) * zoom + c.y }; }
function focusMe() { const p = pos(tileAt(g, me(g).pos)); camera = { x: p.x, y: p.y }; redraw(); }
function sizeCanvas() {
    const previousFit=fitMapZoom(),oldW=W,oldH=H,oldDesktop=desktop190;
    window.FCLandscape?.measure?.();
    const rect = world.getBoundingClientRect(), rotated = !!window.FCLandscape?.rotated;
    const vh = window.visualViewport?.height || innerHeight, vw = window.visualViewport?.width || innerWidth;
    document.documentElement.style.setProperty('--app-h', Math.round(rotated ? vw : vh) + 'px');
    W = world.clientWidth || (rotated ? rect.height : rect.width) || innerWidth;
    H = world.clientHeight || (rotated ? rect.width : rect.height) || innerHeight;
    desktop190=isDesktop190(W,H);document.documentElement.classList.toggle('fc-desktop190',desktop190);
    // offsetTop/offsetHeight are logical coordinates even in rotated mobile mode.
    const order=$('mapTop');playTop190=order.offsetTop+order.offsetHeight+4;
    handPeek190=handLayout(me(g).hand.length,W,H).peek;
    if(!sceneLoading&&(oldW!==W||oldH!==H||oldDesktop!==desktop190))zoom=clamp(zoom*fitMapZoom()/Math.max(.38,previousFit),.38,2.1);
    fitAnnouncement190();
    D = Math.min((W*H>650000 || window.matchMedia?.('(pointer: coarse)').matches)?1.5:2, window.devicePixelRatio || 1);
    const bw=Math.round(W*D),bh=Math.round(H*D);
    if(world.width!==bw)world.width=bw;
    if(world.height!==bh)world.height=bh;
    const r = mini.getBoundingClientRect();
    const mw=Math.max(1,Math.round((mini.clientWidth||(rotated?r.height:r.width))*D)),mh=Math.max(1,Math.round((mini.clientHeight||(rotated?r.width:r.height))*D));
    if(mini.width!==mw)mini.width=mw;
    if(mini.height!==mh)mini.height=mh;
    redraw();
}
function mapPoint(e) { return window.FCLandscape?.point(e.clientX, e.clientY, world) || { x: e.clientX, y: e.clientY }; }
function polygon(c, points, fill, stroke = null, width = 1) { c.beginPath(); points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (fill) {
    c.fillStyle = fill;
    c.fill();
} if (stroke) {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    c.stroke();
} }
function ellipse(c, x, y, rx, ry, color) { c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, Math.PI * 2); c.fillStyle = color; c.fill(); }
function hex(x, y, r, scale = ISO) { return range(6).map(i => { let a = (-90 + i * 60) * Math.PI / 180; return [x + Math.cos(a) * r, y + Math.sin(a) * r * scale]; }); }
function pointIn(x, y, poly) { let yes = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])
        yes = !yes;
} return yes; }
function textCanvas(c, txt, x, y, n, color = '#43595b', weight = 800) { c.fillStyle = color; c.font = weight + ' ' + Math.round(n) + 'px Arial, Noto Sans CJK TC, Noto Sans TC, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y); }
function pine(c, x, y, s, light = false) { ellipse(c, x, y, s * .24, s * .09, '#34584e44'); c.fillStyle = '#927c68'; c.fillRect(x - s * .045, y - s * .37, s * .09, s * .42); for (let i = 0; i < 3; i++) {
    const h = s * .38, w = s * (.23 - i * .043), base = y - i * s * .19;
    polygon(c, [[x - w, base], [x + w, base], [x, base - h]], light ? '#8ab6a1' : '#547c71');
    polygon(c, [[x - w, base], [x, base - h], [x, base - .08 * s]], light ? '#a9c8ae' : '#76a18c');
    polygon(c, [[x - w * .55, base - h * .55], [x + w * .55, base - h * .55], [x, base - h]], '#f7faf5');
} }
function mountain(c, x, y, s) { ellipse(c, x, y, s * .55, s * .15, '#53707c33'); polygon(c, [[x - s * .5, y], [x + s * .42, y], [x, y - s * .92]], '#8d9ea8'); polygon(c, [[x - s * .5, y], [x, y - s * .92], [x + s * .04, y]], '#b4c2c8'); polygon(c, [[x - s * .19, y - s * .56], [x, y - s * .92], [x + s * .18, y - s * .54], [x + s * .04, y - s * .61], [x - s * .04, y - s * .49]], '#f4f8f8'); }
function drawTerrain(t, x, y, r) {
    const c = ctx, s = r;
    switch (t.terrain) {
        case 1:
            pine(c, x - s * .35, y + s * .04, s * .76);
            pine(c, x + s * .29, y + s * .07, s * .87, true);
            if (t.seed > .48)
                pine(c, x, y - s * .1, s * .62);
            break;
        case 2:
            ellipse(c, x, y, s * .66, s * .28, '#90c9d8');
            ellipse(c, x - s * .14, y - s * .06, s * .34, s * .08, '#e7f7f790');
            c.strokeStyle = '#f2ffff99';
            c.lineWidth = 1.3 * zoom;
            c.beginPath();
            c.moveTo(x - s * .45, y + s * .08);
            c.lineTo(x + s * .18, y + s * .08);
            c.stroke();
            break;
        case 3:
            mountain(c, x - s * .16, y + s * .06, s * .93);
            mountain(c, x + s * .26, y + s * .07, s * .7);
            break;
        case 4:
            for (let i = 0; i < 5; i++) {
                const a = t.seed * 8 + i * 2.2;
                let xx = x + Math.cos(a) * s * .46, yy = y + Math.sin(a) * s * .22;
                ellipse(c, xx, yy, s * .075, s * .05, i % 2 ? '#ebafcf' : '#f5df91');
                ellipse(c, xx, yy, s * .025, s * .018, '#fff9de');
            }
            break;
        case 5:
            polygon(c, [[x - s * .65, y + s * .21], [x - s * .35, y + s * .29], [x + s * .45, y - s * .24], [x + s * .31, y - s * .29]], '#eedec6a8');
            break;
        default:
            for (let i = 0; i < 3; i++) {
                const a = t.seed * 5 + i * 2.4;
                ellipse(c, x + Math.cos(a) * s * .6, y + Math.sin(a) * s * .28, s * .08, s * .025, '#b6d3d66b');
            }
            break;
    }
}
function drawEvent(t, x, y, r, p) {
    if (!usableSite(g, p, t) || t.event === 'plain')
        return;
    const e = t.event, k = eventArt(e, t), isMonster = ['mob', 'elite', 'boss'].includes(e), scale = e === 'boss' ? 1.55 : e === 'altar' ? 1.5 : isMonster ? 1.28 : 1.18;
    ellipse(ctx, x, y + r * .13, r * .38, r * .14, '#1b2e4d4f');
    picture(ctx, k, x - r * scale / 2, y - r * scale * .86, r * scale, r * scale);
    if (isMonster) {
        const color = e === 'boss' ? '#f5c34b' : e === 'elite' ? '#c58af6' : '#dd796f';
        ellipse(ctx, x, y + r * .32, r * .12, r * .08, color);
    }
}
function textureTop(poly, x, y, r, h, rise) {
    const im = images.terrain;
    polygon(ctx, poly, '#e1e9ee');
    if (im?.complete && im.naturalWidth) {
        ctx.save();
        polygon(ctx, poly, null);
        ctx.clip();
        const tw = 490 * zoom, th = tw * im.naturalHeight / im.naturalWidth * ISO, ox = W / 2 - camera.x * zoom, oy = H * .44 - camera.y * zoom - h + rise;
        const ix = Math.floor((x - r - ox) / tw), iy = Math.floor((y - r - oy) / th);
        for (let i = ix; i <= Math.floor((x + r - ox) / tw); i++)
            for (let j = iy; j <= Math.floor((y + r - oy) / th); j++)
                ctx.drawImage(im, ox + i * tw, oy + j * th, tw + .4, th + .4);
        ctx.restore();
    }
    polygon(ctx, poly, null, '#5c7d8e83', Math.max(.55, zoom * .7));
}
function drawWorld() {
    needsDraw = false;
    if (!ctx || !W || !H)
        return;
    ctx.setTransform(D, 0, 0, D, 0, 0);
    ctx.clearRect(0, 0, W, H);
    hit = [];
    pawnTouchRect = null;
    const p = me(g), rows = g.tiles.filter(t => p.seen.has(t.id)).sort((a, b) => a.r - b.r || a.q - b.q), r = S * zoom * .995, now = Date.now();
    for (const t of rows) {
        if (!raisedTiles.has(t.id)) {
            raisedTiles.add(t.id);
            riseStarts.set(t.id, now);
        }
    }
    for (const t of rows) {
        const { x, y: base } = screen(t);
        if (x < -r * 2 || x > W + r * 2 || base < -r * 3 || base > H + r * 2)
            continue;
        const live = visible(g, p, t.id), h = 10 * zoom, f = clamp((now - (riseStarts.get(t.id) ?? now - 450)) / 420, 0, 1), rise = (1 - f) ** 3 * 35 * zoom, y = base - h + rise, poly = hex(x, y, r), lower = poly.map(a => [a[0], a[1] + h + 7 * zoom]);
        if (f < 1)
            redraw();
        else
            riseStarts.delete(t.id);
        ellipse(ctx, x, base + r * .45 + rise, r * .74, r * .13, '#14274c4f');
        for (let i = 1; i < 4; i++) {
            let j = (i + 1) % 6;
            polygon(ctx, [poly[i], poly[j], lower[j], lower[i]], i === 2 ? '#8da8bf' : '#b6c9d8', '#516e7c99', .6);
        }
        textureTop(poly, x, y, r, h, rise);
        if (!live)
            polygon(ctx, poly, '#dce6f221');
        const quality = hintQuality(g, p, t.id);
        if (quality)
            polygon(ctx, poly, null, quality === 2 ? '#f7be40' : '#a889e4', Math.max(1.3, quality * 1.2 * zoom));
        if (p.visited.has(t.id))
            ellipse(ctx, x - r * .47, y + r * .28, 2 * zoom, 1.6 * zoom, '#a7eaca');
        if (g.actor === 0 && g.phase === 'move' && canStep(g, t.id)) {
            polygon(ctx, poly, '#ffebae26', '#ffe5a0', Math.max(1.6, 2.2 * zoom));
            if(g.tutorial189)textCanvas(ctx, '前往', x, y-r*.25, Math.max(12,14*zoom), '#fff3bf');
            textCanvas(ctx, String(TERRAIN[t.terrain].cost), x + r * .57, y + r * .35, Math.max(9, 11 * zoom), '#795a31');
        }
        if (p.pos === t.id)
            polygon(ctx, poly, '#ffdc8b26', '#fff0ad', Math.max(2, 2.6 * zoom));
        hit.push({ tile: t, poly });
    }
    if (zoom > .38)
        for (const h of hit) {
            const t = h.tile;
            if (visible(g, p, t.id) || ['altar', 'gate'].includes(t.event) && p.visited.has(t.id)) {
                const xy = h.poly.reduce((a, b) => [a[0] + b[0] / 6, a[1] + b[1] / 6], [0, 0]);
                drawEvent(t, xy[0], xy[1], r, p);
            }
        }
    // Precise clue pins are private. Display the destination through fog without
    // drawing hidden terrain or revealing any other events.
    for(const h of activeHints(g,p).filter(h=>h.quality===2&&h.target)){
      const t=tileAt(g,h.target);if(!t||p.seen.has(t.id))continue;
      const {x,y}=screen(t);if(x<0||x>W||y<0||y>H)continue;
      polygon(ctx,hex(x,y-10*zoom,r),'#ddac4025','#ffdb78',Math.max(2,2*zoom));
      textCanvas(ctx,h.kind==='fragment'?'碎片':h.kind==='altar'?'祭壇':'大門',x,y-10*zoom,Math.max(11,14*zoom),'#ffe6a2');
    }
    for (const q of g.players.filter(q => q.i === 0 || (!q.sleepUntil && q.pos && (carrying(q) || visible(g, p, q.pos))))) {
        const t = tileAt(g, q.pos), s = screen(t), rr = S * zoom;
        let x = s.x, y = s.y;
        if(q.i===0&&pendingStep191){const dest=tileAt(g,pendingStep191.to);if(dest){const b=screen(dest),f=clamp((Date.now()-pendingStep191.start)/190,0,1);x=s.x+(b.x-s.x)*f;y=s.y+(b.y-s.y)*f-Math.sin(f*Math.PI)*10*zoom;if(f<1)redraw();}}
        else if (q.i === 0 && pawnMotion && pawnMotion.to === q.pos) {
            const f = clamp((Date.now() - pawnMotion.start) / 260, 0, 1), a = screen(tileAt(g, pawnMotion.from));
            x = a.x + (s.x - a.x) * f;
            y = a.y + (s.y - a.y) * f - Math.sin(f * Math.PI) * 12 * zoom;
            if (f < 1)
                redraw();
            else
                pawnMotion = null;
        }
        if (x < -rr * 2 || x > W + rr * 2 || y < -rr * 3 || y > H + rr * 2)
            continue;
        const height = 10 * zoom;
        ellipse(ctx, x, y - height, rr * .63, rr * .17, '#1932446e');
        ellipse(ctx, x, y - height, rr * .57, rr * .13, PETS[q.pet].color + 'c7');
        const bounce = q.i === 0 && Date.now() < petPulseUntil ? Math.sin((petPulseUntil - Date.now()) / 85) * 4 * zoom : 0;
        if (carrying(q)) {
            ctx.save();
            ctx.shadowColor = '#ffdf76';
            ctx.shadowBlur = 20;
            ellipse(ctx, x, y - height, rr * .85, rr * .31, '#ffdb605c');
            ctx.restore();
            ellipse(ctx, x, y - height, rr * .72, rr * .2, '#ffe5a486');
        }
        picture(ctx, q.adultForm && adultLoaded[q.pet] ? 'adult-' + q.pet : q.pet, x - rr * 1.12, y - height - rr * 1.85 + bounce, rr * 2.24, rr * 1.88);
        if (bounce)
            redraw();
        if (q.i === 0) {
            pawnTouchRect = { x: x - rr * .83, y: y - height - rr * 1.6, w: rr * 1.66, h: rr * 1.4 };
            continue;
        }
        const label = q.name + (q.seal ? ' ✦ 聖印' : qualified(q) ? ' ✦ 3/3' : '') + (q.sleepUntil ? ' 💤' : '');
        ctx.font = '800 ' + Math.round(Math.max(10, 13 * zoom)) + 'px Arial, Noto Sans CJK TC, Noto Sans TC, sans-serif';
        const w = ctx.measureText(label).width + 12;
        ctx.fillStyle = '#223d49de';
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - height + rr * .12, w, 18, 7);
        ctx.fill();
        textCanvas(ctx, label, x, y - height + rr * .12 + 9, Math.max(10, 13 * zoom), '#fff9e8');
    }
    for (const h of activeHints(g, p).filter(h => h.quality === 2 && h.target)) {
        const t = tileAt(g, h.target);
        if (!t || p.visited.has(t.id))
            continue;
        const a = screen(t);
        if (a.x < 0 || a.x > W || a.y < 0 || a.y > H)
            continue;
        ctx.save();
        ctx.shadowColor = '#ffe39e';
        ctx.shadowBlur = 14;
        ellipse(ctx, a.x, a.y - 8, 10, 10, '#ffdd7690');
        ctx.restore();
        textCanvas(ctx, '◆', a.x, a.y - 8, 16, '#fff6d8');
    }
    drawMini();
}
function drawMini() { if (mini.clientWidth && mini.clientHeight) {
    const mw = Math.round(mini.clientWidth * D), mh = Math.round(mini.clientHeight * D);
    if (mini.width !== mw || mini.height !== mh) {
        mini.width = mw;
        mini.height = mh;
    }
} const w = mini.width / D, h = mini.height / D; if (!w || !h)
    return; const p = me(g), s = Math.min(w / (Math.sqrt(3) * S * (g.radius * 2 + 1.5)), h / (3 * S * ISO * (g.radius + 1))); mctx.setTransform(D, 0, 0, D, 0, 0); mctx.clearRect(0, 0, w, h); for (const t of g.tiles.filter(t => p.seen.has(t.id))) {
    const a = pos(t), x = w / 2 + a.x * s, y = h / 2 + a.y * s;
    polygon(mctx, hex(x, y, S * s * .91), '#e7eff4');
} for (const clue of activeHints(g, p).filter(h => h.quality === 2 && h.target)) {
    const t = tileAt(g, clue.target);
    if (t) {
        const a = pos(t);
        ellipse(mctx, w / 2 + a.x * s, h / 2 + a.y * s, 3.8, 3.8, '#ffe295');
    }
} for (const q of g.players.filter(q => q.i === 0 || !q.sleepUntil && q.pos && (carrying(q) || visible(g, p, q.pos)))) {
    const a = pos(tileAt(g, q.pos));
    if (carrying(q))
        ellipse(mctx, w / 2 + a.x * s, h / 2 + a.y * s, 6, 6, '#fff3a5');
    ellipse(mctx, w / 2 + a.x * s, h / 2 + a.y * s, 3.3, 3.3, q.i === 0 ? '#ffd26f' : PETS[q.pet].color);
} }
function redraw() { if (sceneLoading || needsDraw)
    return; needsDraw = true; requestAnimationFrame(drawWorld); }
function zoomAt(f, x, y) { const c = mapCenter(); x = x ?? c.x; y = y ?? c.y; const old = zoom, z = clamp(zoom * f, .38, 2.1); const wx = camera.x + (x - c.x) / old, wy = camera.y + (y - c.y) / old; camera.x = wx - (x - c.x) / z; camera.y = wy - (y - c.y) / z; zoom = z; redraw(); }
function clickMap(x, y) { if (remoteBusy || countdownActive || modalName || g.battle || diceBusy)
    return; const h = [...hit].reverse().find(t => pointIn(x, y, t.poly)); if (!h)
    return; const p = me(g), t = h.tile; if (g.actor === 0 && canStep(g, t.id)) {
    closeCard();
    const from = p.pos;
    step(g, t.id);
    if (p.pos !== from) {
        playSound('click');
    }
    if (p.pos !== from)
        pawnMotion = { from, to: p.pos, start: Date.now() };
    focusMe();
    render();
    schedule();
    return;
} $('tileHint').textContent = p.seen.has(t.id) ? TERRAIN[t.terrain].name + ' · ' + TERRAIN[t.terrain].cost + '探索力 · ' + (visible(g, p, t.id) ? (usableSite(g, p, t) ? EVENTS[t.event][0] : '已探索／無事件') : '已探索地區') : '尚未浮現'; }
world.addEventListener('pointerdown', e => { const pt = mapPoint(e); if (pawnTouchRect && !modalName && !g.battle && !diceBusy && pt.x >= pawnTouchRect.x && pt.x <= pawnTouchRect.x + pawnTouchRect.w && pt.y >= pawnTouchRect.y && pt.y <= pawnTouchRect.y + pawnTouchRect.h) {
    petTouch = e.pointerId;
    world.setPointerCapture?.(e.pointerId);
    petReact('pat');
    return;
} world.setPointerCapture?.(e.pointerId); pointers.set(e.pointerId, { x: pt.x, y: pt.y }); if (pointers.size === 1)
    drag = { id: e.pointerId, x: pt.x, y: pt.y, cx: camera.x, cy: camera.y, moved: false }; if (pointers.size === 2) {
    const a = [...pointers.values()];
    pinch = { dist: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) };
    if (drag)
        drag.moved = true;
} });
world.addEventListener('pointermove', e => { const pt = mapPoint(e); if (petTouch === e.pointerId) {
    petReact('pat');
    return;
} if (!pointers.has(e.pointerId))
    return; pointers.set(e.pointerId, { x: pt.x, y: pt.y }); if (pointers.size === 2 && pinch) {
    const a = [...pointers.values()], d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
    if (d > 5 && pinch.dist > 5)
        zoomAt(d / pinch.dist, (a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2);
    pinch.dist = d;
    return;
} if (drag && drag.id === e.pointerId) {
    const dx = pt.x - drag.x, dy = pt.y - drag.y;
    if (Math.hypot(dx, dy) > 5)
        drag.moved = true;
    if (drag.moved) {
        camera.x = drag.cx - dx / zoom;
        camera.y = drag.cy - dy / zoom;
        redraw();
    }
} });
function pointerEnd(e) { const pt = mapPoint(e); if (petTouch === e.pointerId) {
    petTouch = null;
    return;
} pointers.delete(e.pointerId); pinch = null; if (drag?.id === e.pointerId) {
    if (!drag.moved && e.type === 'pointerup')
        clickMap(pt.x, pt.y);
    drag = null;
} if (!pointers.size)
    drag = null; }
world.addEventListener('pointerup', pointerEnd);
world.addEventListener('pointercancel', pointerEnd);
world.addEventListener('wheel', e => { const pt = mapPoint(e); e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.12 : .89, pt.x, pt.y); }, { passive: false });
$('zoomIn').onclick = () => zoomAt(1.2);
$('zoomOut').onclick = () => zoomAt(.83);
$('focus').onclick = focusMe;
mini.onclick = focusMe;
const PET_TALK = {snow:{pat:['雪花輕輕落在手心。','好溫暖呀。'],talk:['霜痕會帶我們找到答案。','一起走吧，旅人。']},
    fox: { pat: ['嗚～再摸一下嘛！', '尾巴搖搖～好舒服。', '有你在，就不著急。'], talk: ['幻力正在慢慢聚集呢。', '雪林好漂亮呀！', '我們一起加油。'] },
    cat: { pat: ['呼嚕嚕……', '喵嗚～再摸摸耳朵！', '貓貓很喜歡你喵！'], talk: ['小心前面的魔物喵！', '慢慢玩喵～', '貓貓陪著你。'] },
    slime: { pat: ['噗嚕～軟綿綿！', '嘿嘿，再摸一下！', '被摸摸好開心嚕～'], talk: ['亮晶晶的！', '露姆可以幫忙複製卡牌。', '一起去尋寶嚕～'] },
    rabbit: { pat: ['感測器偵測到溫柔～', '耳朵的電量充滿了！', '叮♪ 摸摸收到。'], talk: ['節能還是超頻？交給你決定。', '掃描完成，繼續旅行吧。', '月兔陪伴程式啟動！'] },
    deer: { pat: ['森林也感受到你的溫柔。', '輕一點，翡翠很喜歡。', '願微光伴你。'], talk: ['選擇今日的森林誓約吧。', '聽見雪林的低語了嗎？', '我會守護這片森林。'] }
};
function petReact(kind = 'pat', inside = false) {
    if (kind === 'pat')
        playSound('pet');
    if (countdownActive || (!inside && (modalName || diceBusy || g.finished)))
        return;
    if (Date.now() - petLast < 650)
        return;
    petLast = Date.now();
    const p = me(g), pool = (PET_TALK[p.pet]?.[kind]||PET_TALK[p.pet]?.talk||PET_TALK.slime[kind]), other = pool.filter(t => t !== petLineLast), line = other[Math.floor(Math.random() * other.length)] || pool[0];
    petLineLast = line;
    if (inside) {
        $('socialLine').textContent = (kind === 'pat' ? '♥ ' : '') + line;
        const im = $('socialPet');
        im.classList.remove('petWiggle');
        void im.offsetHeight;
        im.classList.add('petWiggle');
        return;
    }
    petPulseUntil = Date.now() + 500;
    const el = $('petSpeech'), rect = humanBattle() ? document.querySelector('.petTarget')?.getBoundingClientRect() : pawnTouchRect;
    let x = rect ? (rect.x ?? rect.left) + (rect.width ?? rect.w) / 2 : W * .25, y = rect ? (rect.y ?? rect.top) - 8 : H * .35;
    if (humanBattle() && rect && window.FCLandscape) {
        const pt = window.FCLandscape.point(rect.left + rect.width / 2, rect.top + rect.height / 2, world);
        x = pt.x;
        y = pt.y - 35;
    }
    if (!Number.isFinite(x))
        x = rect.x + rect.w / 2;
    if (!Number.isFinite(y))
        y = H * .35;
    el.textContent = (kind === 'pat' ? '♥ ' : '') + line;
    el.style.left = clamp(x, 95, Math.max(95, W - 95)) + 'px';
    el.style.top = clamp(y - 40, 80, H - 140) + 'px';
    el.hidden = false;
    clearTimeout(petSpeechTimer);
    petSpeechTimer = setTimeout(() => el.hidden = true, 3000);
    const im = document.querySelector('.petTarget');
    if (humanBattle() && im) {
        im.classList.remove('petWiggle');
        void im.offsetHeight;
        im.classList.add('petWiggle');
    }
    redraw();
}
for (const id of ['fighterA', 'fighterB']) {
    $(id).addEventListener('pointerdown', e => { if (e.target.classList.contains('petTarget')) {
        petTouch = e.pointerId;
        petReact('pat');
        e.target.setPointerCapture?.(e.pointerId);
    } });
    $(id).addEventListener('pointermove', e => { if (petTouch === e.pointerId)
        petReact('pat'); });
    $(id).addEventListener('pointerup', e => { if (petTouch === e.pointerId)
        petTouch = null; });
    $(id).addEventListener('pointercancel', () => petTouch = null);
}
function meter(p, k) { const max = k === 'hp' ? p.maxHp : p.maxMp, value = k === 'hp' ? p.hp : p.mp; return '<span class="meter"><span class="' + k + '" style="width:' + clamp(value / max * 100, 0, 100) + '%"></span><b>' + iconImg('stat-' + k, k === 'hp' ? '生命' : '魔力', 'meterIcon') + ' ' + value + '/' + max + '</b></span>'; }
const humanBattle = () => !!g.battle?.fighters.some(x => !x.npc && x.i === 0), myBattleTurn = () => humanBattle() && battleActor(g) === me(g);
const canPrepare = () => !remoteBusy && !countdownActive && !diceBusy && !g.finished && !modalName && (myBattleTurn() || !g.battle && g.actor === 0 && ['roll', 'move'].includes(g.phase));
function closeCard() { selected = null; hovered = null; $('cardDetail').hidden = true; for (const b of $('hand').querySelectorAll('.cardBtn'))
    b.classList.remove('raised', 'selected', 'match'); }
function handLayout(n,w,h,desktop=desktop190){
 const rails=layoutRails(w,h,desktop),left=rails.left+12,right=rails.right+12,available=Math.max(64,w-left-right);
 // Desktop uses larger intact cards and more spacing, while limiting excess overlap in smaller windows.
 const desired=desktop?clamp(Math.round(h*.255),136,226):h<=390?clamp(Math.round(h*.25),h<=275?64:76,100):clamp(Math.round(h*.255),90,168);
 const height=desktop&&n>1?Math.min(desired,Math.max(126,Math.floor((available-7*(n-1))/(n*.63)*1.13))):desired;
 const width=Math.round(height*.63),peek=Math.round(height*(desktop?.84:.8)),gap=desktop?9:6;
 const stride=n>1?Math.max(0,Math.min(width+gap,(available-width)/(n-1))):0;
 const total=n?width+stride*(n-1):0,anchor=Math.max(0,(available-total)/2);
 return {height,width,peek,stride,anchor};
}
function handRender() {
    const p = me(g);
    if (!p.hand.includes(selected))
        selected = null;
    if (!p.hand.includes(hovered))
        hovered = null;
    const sig = session + '|' + p.pet + '|' + p.hand.map(c => [c.kind, c.lv, c.copy, c.ids.join('.')].join(':')).join(',') + '|' + p.hand.indexOf(selected) + '|' + p.mp + '|' + myBattleTurn() + '|' + (g.battle ? g.battle.stage + JSON.stringify(g.battle.energy) : p.exploreEnergy) + '|' + p.deck.length + '|' + W + '|' + H + '|' + desktop190 + '|' + (trainingStep189(g)||'');
    if (sig === handSig) {
        if (selected)
            showCard(selected);
        return;
    }
    handSig = sig;
    const layout = handLayout(p.hand.length, W, H), root = document.documentElement.style;
    handPeek190=layout.peek;
    root.setProperty('--card-w', layout.width + 'px');
    root.setProperty('--card-h', layout.height + 'px');
    root.setProperty('--peek', layout.peek + 'px');
    root.setProperty('--card-hidden', (layout.height - layout.peek) + 'px');
    root.setProperty('--card-overlap190',(p.hand.length>1?Math.max(0,layout.width-layout.stride):0)+'px');
    $('hand').innerHTML = p.hand.map((c, i) => '<button class="cardBtn ' + (selected === c ? 'selected ' : '') + (same(selected, c) ? 'match ' : '') + (!canPlay(g, p, c) ? 'unusable ' : '') + (g.tutorial189&&(canPlay(g,p,c)||(trainingStep189(g)==='merge2'&&c.kind===g.tutorial189.actKind&&c.lv===1))?'lessonGlow ':'') + '" data-i="' + i + '" style="right:' + (layout.anchor + (desktop190?p.hand.length-1-i:i) * layout.stride) + 'px;z-index:' + (desktop190?i+1:p.hand.length-i) + ';background-image:url(' + cardArt(p, c) + ')" aria-label="' + esc(cardName(p, c) + '，' + cardDesc(p, c)) + '"><span class="cardCost ' + cardType(p, c) + '">' + iconImg(ICONS[cardType(p, c)], DICE_NAMES[cardType(p, c)], 'costIcon') + (c.kind === 7 ? ' <strong>免費</strong>' : ' <strong>' + cardCost(p, c) + '</strong><small>MP</small>') + '</span><span class="cardTier">' + (c.kind === 7 ? '覺醒' : '★'.repeat(c.lv)) + (c.copy ? '複' : '') + '</span><span class="cardLabel">' + esc(cardName(p, c)) + '</span><kbd class="cardKey190" aria-hidden="true">'+(i+1)+'</kbd></button>').join('');
    $('hand').querySelectorAll('.cardBtn').forEach(b => { const c = p.hand[+b.dataset.i]; b.onpointerenter = e => { if (e.pointerType === 'mouse' && !diceBusy) {
        hovered = c;
        b.classList.add('raised');
        showCard(c);
    } }; b.onpointerleave = e => { if (e.pointerType === 'mouse') {
        hovered = null;
        b.classList.remove('raised');
        if (selected)
            showCard(selected);
        else
            $('cardDetail').hidden = true;
    } }; b.onclick = () => { if (diceBusy)
        return; if (selected && same(selected, c) && canPrepare()) {
        const a = merge(g, p, selected, c);
        if (a) {
            selected = a;
            hovered = null;
            render();
            showCard(a);
            return;
        }
    } if (selected === c) {
        closeCard();
        return;
    } selected = c; hovered = null; handRender(); showCard(c); }; });
    $('handCount').textContent = '手牌 ' + p.hand.length + '/8';
    $('handCount').title = '手牌 ' + p.hand.length + '/8 · 牌庫 ' + p.deck.length + ' · 棄牌 ' + p.discard.length;
    if (selected)
        showCard(selected);
    else if (!hovered)
        $('cardDetail').hidden = true;
}
function showCard(c) {
    const p = me(g);
    if (!c || !p.hand.includes(c))
        return;
    $('cardDetail').hidden = false;
    $('previewArt').src = cardArt(p, c);
    $('previewName').textContent = cardName(p, c) + (c.kind === 7 ? ' · 覺醒' : ' · ' + c.lv + '階');
    $('previewDesc').textContent = cardDesc(p, c) + (c.kind === 7 ? '' : '｜消耗 ' + cardCost(p, c) + ' MP');
    const match = p.hand.find(b => same(c, b)), can = canPrepare()&&trainingMerge189(g,p,c,match), usable = canPlay(g, p, c);
    $('cardActions').innerHTML = '<button id="useCard" class="use" ' + (!usable ? 'disabled' : '') + '>' + (c.kind === 7 ? '免費覺醒' : g.battle ? '施放增益' : '使用行動卡') + '</button>' + (match ? '<button id="mergeCard" ' + (!can ? 'disabled' : '') + '>合成 ' + (c.lv + 1) + '階</button>' : '');
    if (p.pet === 'slime' || p.pet === 'cat') {
        $('cardActions').innerHTML += '<button id="useTrait" ' + (!canPrepare() || !canTrait(g, p, p.pet === 'slime' ? 'copy' : 'discard', c) ? 'disabled' : '') + '>' + (p.pet === 'slime' ? '複製這張' : '捨棄換牌') + '</button>';
        $('useTrait').onclick = () => { if (canPrepare() && traitAction(g, p, p.pet === 'slime' ? 'copy' : 'discard', c)) {
            closeCard();
            render();
            schedule();
        } };
    }
    const use = $('useCard'), fuse = $('mergeCard');
    if (use)
        use.onclick = () => { if (!diceBusy && cardPlay(g, p, c)) {
            closeCard();
            render();
            schedule();
        } };
    if (fuse)
        fuse.onclick = () => { if (canPrepare()) {
            const a = merge(g, p, c, match);
            if (a) {
                selected = a;
                hovered = null;
                render();
                showCard(a);
            }
        } };
}
$('closeCard').onclick = closeCard;
function fighterHtml(p, active) { return '<div class="fightStats"><b>' + (p.i === 0 && !p.npc ? '' : esc(p.name) + ' · ') + 'Lv.' + p.level + (active ? ' <span class="fightAct">行動中</span>' : '') + '</b><div class="meters" style="grid-template-columns:' + (p.npc ? '1fr' : '1fr 1fr') + '">' + meter(p, 'hp') + (p.npc ? '' : meter(p, 'mp')) + '</div><small class="battleAttributes">' + '<span>' + iconImg('stat-atk', '攻擊力') + ' 攻擊力 ' + p.atk + '</span><span>' + iconImg('stat-def', '防禦力') + ' 防禦力 ' + p.def + '</span>' + (p.awake ? ' ' + iconImg('stat-awake', '已覺醒') : '') + '</small></div><div class="base"></div><img class="fighterArt ' + (p.npc ? 'monsterArt' : p.i === 0 ? 'petTarget' : '') + '" src="' + (p.npc ? art(p.art) : petArt(p)) + '" alt="' + esc(p.name) + '">'; }
function energyLine(p) { const e = g.battle && g.battle.fighters.includes(p) ? g.battle.energy[g.battle.fighters.indexOf(p)] : { act: p.exploreEnergy }; return Object.keys(e).map(k => '<span class="energy ' + k + '" title="' + DICE_NAMES[k] + '能量 ' + e[k] + '/3" aria-label="' + DICE_NAMES[k] + '能量 ' + e[k] + '/3"><span class="energyLabel190">'+DICE_NAMES[k]+'</span>' + range(3).map(i => iconImg(ICONS[k], '', 'energyGem ' + (i < e[k] ? 'ready' : 'spent'))).join('') + '</span>').join(''); }
function battleRender() {
    const show = humanBattle();
    $('battleLayer').hidden = !show;
    world.style.opacity = show ? '0' : '1';
    world.style.pointerEvents = show ? 'none' : 'auto';
    document.body.classList.toggle('inBattle', show);
    $('mapTop').hidden = false;
    $('minimap').hidden = show;
    document.querySelector('.mapTools').hidden = show;
    $('tileHint').hidden = show;
    if (!show)
        return;
    const b = g.battle, a = b.fighters[0], q = b.fighters[1], p = battleActor(g);
    $('battleType').textContent = { pvp: '旅人遭遇戰', mob: '野生魔物', elite: '精英魔物', boss: '祕境首領', fragment: '碎片守衛', altar: '祭壇守護獸' }[b.type];
    $('initiative').textContent = '戰鬥第 ' + b.round + ' 輪';
    $('battleTurn').textContent = (p.i === 0 && !p.npc ? '你' : p.name) + '・' + (b.stage === 'attack' ? '攻擊' : '防禦');
    $('fighterA').innerHTML = fighterHtml(a, b.turn === 0);
    $('fighterB').innerHTML = fighterHtml(q, b.turn === 1);
    $('fighterA').classList.toggle('current', b.turn === 0);
    $('fighterB').classList.toggle('current', b.turn === 1);
    const k = b.stage === 'attack' ? 'atk' : 'def', max = rollMax(g, p, k);
    $('rollReadout').innerHTML = b.stage === 'defense' ? '<small>攻擊骰</small><b>' + b.attackRoll + '</b><small>等待防禦</small>' : b.lastDamage !== undefined ? '<small>傷害</small><b>' + b.lastDamage + '</b><small>' + b.attackRoll + ' − ' + b.defenseRoll + '</small>' : '<b>⚄</b><small>先攻</small>';
    $('fightLog').innerHTML = '<b>' + esc(b.last || '先攻：' + b.fighters[b.first].name) + '</b><small>' + (b.stage === 'attack' ? '攻擊骰 1–' + max + '，骰後 +' + postRollBonus(g,p,k) : '敵方攻擊 ' + b.attackRoll + '；防禦骰 1–' + max + '，骰後 +' + postRollBonus(g,p,k)) + '</small>';
    if (b.effectId !== lastFx) {
        lastFx = b.effectId;
        const target = $(b.turn === 0 ? 'fighterB' : 'fighterA');
        target.classList.remove('battlePulse');
        void target.offsetHeight;
        target.classList.add('battlePulse');
    }
}
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
function dieFace(value, sides) { return sides === 6 ? '<span class="pipGrid">' + range(9).map(i => '<i class="' + ((PIPS[value] || []).includes(i) ? 'pipOn' : '') + '"></i>').join('') + '</span>' : '<strong>' + value + '</strong>'; }
function setDiceFaces(sides, front) { const figures = sides === 6 ? [front, 7 - front, ...range(6).map(i => i + 1).filter(i => i !== front && i !== 7 - front)] : [front, ...range(5).map(() => 1 + Math.floor(Math.random() * sides))]; $('diceCube').innerHTML = figures.map((v, i) => '<span class="dieFace face' + i + '">' + dieFace(v, sides) + '</span>').join(''); }
function diceContext() { if (!trainingDice189(g)||remoteBusy || countdownActive || g.finished || modalName || me(g).sleepUntil)
    return null; if (myBattleTurn()) {
    const b = g.battle, k = b.stage === 'attack' ? 'atk' : 'def';
    return { kind: 'battle', stage: b.stage, battle: b, sides: rollMax(g, me(g), k), label: DICE_NAMES[k] + '骰' };
} if (!g.battle && g.actor === 0 && g.phase === 'roll')
    return { kind: 'move', sides: 6, label: '探索骰' }; return null; }
function renderDice() { if (diceBusy)
    return; const d = diceContext(), stage = $('diceStage'); stage.hidden = !d; document.body.classList.toggle('diceShown', !!d); stage.classList.remove('rolling', 'result'); stage.classList.toggle('moveMode', d?.kind === 'move'); if (!d)
    return; $('diceButton').disabled = false; $('diceButton').title = '點擊擲' + d.label; $('diceType').textContent = d.kind === 'move' ? '行動骰' : (d.stage === 'attack' ? '攻擊力 ' : '防禦力 ') + d.sides; $('dicePrompt').textContent = '點擊骰子'; setDiceFaces(d.sides, d.sides === 6 ? 5 : d.sides); }
function resetDice() { clearTimeout(diceTimer); diceTimer = null; diceBusy = false; $('diceStage').classList.remove('rolling', 'result', 'moveMode'); $('diceCube').classList.remove('tumbling'); $('diceStage').hidden = true; document.body.classList.remove('diceShown'); }
function tapDice() {
    if (online)
        return remoteDice();
    const d = diceContext();
    if (diceBusy || !d)
        return false;
    diceBusy = true;
    playSound('click');
    const token = session, stage = $('diceStage'), cube = $('diceCube');
    closeCard();
    $('diceButton').disabled = true;
    stage.classList.add('rolling');
    stage.classList.remove('result');
    $('dicePrompt').textContent = '擲骰中…';
    setDiceFaces(d.sides, d.sides === 6 ? 1 : 1 + Math.floor(Math.random() * d.sides));
    cube.classList.remove('tumbling');
    void cube.offsetHeight;
    cube.classList.add('tumbling');
    let value = 0;
        if (d.kind === 'move' && g.actor === 0 && g.phase === 'roll')
            value = rollMove(g);
        else if (d.kind === 'battle' && g.battle === d.battle && myBattleTurn() && g.battle.stage === d.stage) {
            if (battleAction(g, 'roll'))
                value = d.stage === 'attack' ? d.battle.attackRoll : d.battle.defenseRoll;
        }
    savePracticeNow();
    diceTimer = setTimeout(() => {
        if (token !== session)
            return;
        cube.classList.remove('tumbling');
        stage.classList.add('result');
        if (value > 0) {
            setDiceFaces(Math.max(d.sides,value), value);
            $('dicePrompt').textContent = g.tutorial189&&d.kind==='battle'?'骰面 '+(d.stage==='attack'?d.battle.rawAttack:d.battle.rawDefense)+' + 增益 '+(d.stage==='attack'?d.battle.attackBonus:d.battle.defenseBonus)+' = '+value:'結算 ' + value + ' 點';
        }
        else
            $('dicePrompt').textContent = '擲骰結束';
        diceTimer = setTimeout(() => { if (token !== session)
            return; resetDice(); render(); schedule(); }, 740);
    }, 720);
    return true;
}
$('diceButton').onclick = tapDice;
document.addEventListener('keydown',e=>{
 if(!desktop190||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.defaultPrevented||countdownActive||diceBusy||remoteBusy||g.finished||modalName||sceneLoading)return;
 if(e.target?.closest?.('input,textarea,select,[contenteditable=true]')||document.getElementById('fcTravelerPanel')&&!document.getElementById('fcTravelerPanel').hidden)return;
 const key=e.key.toLowerCase();
 if(key===' '&&diceContext()){e.preventDefault();tapDice();}
 else if(key==='e'){const b=$('passButton');if(b&&!b.disabled){e.preventDefault();b.click();}}
 else if(/^[1-8]$/.test(key)){const b=$('hand').querySelector('[data-i="'+(Number(key)-1)+'"]');if(b){e.preventDefault();b.click();}}
 else if(key==='f'&&!g.battle){e.preventDefault();focusMe();}
 else if(key==='escape'&&(selected||hovered)){e.preventDefault();closeCard();handSig='';handRender();}
});
function renderControls() {
    const p = me(g), control = $('controls');
    $('energyPips').innerHTML = energyLine(p);
    if (humanBattle()) {
        const b = g.battle, on = myBattleTurn();
        control.innerHTML = (on && b.stage === 'attack' && b.type === 'pvp' ? '<button id="fleeCombat" class="secondary">撤退</button>' : '');
        if ($('fleeCombat'))
            $('fleeCombat').onclick = () => { if (!diceBusy && myBattleTurn() && battleAction(g, 'flee')) {
                closeCard();
                render();
                schedule();
            } };
        return;
    }
    if (g.finished) {
        control.innerHTML = '<button id="viewResult" class="primary">查看結算</button>';
        $('viewResult').onclick = g.tutorialComplete?showTutorialComplete:showResult;
        return;
    }
    if (p.sleepUntil) {
        control.innerHTML = '<div class="stepCounter"><b>💤 ' + Math.min(3, Math.max(0, p.sleepUntil - g.round)) + '</b><small>至復甦</small></div><button disabled>沉睡中</button>';
        return;
    }
    if (g.actor !== 0) {
        control.innerHTML = '<button disabled>等待 ' + esc(actor(g).name) + ' 行動中</button>';
        return;
    }
    if (g.phase === 'roll') {
        control.innerHTML = '<button id="passButton" class="secondary" '+(!trainingEnd189(g)?'disabled':'')+'>結束回合</button>';
        $('passButton').onclick = () => { if (!diceBusy && advance(g)) {
            closeCard();
            render();
            schedule();
        } };
    }
    else if (g.phase === 'move') {
        control.innerHTML = '<button id="passButton" class="primary" '+(!trainingEnd189(g)?'disabled':'')+'>結束回合</button>';
        $('passButton').onclick = () => { if (!diceBusy && !countdownActive && advance(g)) {
            closeCard();
            render();
            schedule();
        } };
    }
    else
        control.innerHTML = '<button disabled>事件進行中</button>';
}
function notice() { if (g.noticeSeq === lastNotice)
    return; lastNotice = g.noticeSeq; $('toast').textContent = g.notice; $('toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2400); }
function paintPresence(){
 if(!online)return;
 for(const chip of $('order')?.querySelectorAll('[data-traveler]')||[]){
   const state=presence188[Number(chip.dataset.traveler)],small=chip.querySelector('small');if(!chip.classList.contains("fcDisconnected"))chip.dataset.status=small.textContent;
   if(state?.offline&&!g.players[Number(chip.dataset.traveler)]?.quitRank){small.textContent='斷線重連中';chip.classList.add('fcDisconnected');}else if(chip.classList.contains('fcDisconnected')){chip.classList.remove('fcDisconnected');small.textContent=chip.dataset.status||'等待中';}
 }
 const el=$('fcReconnect188');if(el)el.hidden=!connectionLost188;
}
function syncClock(room) {
    connectionLost188=false;
    if(Array.isArray(room?.presence))presence188=room.presence;
    paintPresence();
    if (!room)
        return;
    if (Number.isFinite(room.serverNow))
        serverOffset = room.serverNow - Date.now();
    if ('deadline' in room)
        remoteDeadline = Date.parse(room.deadline || '');
}
function renderTurnClock() {
    const el = $('turnClock');
    if (!el)
        return;
    if (g.finished || boot?.mode === 'tutorial') {
        el.hidden = true;
        return;
    }
    el.hidden = false;
    if (!online) {
        if (countdownActive) {
            el.textContent = '05:00';
            return;
        }
        const k = session + ':' + clockKey(g);
        if (k !== localClockKey) {
            localClockKey = k;
            localDeadline = Date.now() + TURN_LIMIT_MS;
        }
    }
    const active = online ? (g.battle ? (!battleActor(g)?.npc && battleActor(g)?.i === 0) : g.actor === 0 && g.phase !== 'busy') : !needsAI();
    const ms = online ? remoteDeadline - Date.now() - serverOffset : localDeadline - Date.now();
    const t = Number.isFinite(ms) ? Math.max(0, Math.min(300, Math.ceil(ms / 1000))) : null;
    el.textContent = t === null ? '--:--' : String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
    el.classList.toggle('urgent', t !== null && t <= 30 && active);
    el.classList.toggle('mine', active);
    el.title = active ? '你的行動時間' : '目前行動者剩餘時間';
    if (!online && active && t === 0 && !diceBusy && !countdownActive && !renderTurnClock.expiring) {
        renderTurnClock.expiring = true;
        if (modalName)
            closeModal();
        closeCard();
        if (expireTurn(g)) {
            localClockKey = null;
            render();
            schedule();
        }
        renderTurnClock.expiring = false;
    }
}

const travelerProfiles=new Map();
let travelerRefreshBusy=false, travelerRefreshAt=0;
const travelerFrameAssets=bridge?.travelerFrameAssets?.("electronicAvatar")||[];
const goddessFrameAssets=bridge?.travelerFrameAssets?.("goddessAvatar")||[];
function travelerAvatar(q,info){
 info=info||travelerProfiles.get(q.i);
 const src=info?.avatar ?? (q.i===0?boot?.avatar:null) ?? q.avatar;
 const valid=typeof src==='string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src);
 const frame=info?.frame ?? (q.i===0?boot?.frame:null);
 const master=/^mastery191-frame-(fox|cat|slime|rabbit|deer)$/.exec(frame||'');const assets=master?(bridge?.travelerFrameAssets?.(frame)||[]):frame==='electronicAvatar'?travelerFrameAssets:frame==='goddessAvatar'?goddessFrameAssets:frame==='xmasFrame'?(bridge?.travelerFrameAssets?.(frame)||[window.FCChristmasArt('frame.gif')]):[];const aPet=info?.avatarPet||(q.i===0?boot?.avatarPet:null)||q.avatarPet||q.pet;const fallbackArt=Object.hasOwn(PETS,aPet)?art(aPet):'';
 return '<span class="fcTravelerAvatar '+(assets.length?'fcTravelerEquipped '+(master?'fcMasterFrame191':frame==='electronicAvatar'?'fcElectronic':frame==='xmasFrame'?'fcXmasFrame':'fcGoddess'):'')+'"'+(master?' data-pet191="'+master[1]+'"':'')+'><span class="fcTravelerFace">'+(valid?'<img src="'+esc(src)+'" alt="個人頭像">':fallbackArt?'<img src="'+esc(fallbackArt)+'" alt="魔獸頭像">':'<span class="fcTravelerInitial" aria-hidden="true">'+esc((q.name||'旅').slice(0,1))+'</span>')+'</span>'+(assets.length?'<img class="fcTravelerArt" src="'+esc(assets[0])+'" alt="" aria-hidden="true">':'')+'</span>';
}
if(travelerFrameAssets.length>1)setInterval(()=>{const url=travelerFrameAssets[Math.floor(Date.now()/120)%travelerFrameAssets.length];for(const img of document.querySelectorAll('.fcElectronic .fcTravelerArt'))if(img.getAttribute('src')!==url)img.src=url;},120);
async function refreshTravelerProfiles(){
 if(!online||!bridge?.travelerInfo||travelerRefreshBusy||Date.now()-travelerRefreshAt<30000)return;
 travelerRefreshBusy=true;travelerRefreshAt=Date.now();
 try{await Promise.all(g.players.map(async q=>{try{const info=await bridge.travelerInfo(q.i);if(info)travelerProfiles.set(q.i,info);}catch{}}));
 for(const b of $('order').querySelectorAll('[data-traveler]')){const q=g.players.find(x=>x.i===Number(b.dataset.traveler));if(q){const old=b.querySelector('.fcTravelerAvatar');const html=travelerAvatar(q);if(old&&old.outerHTML!==html)old.outerHTML=html;}}
 }finally{travelerRefreshBusy=false;}
}
let travelerRequest=0;
async function showTraveler(i){
 const q=g.players.find(x=>x.i===i);if(!q)return;
 let panel=document.getElementById('fcTravelerPanel');if(!panel){panel=document.createElement('section');panel.id='fcTravelerPanel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','旅人資訊');document.body.append(panel);}
 const ticket=++travelerRequest;panel.hidden=false;
 const draw=(info,msg='')=>{if(ticket!==travelerRequest)return;const title=/^mastery191-title-(fox|cat|slime|rabbit|deer)$/.exec(info?.title||'');const titleText={fox:'暖焰同行',cat:'月影相伴',slime:'翡翠夢語',rabbit:'星電共鳴',deer:'森冠守誓'};const xt={xmasRank1:['title1.webp','雪宴冠冕'],xmasRank2:['title2.webp','霜華主廚'],xmasRank3:['title3.webp','暖雪名廚'],xmasRank4:['title4.webp','聖夜巧手'],xmasSnowTitle:['snow-title.webp','雪宴旅人']}[info?.title];const titleHTML=xt?'<span class="fcXBattleTitle" style="background-image:url('+window.FCChristmasArt(xt[0])+')">'+xt[1]+'</span>':title?'<span class="fcMasterTitle191" style="--title191:url(assets/mastery191/title-'+title[1]+'.png)">'+titleText[title[1]]+'</span>':'';const cpu=!online&&i!==0;const n=info?.matches,w=info?.wins;
 panel.innerHTML='<button type="button" class="fcTravelerClose" aria-label="關閉">×</button><header>'+travelerAvatar(q,info)+'<div><b>'+esc(cpu?'電腦旅人 '+i:info?.name||q.name||'旅人')+'</b>'+titleHTML+'<small>旅人 ID：'+esc(info?.travelerId||'—')+'</small><small>'+esc(cpu?'練習對手':info?.rank||'段位未取得')+'</small><small>本場魔獸：'+esc(PETS[q.pet]?.species||q.pet)+'</small></div></header><div class="fcTravelerStats"><span>總場次<b>'+esc(n??'—')+'</b></span><span>勝場<b>'+esc(w??'—')+'</b></span><span>勝率<b>'+(n!=null&&w!=null?(n?Math.round(w/n*100):0)+'%':'—')+'</b></span></div><b>愛用魔獸</b><div class="fcTravelerPets">'+(info?.favorites?.length?info.favorites.map(x=>'<div>'+esc(PETS[x.pet]?.species||x.pet)+' · '+esc(x.games)+' 場 · 熟練度 '+esc(x.mastery??'—')+'</div>').join(''):'<small>'+esc(cpu?'不計入正式排位':msg||'尚無可用紀錄')+'</small>')+'</div>';
 panel.querySelector('.fcTravelerClose').onclick=()=>{++travelerRequest;panel.hidden=true;};};
 draw(travelerProfiles.get(i)||(i===0?bridge?.localTraveler?.():null),'讀取中…');if(!online&&i!==0){draw(null);return;}
 try{const info=await bridge?.travelerInfo?.(i);if(info)travelerProfiles.set(i,info);draw(info,info?'':'無法取得資料');}catch(e){draw(travelerProfiles.get(i)||(i===0?bridge?.localTraveler?.():null),'資料讀取失敗，請稍後重試');}
}
$('order').addEventListener('click',e=>{const b=e.target.closest('[data-traveler]');if(b)showTraveler(Number(b.dataset.traveler));});

function render() {
    if(g.tutorial189?.step==="done"&&g.tutorialComplete&&!resultSent)bridge?.tutorialComplete?.();
    savePracticeNow();
    const p = me(g), turnPlayer = g.finished ? null : humanBattle() ? (battleActor(g).npc ? null : battleActor(g).i) : g.privateView ? g.publicActor ?? g.actor : g.actor;
    $('roundLabel').textContent = '第 ' + g.round + ' 大輪';
    renderTurnClock();
    const orderHTML = g.players.filter(q=>!g.tutorial189||q.i===0).map(q => '<button type="button" data-traveler="'+q.i+'" aria-label="查看旅人資訊：'+esc(q.name||"旅人")+'" class="orderChip fcTravelerChip '+(turnPlayer===q.i?'active':'')+'">'+travelerAvatar(q)+'<small>'+(q.quitRank?'已退出':g.finished?'結束':q.sleepUntil?'沉睡中':turnPlayer===q.i?'行動中':'等待中')+'</small><span class="fragCount">'+iconImg('ui-fragment','碎片')+(q.seal?'聖印':q.fragments.length)+'</span></button>').join('');
    if($('order').dataset.signature!==orderHTML){$('order').dataset.signature=orderHTML;$('order').innerHTML=orderHTML;}
    paintPresence();
    void refreshTravelerProfiles();
    $('fieldLabel').innerHTML = iconImg('ann-field', '', 'barIcon') + ' ' + esc(g.field ? g.field.name : '永夜無風');
    $('fieldLabel').title = g.field?.desc || '每5個完整大輪有新場地事件';
    $('publicFeed').innerHTML = iconImg(announcementArt(g.broadcasts[0]?.text || ''), '', 'barIcon') + ' <span>' + esc(g.broadcasts[0]?.text || '碎片尚未現世') + '</span>';
    $('publicFeed').classList.toggle('news', g.pubSeq !== lastPub);
    queueAnnouncements();
    renderClueDock(p);
    const hp = clamp(p.hp / p.maxHp * 100, 0, 100), mp = clamp(p.mp / p.maxMp * 100, 0, 100);
    $('self').innerHTML = '<img src="' + petArt(p) + '" alt="' + esc(p.name) + '"><svg class="arcs" viewBox="0 0 100 100" aria-hidden="true"><path class="track" d="M50 5 A45 45 0 0 1 50 95"/><path class="track inner" d="M50 15 A35 35 0 0 1 50 85"/><path class="hpArc" pathLength="100" stroke-dasharray="' + hp + ' 100" d="M50 5 A45 45 0 0 1 50 95"/><path class="mpArc" pathLength="100" stroke-dasharray="' + mp + ' 100" d="M50 15 A35 35 0 0 1 50 85"/></svg><span class="radialName">' + 'Lv.' + p.level + '</span><span class="hpText">' + iconImg('stat-hp', '生命') + p.hp + '</span><span class="mpText">' + iconImg('stat-mp', '魔力') + p.mp + '</span>';
    $('skills').title = PETS[p.pet].trait + ' · ' + REASONS[p.reason].skill + (p.reasonUsed ? '（已用）' : '（可用）');
    $('skills').innerHTML = reasonImg(p.reason);
    renderTraitDock(p);
    $('self').classList.toggle('awakened', p.awake);
    $('self').classList.toggle('turnActive', turnPlayer === 0);
    $('self').title = 'HP ' + p.hp + '/' + p.maxHp + ' · MP ' + p.mp + '/' + p.maxMp;
    $('moveOrb').innerHTML = iconImg('ui-move', '移動', 'orbArt') + '<b>' + (p.sleepUntil ? '–' : p.steps) + '</b>';
    $('moveOrb').title = '剩餘移動 ' + p.steps + '；請點擊中央骰子';
    $('relics').innerHTML = iconImg('ui-bag', '背包', 'orbArt') + '<b>' + (p.seal ? '聖印' : p.fragments.length + '/' + FRAGMENTS) + '</b>';
    $('relics').title = '背包：怪物戰利品、祭壇碎片與道具';
    $('coins').textContent = '🪙 ' + p.coins;
    $('tileHint').textContent = p.sleepUntil ? '沉睡中 · 安全復甦位置' : g.actor === 0 ? (g.phase === 'roll' ? '擲骰決定移動次數' : g.phase === 'move' ? '點相鄰地塊探索' : g.phase === 'event' && g.event?.type === 'offering' ? '供奉祭壇碎片' : '事件進行中') : '可拖曳、縮放地圖';
    battleRender();
    renderControls();
    handRender();
    renderDice();
    redraw();
    notice();
    tutorialHint();
    syncGameAudio();
    if (p.pendingLevels.length && !g.battle && g.phase !== 'event' && modalName !== 'level' && modalName !== 'event' && modalName !== 'surrender' && !g.finished) {
        showLevel();
        return;
    }
    if (g.phase === 'event' && g.actor === 0) {
        if (modalName !== 'surrender' && (modalName !== 'event' || eventShown !== g.event.type))
            showEvent();
    }
    else if (modalName === 'event')
        closeModal();
    if (modalName === 'surrender' && $('surrenderRank'))
        $('surrenderRank').textContent = '第' + g.players.filter(q => !q.quitRank).length + '名';
    if (g.finished && modalName !== 'result') {
        if(boot?.mode==='tutorial'&&g.tutorialComplete)showTutorialComplete();else showResult();
        if (!resultSent && bridge) {
            resultSent = true;
            bridge.finished?.(online ? null : matchAwards(g).find(x => x.seat === 0));
        }
    }
}
function openModal(name, html, closable = true) { if (countdownActive || diceBusy)
    return; modalName = name; $('modal').innerHTML = (closable ? '<button class="close" id="closeModal" aria-label="關閉">×</button>' : '') + html; $('modalBackdrop').hidden = false; const c = $('closeModal'); if (c)
    c.onclick = () => { closeModal(); schedule(); }; }
function closeModal() { modalName = null; $('modalBackdrop').hidden = true; if (!diceBusy)
    renderDice(); if(g.tutorial189)tutorialHint(); }
function choice(k, b, s, disabled = false) { return '<button class="choice" data-choice="' + k + '" ' + (disabled ? 'disabled' : '') + '>' + esc(b) + (s ? '<small>' + esc(s) + '</small>' : '') + '</button>'; }
let eventShown = null;
function showEvent() {
    eventShown = g.event.type;
    const p = me(g), t = tileAt(g, g.event.tile), ev = g.event.type;
    const names = EVENTS[ev];
    let desc = '', options = '', hero = '<div class="eventHero">' + iconImg(eventArt(ev, t), '', 'eventAsset') + '</div>';
    if (ev === 'special') {
        const e = g.event.special;
        hero = '<div class="eventHero">' + iconImg('site-special', '', 'eventAsset') + '</div>';
        desc = e.story;
        options = e.options.map((o, i) => choice(String(i), o.name, o.info, !effectAllowed(p, o.fx))).join('') + (!e.options.some(o => effectAllowed(p, o.fx)) ? choice('blocked', '結束事件', '目前沒有可支付的選項') : '');
    }
    else if (ev === 'offering') {
        desc = '守護獸已落敗。將三枚碎片供奉給祭壇，取回聖印。下一大輪才會在遠處出現終點大門。';
        options = choice('offer', '供奉三枚碎片', '獲得聖印，聖印持有者全圖發光');
    }
    else if (ev === 'gate') {
        desc = p.seal ? '聖印與大門共鳴。你已走完最後一段旅程！' : '大門仍拒絕你的魔力，必須持有祭壇聖印。';
        options = p.seal ? choice('enter', '踏入終點大門', '結束探索，取得勝利') : choice('inspect', '繼續探索', '擊敗聖印持有者可奪得聖印');
    }
    else if (ev === 'altar') {
        const m = makeMonster(g, p, 'altar', t);
        hero = '<div class="eventHero dualHero">' + iconImg('site-altar', '祭壇', 'eventAsset') + iconImg(m.art, m.name, 'eventAsset monsterPreview') + '</div>';
        desc = qualified(p) ? '碎片已集齊，擊敗祭壇守護獸（生命 ' + m.maxHp + '）才能供奉碎片。' : '發現隱藏祭壇！目前持有 ' + p.fragments.length + '/' + FRAGMENTS + ' 枚碎片；集齊後再回來。';
        options = choice('fight', '挑戰祭壇守護獸', '勝利後才可供奉碎片', !qualified(p));
    }
    else if (ev === 'fragment') {
        const m = makeMonster(g, p, 'fragment', t);
        hero = '<div class="eventHero dualHero">' + iconImg('ui-fragment', '碎片', 'eventAsset') + iconImg(m.art, m.name, 'eventAsset monsterPreview') + '</div>';
        desc = '此處藏著一枚獨一無二的祭壇碎片，由 ' + m.name + ' 看管。';
        options = choice('fight', '挑戰碎片守衛', '勝利取得祭壇碎片');
    }
    else if (['mob', 'elite', 'boss'].includes(ev)) {
        const m = makeMonster(g, p, ev, t);
        hero = '<div class="eventHero">' + iconImg(m.art, m.name, 'eventAsset monsterPreview') + '</div>';
        desc = m.name + ' · 生命 ' + m.maxHp + ' · 基礎攻擊 ' + m.atk;
        options = choice('fight', '挑戰', '進入卡牌戰鬥');
    }
    else if (ev === 'camp') {
        hero = '<div class="eventHero">' + iconImg('site-camp', '營地', 'eventAsset') + '</div>';
        desc = g.tutorial189?'森林女神：請親自選擇休憩或修習，這是探索事件的實際效果。':'雪林中的暖火營地。';
        options = choice('heal', '休憩', '回復45%生命及35%魔力') + choice('train', '修習', '獲6經驗，抽2張卡牌');
    }
    else if (ev === 'card') {
        desc = '魔獸在樹下發現飄落的魔法光點。';
        options = choice('draw', '收集光點', '抽3張卡牌') + choice('focus', '靜心', '恢復25魔力、抽1張牌');
    }
    else if (ev === 'relic') {
        hero = '<div class="eventHero">' + iconImg('site-relic', '神祕寶箱', 'eventAsset') + '</div>';
        desc = '古老寶箱散發著溫暖的光。';
        options = choice('inspect', '仔細鑑定', '消耗12魔力 · 安全獲1件戰利品', p.mp < 12) + choice('open', '直接開啟', '獲1件戰利品，可能受陷阱傷害');
    }
    else if (ev === 'shop') {
        hero = '<div class="eventHero">' + iconImg('site-shop', '旅人商店', 'eventAsset') + '</div>';
        desc = '目前擁有 ' + p.coins + ' 絨幣。';
        options = '<div class="fc178-supply-grid">'+Object.entries(SUPPLIES).map(([k,x])=>'<button class="choice fc178-item" data-choice="supply:'+k+'" '+(p.coins<x.price?'disabled':'')+'>'+supplyIcon(x.icon)+'<span><b>'+esc(x.name)+' · '+x.price+'絨幣</b><small>'+esc(x.desc)+'</small></span></button>').join('')+'</div>' + choice('cards', '魔法信封 · 25絨幣', '抽3張牌', p.coins < 25) + choice('clue', '祕境密報 · 25絨幣', canGetClue(g, p, 2) ? '提供一處碎片／祭壇／終點大門與你相隔的精確格數' : '已掌握全部可取得的距離密報', p.coins < 25 || !canGetClue(g, p, 2)) + choice('greet', '與店主聊聊天', '喝杯暖茶，免費回復3魔力');
    }
    else if (ev === 'trial') {
        desc = '你發現一道古老試煉，完成後獲得卡牌。';
        options = choice('focus', '注入魔力', '消耗15魔力，獲2張牌與4經驗', p.mp < 15) + choice('risk', '命運擲骰', '抽1張牌，低點可能損失生命');
    }
    else if (ev === 'portal') {
        desc = '閃爍的星門通往附近未知地塊。';
        options = choice('warp', '進入星門', '隨機傳送3～6格');
    }
    else {
        desc = '聖誕精靈留下了小小禮物。';
        options = choice('gift', '收下禮物', '25絨幣、15魔力') + choice('bless', '暖雪祝願', '20生命、抽2張牌');
    }
    openModal('event', '<h2>' + (ev === 'special' ? esc(g.event.special.name) : names[0]) + '</h2>' + hero + '<p>' + esc(desc) + '</p>' + options, false);
    $('modal').querySelectorAll('[data-choice]').forEach(b => b.onclick = () => { if (resolveEvent(g, b.dataset.choice)) {
        closeModal();
        focusMe();
        render();
        schedule();
    } });
}
function questProgress(name, v, max) { return '<div class="questRow"><b>' + name + '</b><span style="text-align:right;">' + Math.min(v, max) + ' / ' + max + '</span><div class="line"><i style="width:' + clamp(v / max * 100, 0, 100) + '%"></i></div></div>'; }
function traitMeter(p) { return { fox: '幻力 ' + p.stack + '/' + (p.awake ? 12 : 8), cat: '捨牌連鎖 ' + (p.catPlays % 2) + '/2', slime: '複製 ' + (p.copyUsed ? '已用' : '可用'), rabbit: '電能 ' + p.energy + '/' + (p.awake ? 10 : 6) + ' · ' + (p.mode === 'eco' ? '節能' : '超頻'), deer: '誓約 ' + VOWS[p.vow] + ' · ' + (p.vowDone ? '完成' : '待完成'), snow:p.snowClueRound===g.round?'霜痕・已找到線索':'霜痕 '+Math.min(p.snowRound===g.round?p.snowTrail||0:0,p.awake?2:3)+'/'+(p.awake?2:3) }[p.pet]; }
function renderTraitDock(p) { $('traitDock').innerHTML = '<button id="traitShortcut" title="' + esc(PETS[p.pet].trait) + '">' + iconImg('stat-awake', '') + '<span>' + esc(traitMeter(p)) + '</span></button><button id="reasonShortcut" ' + (p.reasonUsed ? 'disabled' : '') + ' title="' + esc(REASONS[p.reason].skill) + '">' + reasonImg(p.reason) + '<span>Lv.' + (p.reasonLevel || 0) + (p.reasonUsed ? ' · 已用' : '') + '</span></button>'; const aff=Object.entries(p.ailments||{}).filter(([k,v])=>v>=g.round).map(([k,v])=>AILMENTS[k]);if(aff.length){const x=document.createElement('button');x.textContent=aff.join('・');x.className='fc178-ailment';x.onclick=showRelics;$('traitDock').append(x);}$('traitShortcut').onclick = showSelf; $('reasonShortcut').onclick = showReason187; }
function clueDirection191(g,p,h){if(h.quality!==2||!h.target)return '';const t=tileAt(g,h.target),from=tileAt(g,p.pos);if(!t||!from)return '';if(t.id===from.id)return '就在此處';const a=pos(from),b=pos(t),angle=Math.atan2(b.y-a.y,b.x-a.x),labels=['東','東南','南','西南','西','西北','北','東北'];return labels[(Math.round(angle/(Math.PI/4))+8)%8]+'方';}
function renderClueDock(p) {
    const hs = activeHints(g, p), rows = hs.map((h, i) => { const m = measurement(g, p, h), v = m ? (m.lo === m.hi ? m.lo : m.lo + '–' + m.hi) : '？'; return '<div class="clueRow ' + (h.quality === 2 ? 'exact' : 'approx') + '"><span>' + iconImg(h.kind === 'gate' ? 'ann-gate' : h.kind === 'altar' ? 'site-altar' : 'ui-fragment', '') + ' ' + (h.kind === 'gate' ? '終點大門' : h.kind === 'altar' ? '祭壇' : '碎片 ' + (i + 1)) + (h.quality===2?' · '+clueDirection191(g,p,h):'') + '</span><b>' + v + '<small>格</small></b></div>'; }).join('');
    $('quest').innerHTML = '<div class="clueTitle">' + iconImg('ui-clue', '') + '<strong>線索簿</strong><span>' + hs.length + '</span></div>' + (hs.length ? '<div class="clueRows ' + (hs.length > 4 ? 'many' : '') + '">' + rows + '</div>' : '<div class="noClue">尚無有效線索</div>');
    $('quest').hidden = humanBattle();
    $('shardSupply').textContent = g.gateRound ? (g.round < g.gateRound ? '聖印已現 · 下輪開啟終點' : '終點大門已現世') : '未取得碎片 ' + (g.fragmentLeft ?? g.tiles.filter(t => t.event === 'fragment' && !t.claimed).length) + '/' + g.fragmentTotal;
}
function showQuest() {
    const p = me(g), hints = activeHints(g, p);
    const html = hints.map((h, i) => { const m = measurement(g, p, h); return '<div class="hintEntry ' + (h.quality === 2 ? 'precise' : '') + '"><b>' + iconImg('ui-clue', '') + ' ' + (h.quality === 2 ? '精確密報' : '約略線索') + ' · ' + (h.kind === 'gate' ? '終點大門' : h.kind === 'altar' ? '祭壇' : '碎片') + ' ' + (i + 1) + '</b><small>' + esc(h.source) + '</small><strong class="clueDistance">' + (m ? (m.lo === m.hi ? m.lo : m.lo + '–' + m.hi) : '？') + ' 格</strong><small>距離你目前所在位置'+(h.quality===2?' · '+esc(clueDirection191(g,p,h)):'')+'</small>'+(h.quality===2&&h.target?'<button class="choice" data-clue191="'+esc(h.target)+'">查看地圖位置</button>':'')+'</div>'; }).join('');
    openModal('quest', '<h2>' + iconImg('ui-clue', '') + ' 祕境線索簿</h2>' + questProgress(iconImg('ui-fragment', '') + ' 祭壇碎片', p.fragments.length, FRAGMENTS) + (html || '<p>尚無有效線索，探索事件或到商店購買密報。</p>') + '<p>移動後距離隨位置變化。初始旅記已有一條精確及一條約略線索；每3大輪與取得碎片後補充精確指引，只有自己看得到地圖標記。</p>');
    document.querySelectorAll('[data-clue191]').forEach(b=>b.onclick=()=>{const t=tileAt(g,b.dataset.clue191);if(!t)return;const point=pos(t);camera.x=point.x;camera.y=point.y;closeModal();redraw();});
}
function traitSummary(p) {
    return {
        fox: '幻力 ' + p.stack + '/' + (p.awake ? 12 : 8) + ' · 出牌累積，攻擊加成，怒焰消耗全部幻力。',
        cat: '捨牌連鎖 · 每2次出牌抽1張；每大輪可捨牌換牌、回魔 ' + (p.awake ? 12 : 6) + '。' + (p.manualUsed ? ' 已使用' : ' 可使用'),
        slime: '複製增幅 · 每大輪複製一張非覺醒牌，效果 ' + (p.awake ? '200%' : '150%') + '。' + (p.copyUsed ? ' 已使用' : ' 可使用'),
        rabbit: '電能 ' + p.energy + '/' + (p.awake ? 10 : 6) + ' · ' + (p.mode === 'eco' ? '節能模式：MP消耗−2，出牌積蓄電能。' : '超頻模式：出牌消耗電能，骰增益+2。'),
        snow:'雪徑尋蹤・視野 '+(p.awake?4:3)+' 格，每輪走過 '+(p.awake?2:3)+' 個首次到訪地塊可取得一條精確線索。'+(p.snowClueRound===g.round?'本輪已觸發。':'本輪尚未觸發。'),
        deer: '森林誓約・' + VOWS[p.vow] + (p.vowDone ? '（已達成）' : '（未達成）') + ' · ' + (p.deerForm === 'grove' ? '綠林形態：防禦+1' : '聖冠形態：攻擊+1') + '。豐饒完成事件獲幣，慈悲防禦或治癒恢復，榮耀攻擊牌強化。'
    }[p.pet];
}
function showReason187(){
 const p=me(g),r=REASONS[p.reason];if(!r||diceBusy||countdownActive)return;
 const why=g.tutorial189&&trainingStep189(g)!=='reason2'?'請先完成目前的實戰操作':p.reasonUsed?'本局已使用':!ownAction(g,p)?'請等待自己的行動輪':remoteBusy?'同步中':'';
 openModal('reason187','<h2>理由技能・'+esc(r.skill)+'</h2><p>'+esc(r.desc)+'</p><p>每局一次 · Lv.'+(p.reasonLevel||0)+'</p><button id="reason187Use" class="choice gold" '+(why?'disabled':'')+'>'+esc(why||'發動理由技能')+'</button>');
 const btn=$('reason187Use');if(btn)btn.onclick=()=>{if(useReason(g,p)){closeModal();render();schedule();}};
}
function showSelf() {
    const p = me(g), r = REASONS[p.reason];
    let traits = '';
    if (p.pet === 'rabbit')
        traits = '<button class="choice" id="switchMode" ' + (!canTrait(g, p, 'switch') || diceBusy ? 'disabled' : '') + '>切換' + (p.mode === 'eco' ? '超頻' : '節能') + '模式</button>';
    if (p.pet === 'deer')
        traits = '<button class="choice" id="switchForm" ' + (!canTrait(g, p, 'form') || diceBusy ? 'disabled' : '') + '>切換' + (p.deerForm === 'grove' ? '聖冠' : '綠林') + '形態</button><div class="vowButtons">' + Object.entries(VOWS).map(([k, n]) => '<button data-vow="' + k + '" ' + (!canTrait(g, p, 'vow', k) || diceBusy ? 'disabled' : '') + '>' + n + '</button>').join('') + '</div>';
    openModal('self', '<h2>' + PETS[p.pet].species + ' · ' + ROLES[p.pet] + '</h2><div class="eventHero petSocial"><img id="socialPet" src="' + petArt(p) + '" alt="魔獸"></div><div class="socialLine" id="socialLine">摸摸我，或者跟我聊聊天吧！</div><div class="socialActions"><button id="petPat">摸摸</button><button id="petTalk">聊天</button></div><div class="infoRow"><span>' + iconImg('stat-xp', '') + ' 等級／經驗</span><b>' + p.level + ' · ' + p.xp + '/' + (p.level * 18) + '</b></div><div class="infoRow"><span>' + iconImg('stat-hp', 'HP') + iconImg('stat-mp', 'MP') + '</span><b>' + p.hp + '/' + p.maxHp + ' · ' + p.mp + '/' + p.maxMp + '</b></div><div class="infoRow"><span>' + iconImg('stat-atk', '攻擊') + iconImg('stat-def', '防禦') + ' 攻擊力／防禦力</span><b>' + p.atk + ' / ' + p.def + '</b></div><h3>專屬機制・' + PETS[p.pet].trait + '</h3><p>' + traitSummary(p) + '</p>' + traits + '<h3>心契・' + r.name + '</h3><p>' + r.skill + ' · ' + r.desc + '（每局一次）</p><p>已點亮：' + (normalizeReasonNodes(p.reason, p.reasonNodes).map(id => REASON_NODE_NAMES[id]).join('、') || '尚未分配') + '</p><button id="reasonUse" class="choice gold" ' + (!ownAction(g, p) || p.reasonUsed || diceBusy || (g.tutorial189&&trainingStep189(g)!=='reason2') ? 'disabled' : '') + '>' + (p.reasonUsed ? '本局已使用' : r.skill + ' · 發動') + '</button><h3>' + iconImg('stat-awake', '') + ' ' + (p.awake ? '已覺醒' : p.awakeGranted ? '覺醒卡已入手' : 'Lv.5 獲得覺醒卡') + '</h3><p>' + PETS[p.pet].awake + '</p><p>永久增益：' + (p.levelBuffs.join('、') || '尚未獲得') + '</p>');
    $('petPat').onclick = () => petReact('pat', true);
    $('petTalk').onclick = () => petReact('talk', true);
    $('socialPet').onpointerdown = () => petReact('pat', true);
    $('reasonUse').onclick = () => { if (useReason(g, p)) {
        closeModal();
        render();
        schedule();
    } };
    if (p.pet === 'rabbit')
        $('switchMode').onclick = () => { if (traitAction(g, p, 'switch'))
            showSelf(); };
    if (p.pet === 'deer') {
        $('switchForm').onclick = () => { if (traitAction(g, p, 'form'))
            showSelf(); };
        $('modal').querySelectorAll('[data-vow]').forEach(x => x.onclick = () => { if (traitAction(g, p, 'vow', x.dataset.vow))
            showSelf(); });
    }
}
function showLevel() { const p = me(g); if (!p.pendingLevels.length)
    return; openModal('level', '<h2>' + iconImg('stat-xp', '') + ' 魔獸升級' + (p.awake ? '・覺醒' : '') + '</h2>' + (g.tutorial189?'<p>森林女神：你已取得第一枚祭壇碎片！請選一項永久增益。</p>':'<p>選擇一項永久增益。</p>') + p.pendingLevels[0].map(i => choice(String(i), LEVEL_BOONS[i].name, LEVEL_BOONS[i].desc)).join(''), false); $('modal').querySelectorAll('[data-choice]').forEach(b => b.onclick = () => { if (chooseLevel(g, p, +b.dataset.choice)) {
    closeModal();
    render();
    schedule();
} }); }
function supplyIcon(i){return '<span aria-hidden="true" class="fc178-sprite battle" style="--sx:'+((i%4)*100/3)+'%;--sy:'+(Math.floor(i/4)*50)+'%"></span>';}
function showRelics(){const p=me(g);openModal('relics','<h2>'+iconImg('ui-bag','')+' 旅人背包</h2>'+(p.seal?'<div class="sealNotice">祭壇聖印</div>':'')+'<h3>祭壇碎片 '+p.fragments.length+'/'+FRAGMENTS+'</h3><div class="fragmentSlots">'+range(FRAGMENTS).map(i=>'<span class="'+(i<p.fragments.length?'filled':'')+'">'+iconImg('ui-fragment','')+'</span>').join('')+'</div><h3>補給道具</h3><small>每大輪可使用1件補給，自己的探索或戰鬥行動時使用。</small><div class="fc178-supply-grid">'+Object.entries(SUPPLIES).filter(([k])=>p.items[k]>0).map(([k,x])=>'<button class="choice fc178-item" data-use-item="'+k+'" '+(!canUseItem(g,p,k)?'disabled':'')+'>'+supplyIcon(x.icon)+'<span><b>'+esc(x.name)+' ×'+p.items[k]+'</b><small>'+esc(x.desc)+'</small></span></button>').join('')+'</div><h3>負面狀態</h3><p>'+ (Object.entries(p.ailments||{}).filter(([k,v])=>v>=g.round).map(([k,v])=>AILMENTS[k]+' · 剩'+(v-g.round+1)+'輪').join('、')||'無')+'</p><h3>本局怪物戰利品 ×'+(p.loot||0)+'</h3><p>排位結算後入庫，可兌換心契點數；電腦練習不入庫。</p>'+'<p>局內絨幣 '+p.coins+'</p>');document.querySelectorAll('[data-use-item]').forEach(b=>b.onclick=()=>{if(online){closeModal();useItem(g,p,b.dataset.useItem);}else if(useItem(g,p,b.dataset.useItem)){render();showRelics();}});}
function showHistory() { openModal('history', '<h2>我的旅行紀錄</h2>' + g.logs.filter(x => x.mine).map(x => '<div class="log"><small>第' + x.r + '輪</small> ' + esc(x.text) + '</div>').join('')); }
function showTutorialComplete(){
 openModal("result",'<div class="tutTalk"><img src="assets/890b75928da028f2821f.webp" alt="森林女神"><div><small>森林女神 · 16 / 16</small><h2>實戰教學完成</h2><p>兩大輪操作皆已完成：移動、出牌、攻防骰、取得碎片、升級、合成、理由技能及營地。</p><p>正式探索中再收集至3枚祭壇碎片，挑戰守護獸、供奉碎片，取得聖印後尋找下一輪出現的終點大門。</p><button id="tutComplete188" class="choice gold">返回森林大廳</button></div></div>',false);
 $("tutComplete188").onclick=()=>bridge?.exit?.();
}
function showTutorialIntro(){
 openModal('tutorial','<div class="tutTalk"><img src="assets/890b75928da028f2821f.webp" alt="森林女神"><div><small>森林女神</small><h2>旅人的兩輪實戰</h2><p>我會陪你親自擲骰、探索、使用卡牌、擊敗碎片守衛。跟著發光的操作提示前進，沒有時間限制。</p><button class="choice gold" id="tutNext">開始實戰</button></div></div>',false);
 $('tutNext').onclick=()=>{bridge?.tutorialStarted?.();closeModal();render();schedule();};
}
function tutorialHint(){
 const el=$('tutorialHint');if(!el)return;
 const step=trainingStep189(g),lesson=LESSON189[step];
 el.hidden=!lesson||countdownActive||!!modalName||g.finished;
 if(!lesson||countdownActive||g.finished)return;
 const [n,msg]=lesson,label='森林女神 · '+n+'/16';
 if(!el.hidden){
  $('tileHint').hidden=true;
  el.innerHTML='<div class="lessonTop"><img src="assets/890b75928da028f2821f.webp" alt=""><b>'+label+'</b></div><div>'+esc(msg)+'</div>';
 }
 for(const id of ['diceButton','skills','reasonShortcut','passButton']){
  const e=$(id);if(e)e.classList.toggle('lessonGlow',(id==='diceButton'&&trainingDice189(g))||((id==='skills'||id==='reasonShortcut')&&step==='reason2')||(id==='passButton'&&trainingEnd189(g)));
 }
}
function showHelp() { openModal('help', '<h2>永夜探索手冊</h2><p><b>探索：</b>每大輪順序骰，輪到你擲移動骰。未知地塊浮起；點相鄰格前進。踏入尚未完成的事件地塊必須立即觸發事件：魔物直接開戰，其他事件必須選擇處理方式。碎片隱藏到踩中才揭露，集齊3枚後才生成祭壇；未集齊者無法看見或挑戰祭壇。左下角線索簿常駐顯示與目標相隔的格數，初始旅記提供約略距離；事件與商店才會提供精確位置。三枚碎片持有者會全圖發光。全圖公告碎片數。</p><p><b>戰鬥：</b>攻擊方可先配置攻擊牌、行動牌，再從最低1點至當前攻擊力擲骰；防禦方配置防禦牌、行動牌，從最低1點至當前防禦力擲骰。固定增益在骰後加入；傷害＝max(1,最終攻擊−最終防禦)。雙方各攻一次後算一個戰鬥輪，三種能量各恢復3格。擊敗小怪獲12經驗，精英20、碎片守衛24、首領36、旅人25；戰鬥也獲絨幣及怪物戰利品（排位結算入庫，電腦練習不入庫）。</p><p><b>卡牌：</b>出牌消耗MP及對應能量；1/2/3階消耗1/2/3格，同名同階兩張合成，最高3階。行動牌也可在探索使用，每大輪3格。新卡僅來自每大輪+1、事件及商店；上限8張。</p><p><b>成長：</b>50種特殊事件輪流抽取。每5大輪後更換全場效果。升級三選一永久增益，Lv.5 自動取得免費覺醒卡，使用後開啟專屬機制。勝利：集齊3枚碎片後尋找現世祭壇，打倒守護獸、供奉3枚碎片取得聖印。下一大輪遠方出現終點大門，持聖印抵達才獲勝；擊敗聖印持有者可搶走聖印。</p><p>所有模式均不使用語音播報。</p>'); }
function showExitConfirm() {
    if (!bridge)
        return;
    if (g.finished) {
        bridge.exit();
        return;
    }
    if (remoteBusy || diceBusy || countdownActive) {
        $('toast').textContent = '請稍候，正在同步行動';
        $('toast').classList.add('show');
        return;
    }
    if (!online) {
        if(g.tutorial189){openModal('tutorialExit','<h2>離開新手實戰？</h2><p>尚未完成的教學不會記錄通關，下次從第一輪開始。</p><button id="tutorialContinue189" class="choice gold">繼續實戰</button><button id="tutorialExit189" class="choice">返回大廳</button>',false);$('tutorialContinue189').onclick=()=>{closeModal();render();schedule();};$('tutorialExit189').onclick=()=>bridge.exit();return;}
        if(!savePracticeNow()){alert("未能保存對局，請確認裝置儲存空間。");return;}
        bridge.exit();
        return;
    }
    const rank = g.players.filter(q => !q.quitRank).length;
    openModal('surrender', '<h2>確定返回大廳？</h2><p>退出後將以目前最末位（<strong id="surrenderRank">第' + rank + '名</strong>）計算段位分、絨幣及已獲得的戰利品、熟練度。入場費不退還，且無法返回本場。</p><div class="exit-actions"><button id="cancelExit" class="choice">繼續探索</button><button id="confirmExit" class="choice exit-danger">確認退出</button></div><p id="exitFeedback" role="status"></p>', false);
    $('cancelExit').onclick = closeModal;
    $('confirmExit').onclick = async () => {
        if (remoteBusy)
            return;
        remoteBusy = true;
        $('confirmExit').disabled = true;
        $('cancelExit').disabled = true;
        $('exitFeedback').textContent = '正在向伺服器結算…';
        try {
            const res = await bridge.quit?.();
            if (!res?.ok || !(res.room?.selfQuit || res.room?.status === 'finished') || !res.room?.receipt)
                throw Error(res?.error || '尚未完成結算，請重試');
            bridge.exit(res.room.receipt);
        }
        catch (e) {
            remoteBusy = false;
            if ($('exitFeedback'))
                $('exitFeedback').textContent = String(e.message || '連線失敗，請重試');
            if ($('confirmExit'))
                $('confirmExit').disabled = false;
            if ($('cancelExit'))
                $('cancelExit').disabled = false;
        }
    };
}
function showSettings() { if (bridge) {
    const cfg = { music: .35, sfx: .65, pet: true, ...bridge.audioConfig?.() };
    openModal('settings', '<h2>祕境設定</h2><button class="choice" id="fcFull187">切換全螢幕</button><div class="gameAudioSettings"><label>背景音樂 <b id="gameMusicRead">' + Math.round(cfg.music * 100) + '%</b><input id="gameMusic" type="range" min="0" max="100" value="' + Math.round(cfg.music * 100) + '"></label><label>遊戲音效 <b id="gameSfxRead">' + Math.round(cfg.sfx * 100) + '%</b><input id="gameSfx" type="range" min="0" max="100" value="' + Math.round(cfg.sfx * 100) + '"></label><label><input id="gamePetSound" type="checkbox" ' + (cfg.pet ? 'checked' : '') + '> 摸摸聲</label></div><button class="choice" id="backHub">返回大廳</button>');
    $('fcFull187').onclick=()=>window.FCFull187?.();
    for (const [id, key] of [['gameMusic', 'music'], ['gameSfx', 'sfx']])
        $(id).oninput = e => { bridge.audioSet?.(key, +e.target.value / 100); $(id + 'Read').textContent = e.target.value + '%'; };
    $('gamePetSound').onchange = e => bridge.audioSet?.('pet', e.target.checked);
    $('backHub').onclick = showExitConfirm;
    return;
} openModal('settings', '<h2>旅程設定</h2><button class="choice" id="fcFull187">切換全螢幕</button><div class="field">人數<select id="setN"><option value="2" ' + (settingsN === 2 ? 'selected' : '') + '>雙人・331格</option><option value="3" ' + (settingsN === 3 ? 'selected' : '') + '>三人・469格</option></select></div><div class="field">魔獸<select id="setPet">' + Object.entries(PETS).filter(([k])=>k!=='snow'||boot?.pet==='snow').map(([k, p]) => '<option value="' + k + '" ' + (settingsPet === k ? 'selected' : '') + '>' + p.species + '</option>').join('') + '</select></div><div class="field">心契<select id="setReason">' + Object.entries(REASONS).map(([k, r]) => '<option value="' + k + '" ' + (settingsReason === k ? 'selected' : '') + '>' + r.name + '</option>').join('') + '</select></div><div class="field">背景<select id="setTheme"><option value="wood" ' + (theme === 'wood' ? 'selected' : '') + '>森林木樁（預設）</option><option value="snow" ' + (theme === 'snow' ? 'selected' : '') + '>暖雪森林</option></select></div><button id="newGame" class="choice gold">重新開始冒險<small>更換人數或魔獸會重開一場</small></button>'); $('fcFull187').onclick=()=>window.FCFull187?.(); $('setN').onchange = () => settingsN = +$('setN').value; $('setPet').onchange = () => settingsPet = $('setPet').value; $('setReason').onchange = () => settingsReason = $('setReason').value; $('setTheme').onchange = () => { theme = $('setTheme').value; setWallpaper(); }; $('newGame').onclick = () => reset(); }
function receiptHtml() { if (!online && g.finished && boot?.mode !== 'tutorial') {
    const a = matchAwards(g).find(x => x.seat === 0);
    return '<div class="receipt">熟練度 +' + (a?.mastery || 0) + ' · 人機練習</div>';
} const r = bridge?.receipt?.(); return r ? '<div class="receipt"><b>排位結算</b><p>段位 ' + (r.rank_delta >= 0 ? '+' : '') + r.rank_delta + ' · 入場 −' + r.fee + ' 絨幣</p><p>獲得 ' + r.gross + ' 絨幣（怪物額外 ' + r.extra + '）</p><p>戰利品 ' + r.materials + ' · 熟練度 ' + (r.mastery >= 0 ? '+' : '') + r.mastery + '</p></div>' : ''; }
function showResult() { if (!g.finished)
    return; const title = g.winByForfeit ? '最後留場・獲勝' : g.timeout ? '永夜封門・排名結算' : '終點大門已開啟'; openModal('result', '<h2>' + iconImg('ann-gate', '') + ' ' + title + '</h2><div class="eventHero">' + iconImg('ann-gate', '終點大門', 'eventAsset') + '</div><p>' + (g.winner !== null ? esc(g.players[g.winner].name) + (g.winByForfeit ? ' 為最後留場旅人，直接獲勝！' : ' 持聖印抵達終點，成為暖雪祕境的勝者！') : '45大輪後依碎片進度與等級排名；聖印計作3枚碎片。') + '</p>' + ranking(g).map(({ p, rank }) => '<div class="rankRow"><b>' + '<img class="rankMedal" src="assets/rank-' + rank + '.webp" alt="第' + rank + '名">' + '</b><img src="' + petArt(p) + '" alt=""><div><b>' + esc(p.name) + (p.i === 0 ? '（你）' : '') + '</b><small>' + (p.quitRank ? '已退出' : p.i === g.winner ? (g.winByForfeit ? '最後留場' : '開啟終點大門') : p.seal ? '持有聖印' : '本場碎片 ' + p.fragments.length + '/' + FRAGMENTS) + ' · Lv.' + p.level + '</small></div>'+(online&&p.i!==0&&/^\d{6}$/.test(p.travelerId||'')?'<button class="choice" data-result-friend="'+p.travelerId+'">加好友</button>':'')+'</div>').join('') + receiptHtml() + '<button id="again" class="choice gold">再一次探索</button>', false); $('again').textContent = bridge ? '返回大廳' : '再一次探索'; $('again').onclick = reset;document.querySelectorAll('[data-result-friend]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{await bridge?.sendFriend?.(b.dataset.resultFriend);b.textContent='已送出';}catch(e){b.textContent='重試';b.disabled=false;}}); }
$('publicFeed').onclick = () => openModal('public', '<h2>全圖公告</h2>' + g.broadcasts.map(x => '<div class="log">' + iconImg(announcementArt(x.text), '', 'historyIcon') + ' <small>第' + x.r + '輪</small> ' + esc(x.text) + '</div>').join(''));
$('fieldLabel').onclick = () => openModal('field', '<h2>場地事件</h2><p>' + esc(g.field ? g.field.name + '：' + g.field.desc : '第6大輪開始前，沒有特殊場地效果。') + '</p>');
$('self').onclick = showSelf;
$('skills').onclick = showReason187;
$('talkQuick').onclick = () => petReact('talk');
$('relics').onclick = showRelics;
$('help').onclick = showHelp;
$('history').onclick = showHistory;
$('settings').onclick = showSettings;
function reset() { if (bridge) {
    bridge.exit();
    return;
} session++; audioTrackState = null; countdownActive = true; clearTimeout(countdownTimer); resetDice(); clearTimeout(autoTimer); autoTimer = null; g = createGame(settingsN, settingsPet, Math.random, settingsReason); handSig = ''; pawnMotion = null; riseStarts = new Map(); raisedTiles = new Set(); lastNotice = 0; lastPub = 0; lastFx = -1; clearTimeout(annTimer); annTimer = null; annQueue = []; clearTimeout(petSpeechTimer); $('petSpeech').hidden = true; petTouch = null; petLast = 0; petLineLast = ''; $('announcement').hidden = true; closeModal(); closeCard(); zoom = fitMapZoom(); focusMe(); render(); startCountdown(); }
function needsAI() { if (g.finished)
    return false; if (g.battle) {
    const p = battleActor(g);
    return p.npc || p.i !== 0 || expiredSeat(g, p);
} return g.actor !== 0 || expiredSeat(g, actor(g)); }
function schedule() { if (online)
    return; if (countdownActive || diceBusy || autoTimer !== null || !needsAI() || modalName)
    return; const token = session; autoTimer = setTimeout(() => { autoTimer = null; if (token !== session || countdownActive || modalName || g.finished || diceBusy)
    return; if (expiredSeat(g, clockActor(g))) {
    expireTurn(g);
}
else if (g.battle) {
    if (humanBattle()) {
        aiBattle(g);
    }
    else {
        for (let i = 0; i < 8 && g.battle && !humanBattle(); i++)
            aiBattle(g);
    }
}
else
    aiStep(g); render(); schedule(); }, humanBattle() ? 650 : g.actor === 0 ? 250 : 100); }
let viewportResizePending=false;
function scheduleViewportResize(){if(viewportResizePending)return;viewportResizePending=true;requestAnimationFrame(()=>{viewportResizePending=false;if(sceneLoading)return;sizeCanvas();handRender();});}
for(const event of ['resize','fc-viewportchange','orientationchange','fullscreenchange'])window.addEventListener(event,scheduleViewportResize);
window.visualViewport?.addEventListener('resize',scheduleViewportResize);
if(typeof ResizeObserver==='function'){const viewportResizeObserver=new ResizeObserver(scheduleViewportResize);viewportResizeObserver.observe(world);}
function startCountdown() {
    clearTimeout(countdownTimer);
    countdownActive = true;
    const token = session, el = $('startCountdown'), num = $('countdownNumber');
    let n = 3;
    el.hidden = false;
    el.classList.remove('begin');
    document.body.classList.add('starting');
    for (const child of Array.from($('app').children || [])) {
        if (child !== el)
            child.inert = true;
    }
    function frame() {
        if (token !== session)
            return;
        num.textContent = n > 0 ? String(n) : '啟程';
        playSound(n > 0 ? 'click' : 'blue');
        el.classList.toggle('begin', n === 0);
        $('countdownCaption').textContent = n > 0 ? '永夜祕境' : '暖雪之約';
        num.classList.remove('countPulse');
        void num.offsetHeight;
        num.classList.add('countPulse');
        if (n > 0) {
            n--;
            countdownTimer = setTimeout(frame, 1000);
        }
        else {
            countdownTimer = setTimeout(() => { if (token !== session)
                return; countdownActive = false; countdownTimer = null; el.hidden = true; document.body.classList.remove('starting'); for (const child of Array.from($('app').children || [])) {
                if (child !== el)
                    child.inert = false;
            } render(); schedule(); if (boot?.mode === 'tutorial')
                showTutorialIntro(); }, 540);
        }
    }
    frame();
}
function playSound(k) { try {
    bridge?.sound?.(k);
}
catch { } }
let audioPhase = null, audioTrackState = null;
function syncGameAudio() {
    const scene = humanBattle() ? 'battle' : 'explore';
    if (scene !== audioPhase) {
        audioPhase = scene;
        try {
            bridge?.scene?.(scene);
        }
        catch { }
    }
    const p = me(g), next = { hand: p.hand.length, cards: p.hand.map(c => c.ids?.join('-') + ':' + c.lv + ':' + c.copy).join(','), pub: g.pubSeq, finish: g.finished, battleRound: g.battle?.effectId ?? -1, hp: p.hp, turn: g.turnSerial };
    const a = audioTrackState;
    audioTrackState = next;
    if (countdownActive || !a)
        return;
    if (next.finish && !a.finish) {
        playSound('win');
        return;
    }
    if (next.pub !== a.pub) {
        playSound('gold');
    }
    else if (next.hand > a.hand)
        playSound('draw');
    else if (next.cards !== a.cards)
        playSound('play');
    else if (next.battleRound !== a.battleRound && next.battleRound >= 0)
        playSound('play');
    else if (next.turn !== a.turn && g.actor === 0)
        playSound('click');
}
function applyRemote(room) {
    if (room?.selfQuit) {
        if (room.receipt)
            bridge?.exit?.(room.receipt);
        return;
    }
    if (!room?.game || Number(room.revision) < remoteRev)
        return;
    syncClock(room);
    if (Number(room.revision) === remoteRev)
        return;
    const old = me(g).pos;
    remoteRev = Number(room.revision);
    g = restoreGame(room.game);
    handSig = '';
    if (modalName === 'event' || modalName === 'level' || modalName === 'result')
        closeModal();
    closeCard();
    if (old !== me(g).pos) {
        pawnMotion = pendingStep191?.to===me(g).pos?null:{ from: old, to: me(g).pos, start: Date.now() };
        focusMe();
    }
    render();
}
async function remoteSend(op, payload = {}) {
    if (!online || remoteBusy || countdownActive || g.finished)
        return false;
    remoteBusy = true;
    if(op==='move'&&g.actor===0&&canStep(g,payload.tile)){pendingStep191={to:payload.tile,start:Date.now()};playSound('click');redraw();}
    document.body.classList.add('fcSync191');
    try {
        const res = await bridge.action(remoteRev, op, payload);
        remoteBusy = false;
        if (res.room)
            applyRemote(res.room);
        pendingStep191=null;redraw();document.body.classList.remove('fcSync191');
        if (!res.ok) {
            $('toast').textContent = res.error || '行動未完成';
            $('toast').classList.add('show');
            return false;
        }
        if (['event', 'reason', 'trait', 'item', 'pass'].includes(op))
            playSound(['reason', 'trait'].includes(op) ? 'play' : 'click');
        if (op === 'reason' && ['self','reason187'].includes(modalName))
            closeModal();
        if (op === 'trait' && modalName === 'self')
            showSelf();
        return true;
    }
    catch (e) {
        remoteBusy = false;pendingStep191=null;redraw();document.body.classList.remove('fcSync191');
        $('toast').textContent = '同步失敗，請重試';
        $('toast').classList.add('show');
        render();
        return false;
    }
}
async function remoteDice() {
    const d = diceContext();
    if (diceBusy || !d || remoteBusy)
        return false;
    remoteBusy = true;
    diceBusy = true;
    const stage = $('diceStage'), cube = $('diceCube');
    closeCard();
    $('diceButton').disabled = true;
    stage.classList.add('rolling');
    $('dicePrompt').textContent = '擲骰中…';
    cube.classList.add('tumbling');
    playSound('click');
    const rollStart=Date.now();
    try {
        const res = await bridge.action(remoteRev, d.kind === 'move' ? 'roll' : 'battle', d.kind === 'move' ? {} : { action: 'roll' });
        await new Promise(r => setTimeout(r,Math.max(0,250-(Date.now()-rollStart))));
        cube.classList.remove('tumbling');
        stage.classList.add('result');
        if (res.ok && Number.isFinite(res.value)) {
            setDiceFaces(Math.max(d.sides,res.value), res.value);
            $('dicePrompt').textContent = '結算 ' + res.value + ' 點';
        }
        else
            $('dicePrompt').textContent = res.error || '同步中';
        await new Promise(r => setTimeout(r,160));
        resetDice();
        remoteBusy = false;
        if (res.room)
            applyRemote(res.room);
        render();
    }
    catch (e) {
        resetDice();
        remoteBusy = false;
        render();
    }
    return true;
}
if (online) {
    const orig = { step, advance, resolveEvent, merge, cardPlay, battleAction, useReason, traitAction, useItem, chooseLevel, openGate };
    step = (g, k) => { remoteSend('move', { tile: k }); return false; };
    advance = g => { remoteSend('pass'); return false; };
    resolveEvent = (g, choice) => { remoteSend('event', { choice }); return false; };
    merge = (g, p, a, b) => { remoteSend('merge', { a: p.hand.indexOf(a), b: p.hand.indexOf(b) }); return false; };
    cardPlay = (g, p, c) => { remoteSend('play', { card: p.hand.indexOf(c) }); return false; };
    battleAction = (g, action) => { remoteSend('battle', { action }); return false; };
    useReason = (g, p) => { remoteSend('reason'); return false; };
    traitAction = (g, p, key, c) => { remoteSend('trait', { key, card: p.hand.indexOf(c), vow: typeof c === 'string' ? c : null }); return false; };
    useItem = (g, p, id) => { remoteSend('item',{key:id}); return false; };
    chooseLevel = (g, p, index) => { remoteSend('level', { index }); return false; };
    openGate = g => { remoteSend('gate'); return false; };
    let viewPending=false;
    const poll=async()=>{if(viewPending||g.finished||remoteBusy)return;viewPending=true;
      try{const r=await bridge.view(remoteRev);if(!r?.ok)throw Error(r?.error||"同步失敗");if(!remoteBusy&&!diceBusy&&!sceneLoading){if(r.room)applyRemote(r.room);else if(r.unchanged)syncClock(r);}else if(r.room?.selfQuit&&r.room.receipt)bridge.exit(r.room.receipt);}
      catch{connectionLost188=true;paintPresence();}finally{viewPending=false;}
    };
    remoteTimer=setInterval(poll,1100);
    window.addEventListener("online",poll);window.addEventListener("focus",poll);

}
// Load only the assets required by this scene, not every deck, relic and adult form.
setInterval(renderTurnClock, 250);
function initialSceneAssets181(){
    const tasks=new Map(), add=(key,url=ART[key])=>{if(url)tasks.set(key,url);};
    add('terrain');
    add('wallpaper',theme==='mastery'?(boot?.tableArt||woodWallpaper):theme==='rabbit'?(boot?.tableArt||rabbitWallpaper||woodWallpaper):theme==='goddess'?(boot?.tableArt||ART['bg-goddess']||woodWallpaper):woodWallpaper);
    for(const key of Object.keys(ART))if(/^(en-|stat-|ui-|ann-|site-)/.test(key))add(key);
    for(const player of g.players){
        add(player.pet);if(player.avatarPet)add(player.avatarPet);
        if(player.adultForm&&ADULTS[player.pet])add('adult-'+player.pet,ADULTS[player.pet]);
    }
    const p=me(g);
    for(const c of p.hand||[])add(p.pet+'-'+c.kind);
    add('reason-'+p.reason,reasonArt(p.reason));
    if(g.battle){for(const f of g.battle.fighters||[]){if(f.art)add(f.art);}}
    for(const t of g.tiles||[]){
        if(t.event&&visible(g,p,t.id)&&!t.claimed)add(eventArt(t.event,t));
    }
    if(boot?.mode==='tutorial')add('tutorial-goddess','assets/890b75928da028f2821f.webp');
    return [...tasks];
}
function readSceneImage181(url,timeout=10000){
    return new Promise((resolve,reject)=>{
        const img=new Image();let done=false;
        let timer=setTimeout(()=>end(false),timeout);
        function end(ok){if(done)return;done=true;clearTimeout(timer);img.onload=img.onerror=null;ok?resolve(img):reject(Error(url.split('/').pop()));}
        img.onload=()=>end(!!img.naturalWidth);img.onerror=()=>end(false);img.src=url;
        if(img.complete&&img.naturalWidth)end(true);
    });
}
async function sceneImage181(key,url){
    const prior=images[key];
    if(prior?.complete&&prior.naturalWidth)return prior;
    try{return await readSceneImage181(url);}catch(e){
        const alt=url.startsWith('assets/assets/')?url.replace('assets/assets/','assets/'):url.startsWith('assets/exploration/')?'assets/'+url:url;
        const img=await readSceneImage181(alt,8000);
        if(alt!==url&&ART[key])ART[key]=alt;
        return img;
    }
}
let preparing181=false;
async function prepareScene181(){
    if(preparing181)return;preparing181=true;sceneLoading=true;
    try{
        const assets=initialSceneAssets181();let next=0,done=0;const missing=[];
        const progress=()=>{window.FCScene?.progress(done,assets.length);bridge?.assetProgress?.(done,assets.length);};
        progress();
        // No eager decode or full-catalogue bitmap cache: critical art only, four transfers at a time.
        await Promise.all(Array.from({length:Math.min(4,assets.length)},async()=>{
            while(next<assets.length){
                const [key,url]=assets[next++];
                try{
                    const img=await sceneImage181(key,url);
                    images[key]=img;
                    if(key.startsWith('adult-'))adultLoaded[key.slice(6)]=true;
                }catch(e){missing.push(key+' ('+url.split('/').pop()+')');}
                finally{done++;progress();}
            }
        }));
        if(missing.length)throw Error('以下資源無法載入：'+missing.slice(0,3).join('、')+(missing.length>3?' 等 '+missing.length+' 項':''));
        setWallpaper();applyDiceSkin();sizeCanvas();
        zoom=fitMapZoom();
        focusMe();
        // The current board, cards and status must render before either loader disappears.
        sceneLoading=false;render();
        if(online){try{const res=await Promise.race([bridge.view(remoteRev),new Promise(r=>setTimeout(()=>r(null),3500))]);if(res?.room)applyRemote(res.room);else if(res?.unchanged)syncClock(res);}catch{}}
        if(bridge?.assetsReady)await bridge.assetsReady();
        if(savedPractice||(online&&g.turnSerial>1)){
            countdownActive=false;$('startCountdown').hidden=true;document.body.classList.remove('starting');render();schedule();
        }else startCountdown();
        window.FCScene?.ready();
    }catch(e){sceneLoading=true;console.error('祕境初始化',e);window.FCScene?.fail(e.message);if(!window.FCScene)bridge?.assetsFailed?.(e.message);}
    finally{preparing181=false;}
}
prepareScene181();
