const LOGIC_SPECS = [{ "n": 1, "r": "slime", "foe": "fox", "name": "真假之間", "hint": "複製不是免費出牌；能回資源的牌值得先處理。", "hand": [3, 5, 8], "discard": [], "deck": [3, 4, 5, 1], "seed": 40610, "t": 6, "dice": 5, "coins": 16, "fund": 5, "enemyBid": 13, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "copied": 1, "count": 2, "limit": 6, "reserve": 1, "par": 5, "starFund": 2, "margin": 0 }, { "n": 2, "r": "cat", "foe": "rabbit", "name": "月下取捨", "hint": "捨棄不是損失。下一張的費用與沐浴加成會改變。", "hand": [1, 0, 8, 5], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 41419, "t": 6, "dice": 8, "coins": 16, "fund": 5, "enemyBid": 13, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "drop": 2, "count": 2, "limit": 6, "reserve": 1, "par": 5, "starFund": 7, "margin": 0 }, { "n": 3, "r": "fox", "foe": "deer", "name": "火苗之舞", "hint": "怒焰會清空幻力；先怒焰就失去累積的機會。", "hand": [0, 5, 6], "discard": [], "deck": [0, 8, 1, 5], "seed": 42228, "t": 6, "dice": 1, "coins": 16, "fund": 5, "enemyBid": 13, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 3, "energy": 0, "talent": "rest", "tree": [], "count": 2, "order": [0, 5], "limit": 5, "reserve": 1, "par": 4, "starFund": 0, "margin": 0 }, { "n": 4, "r": "rabbit", "foe": "deer", "name": "電流轉向", "hint": "電能不足時，節能模式可以先充電。", "hand": [0, 2, 9], "discard": [], "deck": [0, 6, 2, 9], "seed": 42327, "t": 1, "dice": 3, "coins": 14, "fund": 4, "enemyBid": 10, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "over": 1, "count": 2, "limit": 6, "reserve": 1, "par": 5, "starFund": 1, "margin": 0 }, { "n": 5, "r": "deer", "foe": "slime", "name": "森林誓言", "hint": "榮耀要單筆投入8枚；共鳴在完成誓約後變強。", "hand": [2, 0, 1], "discard": [], "deck": [1, 5, 2, 4], "seed": 43136, "t": 1, "dice": 6, "coins": 18, "fund": 4, "enemyBid": 10, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "vow": true, "count": 1, "limit": 4, "reserve": 1, "par": 3, "starFund": 3, "margin": 0 }, { "n": 6, "r": "slime", "foe": "fox", "name": "回收之池", "hint": "別急著消耗原牌。注意吞噬與治癒的不同效果。", "hand": [8, 3, 4], "discard": [], "deck": [3, 4, 5, 1], "seed": 43945, "t": 6, "dice": 9, "coins": 14, "fund": 8, "enemyBid": 10, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "copied": 1, "count": 2, "minFund": 4, "limit": 6, "reserve": 1, "par": 5, "starFund": 7, "margin": 0 }, { "n": 7, "r": "cat", "foe": "rabbit", "name": "幻蝶迷路", "hint": "手牌不是越多越好；以回資源換取下一次機會。", "hand": [8, 1, 9, 5], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 44754, "t": 6, "dice": 2, "coins": 14, "fund": 8, "enemyBid": 10, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "drop": 2, "count": 2, "minFund": 4, "limit": 6, "reserve": 1, "par": 5, "starFund": 8, "margin": 0 }, { "n": 8, "r": "fox", "foe": "deer", "name": "一息星火", "hint": "幻力足夠時，驚嘆能替下一張昂貴牌省資源。", "hand": [8, 5, 1], "discard": [], "deck": [0, 8, 1, 5], "seed": 45563, "t": 6, "dice": 5, "coins": 14, "fund": 6, "enemyBid": 10, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 5, "energy": 0, "talent": "rest", "tree": [], "count": 2, "order": [8, 5], "minFund": 2, "limit": 5, "reserve": 1, "par": 4, "starFund": 3, "margin": 0 }, { "n": 9, "r": "rabbit", "foe": "slime", "name": "電池保衛戰", "hint": "同一張牌在兩個模式裡功能不同。", "hand": [6, 2, 9], "discard": [], "deck": [0, 6, 2, 9], "seed": 46372, "t": 6, "dice": 8, "coins": 14, "fund": 7, "enemyBid": 10, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 2, "talent": "rest", "tree": [], "over": 1, "count": 2, "minFund": 3, "limit": 6, "reserve": 1, "par": 5, "starFund": 3, "margin": 0 }, { "n": 10, "r": "deer", "foe": "fox", "name": "泉水之誓", "hint": "誓約會鎖定，請先確定種類。", "hand": [2, 1, 3], "discard": [], "deck": [1, 5, 2, 4], "seed": 47891, "t": 12, "dice": 2, "coins": 20, "fund": 8, "enemyBid": 13, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "vow": true, "count": 2, "minFund": 3, "limit": 6, "reserve": 1, "par": 5, "starFund": 6, "margin": 0 }, { "n": 11, "r": "slime", "foe": "rabbit", "name": "棄影重生", "hint": "有價值的牌已在棄牌堆，如何令它再度出場？", "hand": [9, 5, 4], "discard": [3], "deck": [3, 4, 5, 1], "seed": 47990, "t": 12, "dice": 4, "coins": 17, "fund": 4, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "copied": 1, "count": 2, "order": [9, 3], "limit": 5, "reserve": 2, "par": 4, "starFund": 2, "margin": 0 }, { "n": 12, "r": "cat", "foe": "deer", "name": "未見的月光", "hint": "牌庫頂的選擇會改變手牌組合。", "hand": [5, 1, 0], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 48799, "t": 12, "dice": 7, "coins": 17, "fund": 4, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "drop": 2, "count": 2, "limit": 6, "reserve": 2, "par": 5, "starFund": 3, "margin": 0 }, { "n": 13, "r": "fox", "foe": "cat", "name": "九尾試煉", "hint": "把幻力的出價與實際投入分開計算。", "hand": [0, 6, 5, 9], "discard": [], "deck": [0, 8, 1, 5], "seed": 50318, "t": 3, "dice": 1, "coins": 19, "fund": 8, "enemyBid": 21, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 3, "energy": 0, "talent": "rest", "tree": [], "count": 2, "order": [0, 5], "minFund": 3, "limit": 5, "reserve": 2, "par": 4, "starFund": 3, "margin": 0 }, { "n": 14, "r": "rabbit", "foe": "cat", "name": "雙頻密碼", "hint": "頻率重構本身也能切換，不一定要用主動切換。", "hand": [3, 2, 9, 0], "discard": [], "deck": [0, 6, 2, 9], "seed": 50417, "t": 12, "dice": 3, "coins": 17, "fund": 4, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 2, "talent": "rest", "tree": [], "over": 1, "count": 2, "limit": 6, "reserve": 2, "par": 5, "starFund": 1, "margin": 0 }, { "n": 15, "r": "deer", "foe": "fox", "name": "荊棘的代價", "hint": "用有效出價與減益共同追過對手。", "hand": [2, 3, 4], "discard": [], "deck": [1, 5, 2, 4], "seed": 51226, "t": 12, "dice": 6, "coins": 21, "fund": 4, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "vow": true, "count": 2, "unblocked": true, "limit": 6, "reserve": 2, "par": 5, "starFund": 1, "margin": 0 }, { "n": 16, "r": "slime", "foe": "deer", "name": "連鎖回聲", "hint": "先放大效果，還是先複製？注意競標的間隔。", "hand": [1, 3, 5], "discard": [], "deck": [3, 4, 5, 1], "seed": 52035, "t": 3, "dice": 9, "coins": 17, "fund": 7, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "copied": 1, "count": 2, "minFund": 3, "limit": 6, "reserve": 2, "par": 5, "starFund": 3, "margin": 0 }, { "n": 17, "r": "cat", "foe": "slime", "name": "月影捕手", "hint": "先捨牌會增加折扣，後續出價可利用捨牌累計。", "hand": [2, 1, 8, 0], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 52844, "t": 3, "dice": 2, "coins": 17, "fund": 7, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "drop": 3, "count": 2, "minFund": 3, "limit": 6, "reserve": 2, "par": 5, "starFund": 8, "margin": 0 }, { "n": 18, "r": "fox", "foe": "rabbit", "name": "燃燒的誘惑", "hint": "看似高出價的選項未必能留下資源。", "hand": [4, 8, 5, 1], "discard": [], "deck": [0, 8, 1, 5], "seed": 54363, "t": 14, "dice": 6, "coins": 19, "fund": 7, "enemyBid": 21, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 3, "energy": 0, "talent": "rest", "tree": [], "count": 2, "order": [8, 5], "minFund": 2, "limit": 5, "reserve": 2, "par": 4, "starFund": 3, "margin": 0 }, { "n": 19, "r": "rabbit", "foe": "fox", "name": "回流之路", "hint": "數據回流在節能時能保留資源。", "hand": [2, 6, 8, 9], "discard": [], "deck": [0, 6, 2, 9], "seed": 54462, "t": 3, "dice": 8, "coins": 17, "fund": 8, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 2, "talent": "rest", "tree": [], "over": 1, "count": 2, "minFund": 4, "limit": 6, "reserve": 2, "par": 5, "starFund": 4, "margin": 0 }, { "n": 20, "r": "deer", "foe": "rabbit", "name": "生命的回聲", "hint": "生命輪轉可以取回被用過的牌；再考慮共鳴。", "hand": [9, 2, 4], "discard": [5], "deck": [1, 5, 2, 4], "seed": 55271, "t": 3, "dice": 1, "coins": 21, "fund": 7, "enemyBid": 18, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "vow": true, "count": 2, "minFund": 3, "limit": 6, "reserve": 2, "par": 5, "starFund": 5, "margin": 0 }, { "n": 21, "r": "slime", "foe": "cat", "name": "兩重倒影", "hint": "不只有主動技能能創造複製牌。", "hand": [0, 3, 5], "discard": [], "deck": [3, 4, 5, 1], "seed": 56080, "t": 14, "dice": 4, "coins": 20, "fund": 4, "enemyBid": 26, "enemyCoins": 4, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "copied": 2, "count": 3, "limit": 7, "reserve": 3, "par": 7, "starFund": 1, "margin": 0 }, { "n": 22, "r": "cat", "foe": "fox", "name": "三次告別", "hint": "把便宜牌用來換資源，不要誤棄必要的關鍵牌。", "hand": [8, 1, 2, 9], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 56889, "t": 14, "dice": 7, "coins": 20, "fund": 4, "enemyBid": 26, "enemyCoins": 4, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "drop": 3, "count": 3, "limit": 7, "reserve": 3, "par": 7, "starFund": 1, "margin": 0 }, { "n": 23, "r": "fox", "foe": "rabbit", "name": "第三道焰", "hint": "先積幻力，才有條件獲得折扣，怒焰過早會破壞連鎖。", "hand": [0, 8, 5, 3], "discard": [], "deck": [0, 8, 1, 5], "seed": 57698, "t": 14, "dice": 10, "coins": 20, "fund": 6, "enemyBid": 26, "enemyCoins": 4, "enemyHand": [5], "enemyFund": 2, "enemyGuard": 0, "stack": 2, "energy": 0, "talent": "rest", "tree": [], "count": 3, "order": [8, 5], "minFund": 2, "limit": 6, "reserve": 3, "par": 6, "starFund": 3, "margin": 0 }, { "n": 24, "r": "rabbit", "foe": "deer", "name": "超頻臨界", "hint": "為兩張超頻牌預留電能；過載不是免費的。", "hand": [0, 2, 9, 3], "discard": [], "deck": [0, 6, 2, 9], "seed": 58507, "t": 14, "dice": 3, "coins": 20, "fund": 4, "enemyBid": 26, "enemyCoins": 4, "enemyHand": [3], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 2, "talent": "rest", "tree": [], "over": 2, "count": 3, "limit": 7, "reserve": 3, "par": 7, "starFund": 1, "margin": 0 }, { "n": 25, "r": "deer", "foe": "slime", "name": "三重森林契約", "hint": "不要讓大額投入讓對局過早結束。", "hand": [2, 1, 5, 4], "discard": [], "deck": [1, 5, 2, 4], "seed": 59316, "t": 14, "dice": 6, "coins": 24, "fund": 7, "enemyBid": 26, "enemyCoins": 4, "enemyHand": [3], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "vow": true, "count": 3, "minFund": 3, "limit": 7, "reserve": 3, "par": 7, "starFund": 8, "margin": 0 }, { "n": 26, "r": "slime", "foe": "fox", "name": "失落的水滴", "hint": "水滴的爆發來自先前用過的複製牌，但何時投入才不會提前結算？", "hand": [3, 5, 9], "discard": [1], "deck": [3, 4, 5, 1], "seed": 60125, "t": 4, "dice": 9, "coins": 20, "fund": 7, "enemyBid": 26, "enemyCoins": 4, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "copied": 1, "count": 3, "minFund": 3, "limit": 7, "reserve": 3, "par": 7, "starFund": 3, "margin": 0 }, { "n": 27, "r": "cat", "foe": "rabbit", "name": "薄霧之夜", "hint": "對手保有防護；減益的次序與最後出價都重要。", "hand": [4, 1, 8, 9, 0, 2], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 60934, "t": 4, "dice": 2, "coins": 20, "fund": 7, "enemyBid": 30, "enemyCoins": 4, "enemyHand": [5], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "drop": 2, "count": 3, "order": [4, 1], "limit": 7, "reserve": 3, "par": 7, "starFund": 2, "margin": 0 }, { "n": 28, "r": "fox", "foe": "deer", "name": "幻力之鎖", "hint": "減益可阻止對手追價，但防護會抵銷它。", "hand": [0, 4, 5, 9], "discard": [], "deck": [0, 8, 1, 5], "seed": 61743, "t": 4, "dice": 5, "coins": 20, "fund": 7, "enemyBid": 30, "enemyCoins": 4, "enemyHand": [3], "enemyFund": 2, "enemyGuard": 0, "stack": 5, "energy": 0, "talent": "rest", "tree": [], "count": 3, "order": [4, 5], "unblocked": true, "limit": 6, "reserve": 3, "par": 6, "starFund": 0, "margin": 0 }, { "n": 29, "r": "rabbit", "foe": "slime", "name": "逆向訊號", "hint": "訊號干擾在超頻模式會直接降低對手出價。", "hand": [0, 5, 2, 9], "discard": [], "deck": [0, 6, 2, 9], "seed": 62552, "t": 4, "dice": 8, "coins": 20, "fund": 7, "enemyBid": 30, "enemyCoins": 4, "enemyHand": [3], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 2, "talent": "rest", "tree": [], "over": 2, "count": 3, "unblocked": true, "limit": 7, "reserve": 3, "par": 7, "starFund": 3, "margin": 0 }, { "n": 30, "r": "deer", "foe": "cat", "name": "守護之森", "hint": "對方也有防護與資源；先考慮如何讓減益生效。", "hand": [2, 3, 6, 8], "discard": [], "deck": [1, 5, 2, 4], "seed": 63361, "t": 4, "dice": 1, "coins": 24, "fund": 7, "enemyBid": 30, "enemyCoins": 4, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": [], "vow": true, "count": 3, "unblocked": true, "limit": 7, "reserve": 3, "par": 7, "starFund": 1, "margin": 0 }, { "n": 31, "r": "slime", "foe": "rabbit", "name": "覺醒鏡廊", "hint": "覺醒的高費用需要安排，別把理由技能浪費在滿資源時。", "hand": [7, 3, 5], "discard": [], "deck": [3, 4, 5, 1], "seed": 64170, "t": 17, "dice": 4, "coins": 23, "fund": 10, "enemyBid": 40, "enemyCoins": 5, "enemyHand": [5], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "copied": 1, "count": 3, "reason": true, "limit": 8, "reserve": 4, "par": 8, "starFund": 8, "margin": 4 }, { "n": 32, "r": "cat", "foe": "slime", "name": "月影新生", "hint": "覺醒之後的捨牌可以回資源，先保留最有效的捨牌機會。", "hand": [7, 8, 1, 0, 5], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 88409, "t": 8, "dice": 10, "coins": 30, "fund": 16, "enemyBid": 49, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "warm", "tree": ["fund1", "discount1"], "awake": true, "drop": 3, "count": 3, "reason": true, "limit": 10, "reserve": 4, "par": 10, "starFund": 14, "margin": 1 }, { "n": 33, "r": "fox", "foe": "cat", "name": "烈焰覺醒", "hint": "覺醒能加速幻力，不過理由與折扣的時機也很重要。", "hand": [7, 0, 5, 8], "discard": [], "deck": [0, 8, 1, 5], "seed": 66498, "t": 10, "dice": 1, "coins": 25, "fund": 11, "enemyBid": 44, "enemyCoins": 5, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 3, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "count": 3, "order": [7, 5], "reason": true, "limit": 7, "reserve": 4, "par": 7, "starFund": 7, "margin": 4 }, { "n": 34, "r": "rabbit", "foe": "cat", "name": "終端重啟", "hint": "覺醒後超頻提升出價，但資源與電能仍受限。", "hand": [7, 0, 2, 9], "discard": [], "deck": [0, 6, 2, 9], "seed": 72277, "t": 14, "dice": 1, "coins": 27, "fund": 10, "enemyBid": 40, "enemyCoins": 5, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 4, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "over": 2, "count": 3, "reason": true, "limit": 8, "reserve": 4, "par": 8, "starFund": 7, "margin": 4 }, { "n": 35, "r": "deer", "foe": "fox", "name": "神靈甦醒", "hint": "覺醒與榮耀的加成會疊加；注意誓約完成時機。", "hand": [7, 2, 1, 5], "discard": [], "deck": [1, 5, 2, 4], "seed": 67406, "t": 17, "dice": 6, "coins": 27, "fund": 10, "enemyBid": 40, "enemyCoins": 5, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "vow": true, "count": 3, "reason": true, "limit": 8, "reserve": 4, "par": 8, "starFund": 9, "margin": 4 }, { "n": 36, "r": "slime", "foe": "rabbit", "name": "無窮倒影", "hint": "覺醒與增幅一起使用，保留一張複製牌也許更好。", "hand": [7, 1, 3, 8], "discard": [], "deck": [3, 4, 5, 1], "seed": 87385, "t": 14, "dice": 6, "coins": 30, "fund": 20, "enemyBid": 57, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "copied": 2, "count": 3, "minFund": 2, "reason": true, "limit": 11, "reserve": 4, "par": 11, "starFund": 17, "margin": 1 }, { "n": 37, "r": "cat", "foe": "rabbit", "name": "遺失的星圖", "hint": "抽牌與折扣都會改變可行路線。", "hand": [7, 5, 8, 1, 9], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 87484, "t": 3, "dice": 8, "coins": 34, "fund": 20, "enemyBid": 53, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "warm", "tree": ["fund1", "discount1"], "awake": true, "drop": 2, "count": 3, "reason": true, "minFund": 4, "limit": 10, "reserve": 4, "par": 10, "starFund": 18, "margin": 1 }, { "n": 38, "r": "fox", "foe": "cat", "name": "狐影殘光", "hint": "如果先怒焰，後續折扣很可能消失。", "hand": [7, 8, 5, 0], "discard": [], "deck": [0, 8, 1, 5], "seed": 75513, "t": 4, "dice": 3, "coins": 27, "fund": 12, "enemyBid": 40, "enemyCoins": 5, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 4, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "count": 3, "order": [8, 5], "reason": true, "minFund": 2, "limit": 7, "reserve": 4, "par": 7, "starFund": 9, "margin": 4 }, { "n": 39, "r": "rabbit", "foe": "fox", "name": "失速回路", "hint": "費用優惠需要節能模式，最後再追價。", "hand": [7, 6, 8, 2, 3], "discard": [], "deck": [0, 6, 2, 9], "seed": 70642, "t": 10, "dice": 8, "coins": 23, "fund": 13, "enemyBid": 40, "enemyCoins": 5, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 2, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "over": 1, "count": 3, "reason": true, "minFund": 3, "limit": 8, "reserve": 4, "par": 8, "starFund": 9, "margin": 4 }, { "n": 40, "r": "deer", "foe": "rabbit", "name": "女神的試問", "hint": "回收或回復資源能讓覺醒後的行動延續。", "hand": [7, 9, 2, 4], "discard": [5], "deck": [1, 5, 2, 4], "seed": 71451, "t": 10, "dice": 1, "coins": 27, "fund": 13, "enemyBid": 40, "enemyCoins": 5, "enemyHand": [5], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "vow": true, "count": 3, "reason": true, "minFund": 3, "limit": 8, "reserve": 4, "par": 8, "starFund": 9, "margin": 4 }, { "n": 41, "r": "slime", "foe": "cat", "name": "碎鏡之謎", "hint": "棄牌、覺醒、複製與回復必須取捨；讓剩餘資源也能得分。", "hand": [7, 9, 5, 8, 3], "discard": [3], "deck": [3, 4, 5, 1], "seed": 89300, "t": 12, "dice": 8, "coins": 30, "fund": 20, "enemyBid": 42, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "copied": 1, "count": 3, "reason": true, "minFund": 3, "limit": 8, "reserve": 5, "par": 8, "starFund": 19, "margin": 1 }, { "n": 42, "r": "cat", "foe": "fox", "name": "黑月的代價", "hint": "別讓覺醒佔用全部資源，善用捨牌與理由。", "hand": [7, 4, 8, 1, 2, 9], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 95789, "t": 1, "dice": 9, "coins": 38, "fund": 20, "enemyBid": 42, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "warm", "tree": ["fund1", "discount1"], "awake": true, "drop": 3, "count": 3, "reason": true, "minFund": 3, "limit": 10, "reserve": 5, "par": 10, "starFund": 20, "margin": 2 }, { "n": 43, "r": "fox", "foe": "rabbit", "name": "幻璃的誓言", "hint": "別追求一瞬間的最高出價，留出資源與下一筆投入。", "hand": [7, 0, 8, 5, 9], "discard": [], "deck": [0, 8, 1, 5], "seed": 85238, "t": 14, "dice": 6, "coins": 32, "fund": 20, "enemyBid": 42, "enemyCoins": 0, "enemyHand": [], "enemyFund": 0, "enemyGuard": 0, "stack": 3, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "count": 3, "order": [7, 5], "reason": true, "minFund": 3, "limit": 7, "reserve": 5, "par": 7, "starFund": 17, "margin": 1 }, { "n": 44, "r": "rabbit", "foe": "cat", "name": "一線電光", "hint": "過載需要3電能，不能只看牌面出價。", "hand": [7, 0, 8, 9, 2], "discard": [], "deck": [0, 6, 2, 9], "seed": 76107, "t": 1, "dice": 5, "coins": 30, "fund": 18, "enemyBid": 52, "enemyCoins": 6, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 4, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "over": 2, "count": 3, "reason": true, "minFund": 2, "limit": 8, "reserve": 5, "par": 8, "starFund": 11, "margin": 4 }, { "n": 45, "r": "deer", "foe": "slime", "name": "翡翠聖域", "hint": "女神不只看最後出價，也看你能留下多少資源。", "hand": [7, 2, 3, 5, 8], "discard": [], "deck": [1, 5, 2, 4], "seed": 75496, "t": 23, "dice": 6, "coins": 30, "fund": 17, "enemyBid": 46, "enemyCoins": 6, "enemyHand": [3], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "vow": true, "count": 3, "reason": true, "minFund": 3, "limit": 8, "reserve": 5, "par": 8, "starFund": 15, "margin": 4 }, { "n": 46, "r": "slime", "foe": "fox", "name": "最後的倒影", "hint": "先安排複製來源與資源，再考慮爆發窗口。", "hand": [7, 3, 5, 1, 0, 8], "discard": [], "deck": [3, 4, 5, 1], "seed": 76305, "t": 8, "dice": 9, "coins": 26, "fund": 16, "enemyBid": 46, "enemyCoins": 6, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "copied": 2, "count": 4, "reason": true, "minFund": 2, "limit": 11, "reserve": 5, "par": 11, "starFund": 14, "margin": 4 }, { "n": 47, "r": "cat", "foe": "rabbit", "name": "月冠的選擇", "hint": "高捨牌數與剩餘資源同時成立才算成功。", "hand": [7, 8, 1, 2, 9, 0], "discard": [], "deck": [8, 0, 1, 9, 2], "seed": 82794, "t": 10, "dice": 10, "coins": 30, "fund": 17, "enemyBid": 46, "enemyCoins": 6, "enemyHand": [5], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "warm", "tree": ["fund1", "discount1"], "awake": true, "drop": 4, "count": 4, "reason": true, "minFund": 3, "limit": 10, "reserve": 5, "par": 10, "starFund": 18, "margin": 4 }, { "n": 48, "r": "fox", "foe": "cat", "name": "焚星殘局", "hint": "前3張才增幻力，最後一張怒焰必須掌握正確窗口。", "hand": [7, 0, 8, 5, 6], "discard": [], "deck": [0, 8, 1, 5], "seed": 79343, "t": 6, "dice": 7, "coins": 30, "fund": 18, "enemyBid": 52, "enemyCoins": 6, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 4, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "count": 4, "order": [7, 5], "reason": true, "minFund": 2, "limit": 9, "reserve": 5, "par": 9, "starFund": 11, "margin": 4 }, { "n": 49, "r": "rabbit", "foe": "cat", "name": "月兔終端", "hint": "充電、節能與超頻之間必須精確切換。", "hand": [7, 0, 6, 2, 9], "discard": [], "deck": [0, 6, 2, 9], "seed": 79442, "t": 1, "dice": 9, "coins": 28, "fund": 18, "enemyBid": 49, "enemyCoins": 6, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 3, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "over": 2, "count": 4, "reason": true, "minFund": 3, "limit": 10, "reserve": 5, "par": 10, "starFund": 11, "margin": 4 }, { "n": 50, "r": "deer", "foe": "cat", "name": "森冠的終章", "hint": "將覺醒、誓約、回資源及共鳴串成完整路線。", "hand": [7, 2, 1, 5, 3], "discard": [], "deck": [1, 5, 2, 4], "seed": 79541, "t": 8, "dice": 1, "coins": 30, "fund": 17, "enemyBid": 46, "enemyCoins": 6, "enemyHand": [4], "enemyFund": 2, "enemyGuard": 0, "stack": 0, "energy": 0, "talent": "rest", "tree": ["fund1", "discount1"], "awake": true, "vow": true, "count": 4, "reason": true, "minFund": 3, "limit": 10, "reserve": 5, "par": 10, "starFund": 15, "margin": 4 }];
function makeLogicTrials(E, specs) {
    const copy = x => JSON.parse(JSON.stringify(x));
    function build(s) {
        const g = E.start(s.r, s.foe, s.seed, s.talent || 'rest', 'quiet', 8);
        Object.assign(g, { round: 10, turn: 0, priority: 1, first: 0, t: E.T[s.t], dice: s.dice, history: [], events: [], playedCards: [], actions: 0, stop: [false, false], phase: 'play' });
        const [p, b] = g.players;
        const card = (r, i) => ({ r, i, id: ++g.uid, copy: false });
        for (const [i, q] of g.players.entries()) {
            const hand = i ? s.enemyHand : s.hand, deck = i ? [] : s.deck;
            Object.assign(q, { score: 5, bid: i ? s.enemyBid : 0, paid: i ? 3 : 0, bidCount: i ? 1 : 0, bidCoins: i ? 3 + s.enemyCoins : s.coins, fund: i ? s.enemyFund : s.fund, hand: (hand || []).map(j => card(q.r, j)), deck: (deck || []).slice().reverse().map(j => card(q.r, j)), discard: (i ? [] : s.discard || []).map(j => card(q.r, j)), reasonUsed: i ? true : !s.reason, manual: i ? true : false, copyUsed: i ? 2 : 0, switchUsed: i ? 1 : 0, stack: 0, energy: 0, guard: i ? s.enemyGuard || 0 : 0, cardSinceBid: false });
            if (q.r === 'deer' && i) {
                q.vow = 'harvest';
                q.vowLocked = true;
            }
        }
        p.stack = s.stack || 0;
        p.energy = s.energy || 0;
        p.mode = s.mode || 'eco';
        p.tax = s.tax || 0;
        p.weak = s.weak || 0;
        p.talentTree = s.tree || [];
        return g;
    }
    function report(g, s) {
        const p = g.players[0], h = g.history.at(-1), cards = g.playedCards.filter(x => x.i === 0);
        const rows = [['取得本輪珍寶', h?.win === 0]];
        if (s.count)
            rows.push(['成功打出至少 ' + s.count + ' 張牌', cards.length >= s.count]);
        if (s.copied)
            rows.push(['打出至少 ' + s.copied + ' 張複製牌', cards.filter(x => x.c.copy).length >= s.copied]);
        if (s.drop)
            rows.push(['捨棄至少 ' + s.drop + ' 張原始牌', p.discardCount >= s.drop]);
        if (s.over)
            rows.push(['在超頻模式打出至少 ' + s.over + ' 張牌', cards.filter(x => x.c.usedMode === 'over').length >= s.over]);
        if (s.awake)
            rows.push(['完成覺醒', p.awake]);
        if (s.reason)
            rows.push(['成功發動理由技能', p.reasonUsed]);
        if (s.vow)
            rows.push(['完成榮耀誓約（單筆投入至少8枚）', p.vowDone && p.vow === 'glory']);
        if (s.order) {
            let k = 0;
            for (const a of cards)
                if (a.c.i === s.order[k] && a.c.r === s.r)
                    k++;
            rows.push(['依序使用 ' + s.order.map(i => E.M[s.r].cards[i].n).join(' → '), k === s.order.length]);
        }
        if (s.unblocked)
            rows.push(['至少一次減益生效（未被抵銷）', cards.some(x => !x.blocked && ['tax', 'stackWeak', 'rbJam', 'deerThorn', 'deerBind'].includes(E.M[x.c.r].cards[x.c.i].op))]);
        if (s.minFund)
            rows.push(['保留至少 ' + s.minFund + ' 資源', p.fund >= s.minFund]);
        if (s.reserve)
            rows.push(['結算後保留至少 ' + s.reserve + ' 競標幣', p.bidCoins >= s.reserve]);
        if (s.margin)
            rows.push(['最終出價至少領先 ' + s.margin + ' 點', !!h && h.bids[0] - h.bids[1] >= s.margin]);
        return rows;
    }
    function success(g, s, moves) { return moves <= s.limit && report(g, s).every(x => x[1]); }
    function enemy(g) { let count = 0; while (g.phase === 'play' && g.turn !== 0 && count++ < 30) {
        let a = E.ai(g, 1, .6);
        if (!E.play(g, 1, a)) {
            if (!E.play(g, 1, { special: 'stop' }))
                break;
        }
    } return g; }
    return { build, report, success, enemy, specs, copy };
}
(function () {
    const NAMES = ['森林謎題', '資源取捨', '連鎖競珍', '覺醒迷宮', '女神終試'];
    const levels = LOGIC_SPECS, puzzle = makeLogicTrials(E, levels);
    const trialBtn = document.createElement('button');
    trialBtn.id = 'fcTrialButton';
    trialBtn.className = 'lobby-battle';
    trialBtn.innerHTML = '<strong>森林殘局挑戰</strong><small>50 道解題・通關有獎勵</small>';
    $('hubGame').after(trialBtn);
    const trialCommit = E.commit, trialResolve = E.resolveChoice;
    E.commit = function (game, i, a) { const ok = trialCommit(game, i, a), t = window.FCTrial; if (ok && t && game === g && i === 0 && !t.finished)
        t.proof.push(['act', JSON.parse(JSON.stringify(a))]); return ok; };
    E.resolveChoice = function (game, i, id) { const ok = trialResolve(game, i, id), t = window.FCTrial; if (ok && t && game === g && i === 0 && !t.finished)
        t.proof.push(['choice', id]); return ok; };
    const rewardName = { coins: '絨幣', shards: '心願碎片', potions: '換心藥水', tickets: '星彩抽獎券' };
    const rewardText = x => Object.entries(x || {}).map(([k, n]) => rewardName[k] + ' ×' + n).join('、');
    const key = owner => 'fc-trial-rewards-pending-' + owner;
    function pending(owner) { try {
        return JSON.parse(localStorage.getItem(key(owner)) || '{}') || {};
    }
    catch {
        return {};
    } }
    function put(owner, x) { try {
        localStorage.setItem(key(owner), JSON.stringify(x));
        return true;
    }
    catch {
        return false;
    } }
    function guestReward(n, stars) {
        const a = profile.trialRewardStars || {}, old = +a[n] || 0;
        let previous = Object.keys(a).filter(k => a[k] > 0).length, rewards = {};
        if (!old)
            rewards.coins = 5 * Math.ceil(n / 10);
        if (stars === 3 && old < 3)
            rewards.shards = 1;
        a[n] = Math.max(stars, old);
        profile.trialRewardStars = a;
        let count = Object.keys(a).filter(k => a[k] > 0).length;
        if (count > previous && count % 10 === 0)
            rewards[[10, 30].includes(count) ? 'potions' : 'tickets'] = 1;
        for (const [k, v] of Object.entries(rewards))
            profile[k] = (Number(profile[k]) || 0) + v;
        saveProfile();
        return rewards;
    }
    let rewardBusy = false;
    async function syncTrialProgress() {
        const owner = activeAccount, db = window.FCOnlineDB?.();
        if (!db)
            return;
        try {
            const { data, error } = await db.rpc('fluffy_trial_progress');
            if (error || activeAccount !== owner || !data || typeof data !== 'object')
                return;
            const prior = profile.trialRewardStars || {}, old = profile.trialsLogic || {}, verified = { ...prior }, merged = { ...old };
            let changed = false;
            for (const [n, v] of Object.entries(data)) {
                const stars = Number(v);
                if (stars < 1 || stars > 3)
                    continue;
                if ((+verified[n] || 0) < stars) {
                    verified[n] = stars;
                    changed = true;
                }
                if ((+merged[n] || 0) < stars) {
                    merged[n] = stars;
                    changed = true;
                }
            }
            if (changed) {
                profile.trialRewardStars = verified;
                profile.trialsLogic = merged;
                saveProfile();
            }
        }
        catch { }
    }
    async function submitProof(owner, n, entry) {
        const client = window.FCOnlineDB?.();
        if (!client || activeAccount !== owner)
            throw Error('請登入 Google 並連線');
        const { data, error } = await client.functions.invoke('fluffy-online', { body: { op: 'trial', clientVersion: 9, level: n, proof: entry.proof } });
        if (error) {
            let msg;
            try {
                msg = (await error.context?.json?.())?.error;
            }
            catch { }
            throw Error(msg || error.message || '連線失敗');
        }
        if (!data?.ok)
            throw Error(data?.error || '獎勵驗證失敗');
        let q = pending(owner);
        if (q[n] && q[n].stars <= data.stars) {
            delete q[n];
            put(owner, q);
        }
        if (activeAccount === owner) {
            profile.trialRewardStars = { ...(profile.trialRewardStars || {}), [n]: Math.max(+profile.trialRewardStars?.[n] || 0, data.stars) };
            saveProfile();
            window.FCRefreshSocial?.();
        }
        return data;
    }
    async function claimCurrent(t, stars) {
        const owner = activeAccount, box = $('fcTrialReward');
        if (owner === 'fluffy-local-guest') {
            let r = guestReward(t.n, stars);
            if (box)
                box.textContent = rewardText(r) ? '已入背包：' + rewardText(r) : '此關獎勵已領取';
            return;
        }
        const q = pending(owner), entry = { stars, proof: t.proof };
        if (!q[t.n] || q[t.n].stars <= stars)
            q[t.n] = entry;
        const stored = put(owner, q);
        if (box)
            box.textContent = '正在驗證通關獎勵…';
        if (rewardBusy) {
            if (box)
                box.textContent = '獎勵待驗證，回殘局列表可重試。';
            return;
        }
        rewardBusy = true;
        try {
            const d = await submitProof(owner, t.n, q[t.n]);
            if (activeAccount === owner && window.FCTrial === t && $('fcTrialReward'))
                $('fcTrialReward').textContent = rewardText(d.rewards) ? '獎勵已寄至信箱：' + rewardText(d.rewards) : '此關獎勵已發送或已領取';
        }
        catch (e) {
            if (activeAccount === owner && window.FCTrial === t && $('fcTrialReward'))
                $('fcTrialReward').textContent = '驗證失敗：' + e.message + (stored ? '。可返回殘局列表重試。' : '。無法保存待驗證紀錄，請重新挑戰。');
        }
        finally {
            rewardBusy = false;
        }
    }
    async function retryPending() {
        if (rewardBusy)
            return;
        const owner = activeAccount;
        rewardBusy = true;
        let fail = '';
        try {
            for (const [n, v] of Object.entries(pending(owner))) {
                if (activeAccount !== owner)
                    break;
                await submitProof(owner, +n, v);
            }
        }
        catch (e) {
            fail = e.message;
        }
        finally {
            rewardBusy = false;
            if (activeAccount === owner) {
                trialMenu();
                toast(fail ? '驗證失敗：' + fail : '獎勵驗證完成，請查看信箱。');
            }
        }
    }
    const v2 = () => profile.trialsLogic || {}, star = n => Math.max(0, Math.min(3, Number(v2()[n]) || 0));
    function trialMenu() {
        if (!activeAccount)
            return;
        if (['name', 'basic', 'skill'].includes(profile.forestIntro) && window.FCResumeIntro)
            return window.FCResumeIntro();
        if (profile.starterPending || !profile.talent)
            return toast('請先完成森林女神教學');
        const old = Object.values(profile.trials || {}).reduce((a, b) => a + Math.min(3, Math.max(0, Number(b) || 0)), 0);
        hubModal('森林殘局・解謎篇', '<p>每關有固定初始手牌、牌庫與目標。用有限行動解題；出牌、投入、理由技能及主動技能各算一次，效果選擇不另計。每關可免費重試。</p><p>首次通關5～25絨幣；首次三星加1心願碎片。每通過10個不同關卡另有藥水或星彩券。Google帳號獎勵寄至信箱。</p>' + (Object.keys(pending(activeAccount)).length ? '<button id="fcTrialPending" class="primary">重試待驗證獎勵（' + Object.keys(pending(activeAccount)).length + '）</button>' : '') + '<h3>解謎星數 ' + levels.reduce((a, s) => a + star(s.n), 0) + '/150</h3>' + (old ? '<p>舊版星數已保留：' + old + '／150（不計入新版）</p>' : '') + NAMES.map((name, i) => '<h3>' + name + '</h3><div class="fc-trial-grid">' + levels.slice(i * 10, i * 10 + 10).map(s => '<button data-trial="' + s.n + '"><b>' + s.n + '</b><small>' + esc(s.name) + '</small><small>' + ('★'.repeat(star(s.n)) + '☆'.repeat(3 - star(s.n))) + '</small></button>').join('') + '</div>').join(''));
        void syncTrialProgress();
        if ($('fcTrialPending'))
            $('fcTrialPending').onclick = retryPending;
        document.querySelectorAll('[data-trial]').forEach(b => b.onclick = () => launch(+b.dataset.trial));
    }
    function launch(n) {
        if (!activeAccount || profile.starterPending || n < 1 || n > levels.length)
            return;
        stopPetTalk();
        epoch++;
        clearTimeout(aiTimer);
        clearTimeout(awTimer);
        clearTimeout(toastTimer);
        closeModal();
        const s = levels[n - 1];
        window.FCTraining = null;
        window.FCTrial = { n, moves: 0, finished: false, s, proof: [] };
        g = puzzle.build(s);
        choice = g.players[0].r;
        recorded = true;
        collectionSaved = true;
        paused = false;
        aiBusy = false;
        lastRound = g.round;
        myTime = 100000;
        matchDifficulty = 'hard';
        $('fcLesson')?.classList.add('hidden');
        $('awakening').classList.add('hidden');
        $('toast').classList.add('hidden');
        mountBattle();
        $('fcTrialQuestionBtn').classList.remove('hidden');
        showQuestion(true);
    }
    function showQuestion(initial = false) {
        const t = window.FCTrial;
        if (!t || !g || g.phase === 'choice' || t.finished)
            return;
        const s = t.s, a = g.players[0], b = g.players[1], rows = puzzle.report(g, s);
        openModal('trialQuestion', '<div class="fc-trial-question"><small>第 ' + t.n + ' 關 · ' + NAMES[Math.floor((t.n - 1) / 10)] + ' · ' + esc(M[s.r].name) + '</small><h2>' + esc(s.name) + '</h2><div class="fc-trial-mission"><b>任務珍寶：' + esc(g.t[0]) + '</b><br>' + esc(g.t[2]) + '<br>骰點 ' + g.dice + '｜對手出價 ' + b.bid + '｜最低有效出價 ' + g.t[1] * 2 + '<br>剩餘行動 ' + Math.max(0, s.limit - t.moves) + '／' + s.limit + '</div><h3>通關條件・全部達成</h3><div class="fc-trial-goals">' + rows.map(([label, ok]) => '<div class="' + (ok ? 'ok' : '') + '">' + (initial ? '◇' : ok ? '✓' : '◇') + ' ' + esc(label) + '</div>').join('') + '</div><h3>女神的暗示</h3><p>' + esc(s.hint) + '</p><small>三星：通關＋' + s.par + ' 次行動內完成＋剩餘至少 ' + s.starFund + ' 資源。</small></div><button class="primary" id="fcTrialBegin">' + (initial ? '開始解題' : '返回解題') + '</button>');
        $('fcTrialBegin').onclick = () => { closeModal(); if (initial) {
            schedule();
            startPetTalk();
        } };
    }
    $('fcTrialQuestionBtn').onclick = () => showQuestion(false);
    function result(failure = '') {
        const t = window.FCTrial;
        if (!t || !g || t.finished)
            return;
        if (!failure && !g.history.length)
            return;
        const s = t.s, h = g.history.at(-1), rows = puzzle.report(g, s), win = !failure && puzzle.success(g, s, t.moves);
        clearTimeout(aiTimer);
        clearTimeout(awTimer);
        stopPetTalk();
        $('fcTrialQuestionBtn').classList.add('hidden');
        $('awakening').classList.add('hidden');
        const stars = win ? 1 + Number(t.moves <= s.par) + Number(g.players[0].fund >= s.starFund) : 0;
        t.finished = true;
        paused = true;
        if (win && stars > star(t.n)) {
            profile.trialsLogic = profile.trialsLogic || {};
            profile.trialsLogic[t.n] = stars;
            saveProfile();
        }
        openModal('result', '<h2>殘局 ' + t.n + '・' + (win ? '解題成功' : '解題失敗') + '</h2><h2 class="center">' + ('★'.repeat(stars) + '☆'.repeat(3 - stars)) + '</h2>' + (failure ? '<p>' + esc(failure) + '</p>' : '') + '<div class="fc-trial-goals">' + rows.map(([label, ok]) => '<div class="' + (ok ? 'ok' : '') + '">' + (ok ? '✓' : '✗') + ' ' + esc(label) + '</div>').join('') + '</div><p>行動次數：' + t.moves + '/' + s.limit + '<br>剩餘資源：' + g.players[0].fund + '<br>最終出價：' + (h ? h.bids.join(' : ') : g.players.map(x => x.bid).join(' : ')) + '</p>' + (win ? '<div id="fcTrialReward" class="fc-trial-reward">正在處理獎勵…</div>' : '') + '<button id="trialRetry">重新挑戰</button><button id="trialNext" ' + (!win || t.n === levels.length ? 'disabled' : '') + '>下一關</button><button id="trialBack">返回殘局列表</button>');
        if (win)
            void claimCurrent(t, stars);
        $('trialRetry').onclick = () => launch(t.n);
        $('trialNext').onclick = () => launch(t.n + 1);
        $('trialBack').onclick = () => { home(); trialMenu(); };
    }
    trialBtn.onclick = trialMenu;
    const oldAfter = afterAction;
    afterAction = function (i, p) {
        const t = window.FCTrial;
        if (!t)
            return oldAfter(i, p);
        if (t.finished)
            return;
        if (i === 0)
            t.moves++;
        if (g.phase === 'play' && g.turn === 0 && t.moves >= t.s.limit) {
            render();
            result('行動已耗盡，請重新思考牌序與投入時機。');
            return true;
        }
        return oldAfter(i, p);
    };
    const oldSettle = settleUI;
    settleUI = function (...a) { if (window.FCTrial) {
        if (!paused)
            result();
        return;
    } return oldSettle(...a); };
    const oldFinish = finish;
    finish = function (...a) { if (window.FCTrial)
        return result(); return oldFinish(...a); };
    const oldTurn = showTurn;
    showTurn = function () { oldTurn(); const t = window.FCTrial; if (t && g) {
        $('round').textContent = '殘局 ' + t.n + ' · ' + t.s.name;
        $('turn').textContent = (g.phase === 'choice' ? '完成效果選擇' : t.finished ? '挑戰結束' : isTurn() ? '輪到你' : g.phase === 'done' || g.phase === 'trim' ? '挑戰結算' : '對手思考中') + '｜剩 ' + Math.max(0, t.s.limit - t.moves) + ' 次行動';
    } };
    const oldHome = home;
    home = function () { const t = window.FCTrial; const ret = oldHome(); if (t && !g) {
        window.FCTrial = null;
        $('fcTrialQuestionBtn').classList.add('hidden');
    } return ret; };
    const oldMenu = $('menu').onclick;
    $('menu').onclick = () => { if (!window.FCTrial)
        return oldMenu(); if (!g || paused || g.phase === 'choice')
        return; openModal('menu', '<h2>殘局選單</h2><button id="fcTrialResume" class="primary">繼續挑戰</button><button id="fcTrialLeave">放棄本次挑戰</button>'); $('fcTrialResume').onclick = closeModal; $('fcTrialLeave').onclick = () => { home(); trialMenu(); }; };
    window.FCLogicTrials = puzzle;
})();
(function () {
    const URL = 'https://sjeirsnyvyhezkqrtrrw.supabase.co', KEY = 'sb_publishable_agBBm5TFdHm46B_EtPy72A_af8-DTi7', SITE = 'https://wthite1001-design.github.io/Card/';
    const guestId = 'fluffy-local-guest', guest = $('guestLogin'), google = document.createElement('button');
    google.id = 'fcGoogleLogin';
    google.className = 'primary';
    google.innerHTML = '<span aria-hidden="true">G</span> 使用 Google 帳號登入';
    $('accountForm').before(google);
    const status = document.createElement('small');
    status.id = 'fcCloudStatus';
    (document.querySelector('#home .fc-toolbar-left') || $('hubGame').parentElement).append(status);
    $('hubOnline').querySelector('small').textContent = '須 Google 登入・暫未開放';
    const adminBtn = document.createElement('button');
    adminBtn.id = 'fcCloudAdmin';
    adminBtn.textContent = '管理者資訊';
    adminBtn.hidden = true;
    $('switchAccount').before(adminBtn);
    const control = $('hubControl');
    let db = null, uid = null, admin = false, ready = false, entering = false, rev = 0, busy = false, blocked = false, baseline = '', timer = null, dirty = false, launchingGuest = false, signingOut = false;
    window.FCOnlineDB = () => ready && activeAccount === uid ? db : null;
    window.FCUpdateAuthBusy = () => entering || launchingGuest || signingOut || (!activeAccount && google.disabled);
    window.FCServerDB = () => db;
    let cloudSyncError = '';
    window.FCCloudSyncError = () => cloudSyncError || status.textContent;
    const say = t => status.textContent = t, pkey = id => 'fluffy-cloud-pending:' + id, mkey = (id, slot) => 'fluffy-match-v1:' + id + ':' + slot;
    const parse = (k) => { try {
        return JSON.parse(localStorage.getItem(k) || 'null');
    }
    catch {
        return null;
    } };
    const slots = ['normal', 'training'];
    function snapshot(id) { const p = parse(accountKey(id)); if (!p)
        return null; delete p._fcMatches; p._fcMatches = Object.fromEntries(slots.map(k => [k, parse(mkey(id, k))])); return p; }
    function signature(p) { if (!p)
        return ''; let q = { ...p, _fcMatches: {} }; for (const k of slots) {
        let x = p._fcMatches?.[k];
        q._fcMatches[k] = x ? { ...x, time: 0 } : null;
    } return JSON.stringify(q); }
    function setAdmin(v) { admin = v === true; adminBtn.hidden = !admin; control.style.display = admin ? '' : 'none'; const quick = $('fcAdminQuick'); if (quick)
        quick.hidden = !admin; const entry = $('fcAdminAccess'); if (entry) {
        entry.hidden = !(ready && uid && activeAccount === uid);
        $('fcAdminAccessLabel').textContent = admin ? '管理者控制台' : '管理者入口';
        $('fcAdminAccessState').textContent = admin ? '已授權' : '檢查權限';
    } }
    window.FCRecheckAdmin = async () => { const c = db, owner = uid; if (!ready || !c || owner !== activeAccount)
        return false; const { data, error } = await c.rpc('fluffy_is_admin'); if (owner !== activeAccount || c !== db || !ready)
        return false; if (error)
        throw error; setAdmin(data === true); return data === true; };
    setAdmin(false);
    const oldControl = controlPanel;
    controlPanel = function (...a) { if (!admin)
        return toast('沒有管理者權限'); return oldControl(...a); };
    const oldChange = controlChange;
    controlChange = function (...a) { return admin ? oldChange(...a) : false; };
    control.onclick = () => controlPanel();
    adminBtn.onclick = async () => { if (!admin || !db)
        return; try {
        const { data, error } = await db.rpc('fluffy_admin_count');
        if (error)
            throw error;
        hubModal('管理者資訊', '<p>雲端玩家存檔數：' + esc(String(data)) + '</p><p>此版管理面板為開發測試用途。</p>');
    }
    catch (e) {
        toast('讀取管理資料失敗');
    } };
    $('hubOnline').onclick = () => hubModal('連線對戰', '<p>' + (ready ? 'Google 已登入。即時配對伺服器尚未開放。' : '訪客無法參加連線對戰。請先使用 Google 帳號登入。') + '</p>');
    const prevGameMenu = gameMenu;
    gameMenu = function () { prevGameMenu(); if ($('pvpMode')) {
        $('pvpMode').disabled = !ready;
        $('pvpMode').querySelector('small').textContent = ready ? '尚未開放・需多人伺服器' : '訪客不得連線';
    } };
    function initial(name) { let p = normalizeProfile(null); p.name = String(name || '森林旅人').slice(0, 16); p.ownedDecks = []; p.starterPending = true; p.forestIntro = 'name'; return p; }
    async function migrate(exclude) {
        const a = accounts.filter(a => a.id !== exclude && parse(accountKey(a.id)));
        if (exclude !== guestId && parse(accountKey(guestId)))
            a.push({ id: guestId, name: '森林訪客', hash: '' });
        if (legacyProfile && !a.length && await window.FCDialog.confirm('發現舊版未綁定帳號的存檔，是否匯入？'))
            return normalizeProfile(legacyProfile);
        if (!a.length || !await window.FCDialog.confirm('是否將舊版的本機進度複製到此新帳號？原本的進度會保留。'))
            return null;
        const name = await window.FCDialog.prompt('請輸入要匯入的舊帳號名稱：\n' + a.map(x => x.name).join('、'));
        if (name === null)
            return null;
        const x = a.find(x => x.name === name);
        if (!x)
            throw Error('找不到這個本機帳號');
        if (x.hash) {
            const pass = await window.FCDialog.prompt('輸入原本帳號密碼','',{password:true});
            if (pass === null || await passHash(pass, x.salt) !== x.hash)
                throw Error('舊帳號密碼錯誤');
        }
        const p = snapshot(x.id);
        for (const k of slots) {
            if (p._fcMatches[k])
                p._fcMatches[k].owner = exclude;
        }
        return p;
    }
    function store(id, p) { if (!p || typeof p !== 'object' || Array.isArray(p))
        throw Error('雲端存檔格式不正確'); const { _fcMatches, ...rest } = p; localStorage.setItem(accountKey(id), JSON.stringify(rest)); if (_fcMatches && typeof _fcMatches === 'object')
        for (const k of slots) {
            const x = _fcMatches[k];
            if (x?.owner === id && x?.game?.state?.players?.length >= 2)
                localStorage.setItem(mkey(id, k), JSON.stringify(x));
            else if (x === null)
                localStorage.removeItem(mkey(id, k));
        } }
    function setPending() { localStorage.setItem(pkey(uid), JSON.stringify({ revision: rev })); dirty = true; }
    function schedule() { clearTimeout(timer); timer = setTimeout(sync, 5000); }
    function changed() { if (!uid || activeAccount !== uid || blocked)
        return; try {
        const sig = signature(snapshot(uid));
        if (sig && sig !== baseline) {
            setPending();
            say('等待雲端同步');
            if (ready && !timer && !busy)
                schedule();
        }
    }
    catch {
        say('本機儲存空間不足，請勿清除資料');
    } }
    window.FCCloudDirty = changed;
    const oldSave = saveProfile;
    saveProfile = function (...a) { const ok = oldSave(...a); if (ok)
        changed(); return ok; };
    async function sync() {
        clearTimeout(timer);
        timer = null;
        if (!ready || !uid || busy || blocked)
            return;
        changed();
        clearTimeout(timer);
        timer = null;
        if (!dirty)
            return;
        const id = uid, p = snapshot(id);
        if (!p)
            return;
        const sig = signature(p);
        busy = true;
        try {
            const { data, error } = await db.from('fluffy_saves').update({ payload: p, revision: rev + 1, updated_at: new Date().toISOString() }).eq('user_id', id).eq('revision', rev).select('revision').maybeSingle();
            if (error)
                throw error;
            if (!data) {
                blocked = true;
                cloudSyncError = '存檔版本衝突，本機資料已保留';
                say('存檔衝突・本機資料保留，重新登入可選擇雲端進度');
                return;
            }
            cloudSyncError = '';
            rev = Number(data.revision);
            baseline = sig;
            dirty = signature(snapshot(id)) !== sig;
            if (dirty)
                setPending();
            else
                localStorage.removeItem(pkey(id));
            say(dirty ? '等待雲端同步' : 'Google・雲端已同步');
        }
        catch (e) {
            cloudSyncError = String(e?.message || '同步請求失敗');
            say('同步失敗・本機已暫存');
        }
        finally {
            busy = false;
            if (dirty && !blocked && ready)
                schedule();
        }
    }
    window.FCAdoptGacha = function(receipt,owner){if(!ready||owner!==uid||owner!==activeAccount||!receipt?.profile)throw Error("帳號已變更");if(Number(receipt.revision)<=rev)return;if(busy||blocked||Number(receipt.revision)!==rev+1)throw Error('抽獎已在伺服器結算，請重新登入同步結果');clearTimeout(timer);timer=null;store(owner,receipt.profile);profile=normalizeProfile(receipt.profile);rev=Number(receipt.revision);baseline=signature(snapshot(owner));dirty=false;localStorage.removeItem(pkey(owner));refreshHub();};
    window.FCCloudFlush = async () => { for (let i = 0; i < 6; i++) {
        if (!ready || blocked)
            return false;
        if (!busy) {
            await sync();
            if (!dirty && !busy && !blocked)
                return true;
        }
        await new Promise(r => setTimeout(r, 250));
    } return !dirty && !busy && !blocked; };
    async function enter(session) {
        if (!session?.user || entering || launchingGuest || signingOut || activeAccount === guestId || ready && uid === session.user.id)
            return;
        entering = true;
        window.FCLoad?.beginAuth();
        google.disabled = guest.disabled = true;
        loginError('Google 驗證成功，正在讀取雲端存檔…');
        uid = session.user.id;
        blocked = false;
        dirty = false;
        baseline = '';
        try {
            const { data, error } = await db.from('fluffy_saves').select('payload,revision').eq('user_id', uid).maybeSingle();
            if (error)
                throw error;
            let p;
            if (data) {
                rev = Number(data.revision);
                if (!Number.isSafeInteger(rev) || rev < 0)
                    throw Error('版本格式不正確');
                p = data.payload;
                const local = snapshot(uid), pend = parse(pkey(uid));
                if (pend && local) {
                    if (Number(pend.revision) === rev) {
                        p = local;
                        dirty = true;
                    }
                    else {
                        if (!await window.FCDialog.confirm('本機與雲端存檔版本不同。確定要讀取雲端？你的本機進度會另外備份，不會直接刪除。'))
                            throw Error('未覆蓋本機進度；請重新登入選擇。');
                        localStorage.setItem('fluffy-cloud-conflict:' + uid + ':' + Date.now(), JSON.stringify(local));
                        localStorage.removeItem(pkey(uid));
                    }
                }
                baseline = signature(data.payload);
            }
            else {
                p = await migrate(uid) || initial(session.user.user_metadata?.full_name);
                p._fcRankWalletNet = 0;
                p._fcMailTotals = {};
                rev = 0;
                const r = await db.from('fluffy_saves').insert({ user_id: uid, payload: p, revision: 0 });
                if (r.error)
                    throw r.error;
                baseline = signature(p);
            }
            if (p?.starterPending && !p.forestIntro)
                p.forestIntro = 'name';
            store(uid, p);
            ready = true;
            await activateAccount({ id: uid, name: p.name });
            if (activeAccount !== uid || $('home').classList.contains('hidden'))
                throw Error('遊戲初始化未完成');
            setAdmin(false);
            loginError('');
            say('Google・雲端已連線');
            changed();
            window.FCRefreshRank?.();
            window.FCRefreshServer?.();
            window.FCRefreshSocial?.();
            if (dirty)
                schedule();
            try {
                const r = await db.rpc('fluffy_is_admin');
                if (ready && uid === session.user.id)
                    setAdmin(!r.error && r.data === true);
            }
            catch {
                setAdmin(false);
            }
        }
        catch (e) {
            ready = false;
            uid = null;
            setAdmin(false);
            if (activeAccount !== null && !g)
                showLogin();
            loginError('雲端登入失敗：' + (e.message || String(e)));
            google.disabled = guest.disabled = false;
        }
        finally {
            entering = false;
            window.FCLoad?.endAuth();
        }
    }
    guest.onclick = async () => {
        if (entering || launchingGuest)
            return;
        launchingGuest = true;
        window.FCLoad?.beginAuth();
        guest.disabled = google.disabled = true;
        try {
            if (!parse(accountKey(guestId)))
                store(guestId, await migrate(guestId) || initial('森林訪客'));
            ready = false;
            uid = null;
            setAdmin(false);
            await activateAccount({ id: guestId, name: '森林訪客' });
            say('訪客・僅本機存檔');
            loginError('');
        }
        catch (e) {
            if (activeAccount === guestId && !g)
                showLogin();
            loginError(e.message || '訪客登入失敗');
        }
        finally {
            launchingGuest = false;
            window.FCLoad?.endAuth();
            guest.disabled = false;
            google.disabled = false;
        }
    };
    $('switchAccount').onclick = async () => {
        if (!uid) {
            showLogin();
            say('');
            setAdmin(false);
            return;
        }
        if (g || signingOut)
            return;
        signingOut = true;
        await sync();
        if ((dirty || busy || blocked) && !await window.FCDialog.confirm('雲端尚未同步完成，本機進度已保留。確定返回登入畫面？')) {
            signingOut = false;
            return;
        }
        try {
            const r = await db.auth.signOut({ scope: 'local' });
            if (r.error)
                throw r.error;
            ready = false;
            uid = null;
            dirty = false;
            blocked = false;
            clearTimeout(timer);
            timer = null;
            setAdmin(false);
            say('');
            showLogin();
            google.disabled = guest.disabled = false;
        }
        catch (e) {
            toast('登出失敗：' + e.message);
        }
        finally {
            signingOut = false;
        }
    };
    google.onclick = async () => {
        if (!db) {
            loginError('Google 登入服務尚未載入，請檢查網路後重新整理；仍可使用訪客登入。');
            return;
        }
        if (entering)
            return;
        google.disabled = true;
        loginError('正在連接 Google…');
        try {
            const { data, error } = await db.auth.getSession();
            if (error)
                throw error;
            if (data.session) {
                await enter(data.session);
                return;
            }
            const r = await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: SITE } });
            if (r.error)
                throw r.error;
        }
        catch (e) {
            loginError('Google 登入失敗：' + (e.message || String(e)));
            google.disabled = false;
        }
    };
    setInterval(() => { if (ready) {
        changed();
        if (dirty && !busy && !blocked)
            sync();
    } }, 30000);
    window.addEventListener('online', sync);
    document.addEventListener('visibilitychange', () => { if (document.hidden) {
        window.FCSaveMatch?.();
        changed();
        sync();
    } });
    window.addEventListener('pagehide', () => { window.FCSaveMatch?.(); changed(); });
    const hash = new URLSearchParams(location.hash.slice(1)), query = new URLSearchParams(location.search), oauthError = hash.get('error_description') || query.get('error_description') || hash.get('error') || query.get('error');
    if (oauthError)
        loginError('Google 登入回傳失敗：' + oauthError);
    function init() {
        try {
            db = window.supabase.createClient(URL, KEY, { global: { fetch: (input, options = {}) => fetch(input, { ...options, signal: options.signal && AbortSignal.any ? AbortSignal.any([options.signal, AbortSignal.timeout(15000)]) : AbortSignal.timeout ? AbortSignal.timeout(15000) : options.signal }) }, auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
            db.auth.onAuthStateChange((event, session) => { if (session && (event === 'INITIAL_SESSION' || event === 'SIGNED_IN'))
                setTimeout(() => enter(session), 0); if (event === 'SIGNED_OUT' && !signingOut && !launchingGuest && ready) {
                ready = false;
                setAdmin(false);
                say('登入已失效・本機進度保留，請重新登入');
            } });
            db.auth.getSession().then(async ({ data, error }) => { if (error)
                throw error; if (data.session)
                await enter(data.session);
            else if ((hash.has('access_token') || query.has('code')) && !oauthError)
                loginError('Google 回傳後尚未建立登入工作階段，請再試一次。'); }).catch(e => loginError('Google 登入確認失敗：' + e.message)).finally(()=>window.FCLoad?.authReady());
        }
        catch (e) {
            loginError('Google 登入服務載入失敗，仍可訪客遊玩。');
            window.FCLoad?.authReady();
        }
    }
    if (window.supabase)
        init();
    else {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
        script.async = true;
        script.onload = init;
        script.onerror = () => { if (!activeAccount)
            loginError('無法載入 Google 登入服務，仍可訪客遊玩。'); window.FCLoad?.authReady(); };
        document.head.append(script);
    }
})();
