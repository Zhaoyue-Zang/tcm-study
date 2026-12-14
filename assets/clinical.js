/* Individual study scenes. Text follows the question's intended direction.
   Each line = item, anatomical plate, motion, scene title, two focal labels, reveal, memory cue. */
;(()=>{'use strict'
const records=`
176 skull shimmer 囟门如窗 骨未合 髓未充 肾气不足 囟门这扇窗关得迟，联想肾主骨生髓
177 pulseWeak sink 水下细丝 沉而细 按无力 弱脉 细丝沉在水底，重按下去仍无力
178 pulseTight ice 绳索绷紧 寒与痛 宿食 紧脉 紧绳缠住寒与痛，还要带上宿食
179 colon damp 赤白相兼 脓与血 湿与热 湿热痢疾 便下赤白相间，抓住脓血辨湿热痢
180 faceTilt flash 口眼偏斜 突然昏仆 偏侧麻木 中风 一侧口眼歪，一侧手足麻，突发是线索
181 eye glint 眼中见神 望双目 察神采 望眼神 望神先看双眼，眼里的光是记忆点
182 lamp flicker 临熄忽亮 垂危 短暂好转 假神 残灯忽亮又暗，危重时短暂好转是假神
183 eyeTwist turn 另看神乱 神志错乱 单独分类 神乱 神乱讲的是神志失常，别排进旺衰梯级
184 lamp shimmer 灯油与光 精气如油 神如光 精气 把精气想成灯油，油足才能照出神采
185 eyeDim moon 目光渐暗 困倦 少气懒言 少神 病久眼神黯，困倦懒言提示少神
186 faceMask flicker 两颊浮红 病情危重 红如妆 假神 危重时脸上忽然浮红，像扑上两团妆
187 lampDim smoke 油少灯暗 神采减 精力弱 正气已伤 灯光渐暗是少神，追到灯芯看正气
188 lampDim sink 失去光泽 精气受损 神采减退 精气轻损 精气已有轻损，不能把它当作得神
189 lamp glint 油足灯明 目有光 神清晰 正气充盛 眼里有光，神志清楚，正气充盛
190 facePale blood 苍白无华 目干涩 经量少 血虚 面白无华又目涩经少，记住血不荣面
191 faceBlush moon 午后颧红 两颧红 盗汗 阴虚内热 热色只落两颧，夜里还伴潮热盗汗
192 faceGold glint 常色有泽 黄为底 红透出 微黄透红 薄绢底微黄，气血的红从下面透出
193 faceOrange sun 橘色辨黄 身黄目黄 鲜明如橘 阳黄 身目一起黄，亮得像橘皮就是阳黄
194 faceYellow damp 黄色与湿 脾失运 湿停留 脾虚湿阻 土色易记黄，脾失运化就容易留湿
195 faceBlue flash 三处青紫 眉间鼻部 唇沟 惊风面色 从眉间经鼻到唇沟，一条青紫线
196 faceWither dry 失泽萎黄 脾胃气虚 黄而无泽 萎黄 缺少濡养的麦穗，发黄还失了光泽
197 faceBlush moon 面白辨非 阴液不足 颧部偏红 阴虚证 阴虚常见两颧潮红，问面白要排除它
198 faceBlue2 rain 青色辨非 面色青 找例外 痰饮 题干要找青色主病之外的痰饮
199 facePale dry 失去血色 苍白 无华 血虚 面如白纸又失光华，想到血不荣面
200 facePale sink 苍白辨血 血色减 面色白 血虚 看面部红色褪去，抓住苍白辨血虚
201 faceDark clot 黑与甲错 面色黑 皮如鳞 血瘀日久 黑色加鳞片般粗糙，联想日久血瘀
202 faceBlush fever 面白除外 阴虚内热 两颧潮红 阴虚证 见到除外先反问，阴虚更常见什么红
203 faceBlue2 ice 由青识病 寒与痛 瘀与惊 寒痛瘀惊 面色青记四个字，寒、痛、瘀、惊
204 eyeRed fever 白睛属肺 白睛赤 红如火 肺火 先找到变红的是眼白，再从白睛联肺
205 ear dry 耳轮焦黑 干枯 焦黑 肾精亏虚 耳是肾窍，耳轮干黑像枯叶失去濡养
206 facePuff rain 黄而虚浮 面色黄 兼虚浮 脾虚湿盛 面黄再看肿不肿，虚浮提示湿盛
207 finger shimmer 指纹三关 食指 根部一节 风关 从指根向指尖数，第一道门是风关
208 nose ice 风寒在表 身痛恶寒 清涕白苔 风寒束表 冷风吹到表，鼻流清涕，身痛又恶寒
209 lungs haze 原题待核 痰色白 质地稀 待核对 痰的质地与旧解析有疑问，暂不记答案
210 stomach ice 中焦失温 脾胃虚寒 运化弱 大便溏薄 中焦火力不足，水谷失运，大便溏薄
211 tongueSplit water 苔上水分 左润 右燥 舌苔润燥 看舌上水光，苔润苔燥反映津液存亡
212 tongueDry dry 津少舌干 缺少津液 苔偏干 津伤 问谁通常不见腻苔，抓住津伤后的干
213 tonguePrick flash 颗粒与动作 芒刺凸起 归舌形 芒刺 舌面起刺是形状改变，不是舌的动作
214 lungs dry 干咳与潮热 干咳少痰 潮热盗汗 肺阴亏虚 肺失濡润而咳，阴亏再添潮热盗汗
215 headTop rise 头顶归经 痛在巅顶 伴目胀 厥阴经 头顶像山巅，巅顶头痛联想到厥阴
216 faceTired rain 湿重如裹 头身困重 舌淡苔腻 湿阻 湿毛巾裹住头身，沉重兼苔腻
217 headHeavy rain 湿重压顶 湿邪困阻 气机不畅 重痛 头上像压着湿布，疼痛还带沉重感
218 speech turn 狂躁之言 语无伦次 狂躁不安 狂言 言语失序又伴狂躁，合起来记狂言
219 faceMask ice 外红内寒 面浮红 尿清长 真寒假热 浮红像化妆，小便清长露出里寒
220 gate alternate 寒热的门轴 半表 半里 少阳病证 门轴往来转，少阳介于表与里之间
221 tongueHot fever 实热耗津 高热喜冷 舌红苔干 实热证 热盛耗津，口渴、小便短赤、大便秘结
222 bladder ice 清长辨寒 色清 量多 寒证 记住清与长，寒证小便像清水长流
223 colon ice 热证辨非 水分偏多 便稀溏 大便稀溏 热盛易耗津，稀溏便是本题排除项
224 tongueHot dry 舌红苔黄 喜冷饮 便干结 热证 口渴、便干、舌红苔黄，三处见热
225 tonguePale sink 虚证同色 气血不足 阳气不足 舌淡 气虚、阳虚、血虚，共同记住淡舌
226 pressure squeeze 按下去看 发病缓急 喜按拒按 疼痛性质 辨疼痛虚实，问性质、缓急和喜按拒按
227 scales fade 正气不足 气阳不足 阴血亏虚 虚证 先想正气不足，再分气短畏寒与虚热
228 gate together 寒热同来 恶寒 发热 表里辨别 区分表里先问恶寒发热是否一起出现
229 gate together 辨病位 有无恶寒 是否发热 表里之分 看到病位两字，先问恶寒发热有无
230 yin orbit 八纲总领 表里寒热 虚实 阴阳 八纲六项分两边，阴阳在上总领全局
231 sun fever 阳盛喜凉 身热喜凉 狂躁不安 阳证 身上热得想凉快，神情也躁动不安
232 sun dry 阳明双大 身大热 口大渴 阳明病 阳明热盛记两个大，身大热、口大渴
233 gate together 太阳伤寒 恶寒 同时发热 寒热并见 太阳伤寒像两声齐响，恶寒发热同现
234 gate alternate 少阳往来 寒时 热时 寒热往来 少阳像门轴，寒与热一来一去
235 sun water 气分四大 大热大汗 大渴脉洪 气分大热 大热大汗大渴脉洪大，四大锁定气分
236 tongueCrimson moon 热入营分 夜热更甚 舌红绛 热伤营阴 夜间热深一层，舌红绛兼斑疹隐隐
237 heart ice 心阳不足 阳虚偏寒 失眠少见 心阳虚证 反问哪证少见失眠，心阳虚偏寒
238 headWind wind 风动则摇 眩晕欲仆 项强肢颤 肝阳化风 眩晕加肢颤，像树在大风中摇动
239 kidneys glint 腰为肾府 腰部 脏腑联系 肾 腰为肾之府，腰痛题先认这对联系
240 stomach acid 嗳腐吞酸 食积线索 酸腐气味 嗳腐吞酸 嗳气有腐味又吞酸，本题先联想食积
241 kidneys ice 肾阳虚寒 腰膝酸软 精冷不育 肾阳虚证 腰膝指向肾，精冷把判断落在阳虚
242 heart fade 阳气欲脱 阳气衰微 心神失养 心阳虚脱 心阳欲脱重在衰微，排除心烦失眠
243 colon damp 湿热下注 痢下脓血 里急后重 大肠湿热 脓血便加里急后重，湿热落在大肠
244 bladder leak 失于固摄 小便失禁 尿后余沥 肾气不固 阀门关不紧，失禁或滴沥提示肾气不固
245 heartLiver fever 两处见火 心烦舌痛 易怒目赤 心肝火旺 舌痛心烦看心火，目赤易怒看肝火
246 headCloud haze 昏蒙痰盛 神识昏蒙 痰涎壅盛 排除痰蒙 痰阻清窍见昏蒙，题问脾胃湿热要排除
247 stomach ice 生冷伤阳 过食生冷 温煦受损 胃阳虚 胃像一口锅，过食生冷易伤温煦之力
248 stomach fever 胃热上冲 灼痛即吐 牙龈肿痛 胃火炽盛 胃脘灼痛又喜冷，火热还上冲到牙龈
364 lungs damp 湿痰湿云 咳嗽 痰湿 二陈汤 湿痰像厚云罩肺，见湿痰先联二陈
368 jujube water 三味安神 甘草小麦 大枣 甘麦大枣汤 脏躁善悲联三味，甘草、小麦、大枣
369 colon fever 热深厥深 四肢厥冷 里热实证 大承气汤 外见厥冷看内里，热结于里记大承气
371 lungKidney sink 上实下虚 痰涎壅盛 腰脚弱 苏子降气汤 上面痰壅，下面脚软，苏子降气
372 lungs dry 燥痰润肺 燥痰 咳嗽 贝母瓜蒌散 痰燥抓润字，贝母瓜蒌一对记
373 lungs fever 痰热相结 热与痰 咳嗽 清气化痰丸 痰热咳嗽两件事，清气也要化痰
374 lungs together 外寒内热 外束风寒 内蕴痰热 定喘汤 外有风寒里面痰热，喘声联定喘汤
375 liverSpleen bridge 肝脾求和 肝与脾 痛而泻 和解剂 痛泻要方调和肝脾，归在和解剂
376 stomach alternate 寒热平调 寒热平调 散结除痞 半夏泻心汤 调平寒与热，再把心下的痞结散开
377 shell stop 固表敛汗 表虚 汗出 牡蛎散 想象牡蛎合紧两扇壳，固表把汗敛住
378 pill firewater 热闭开窍 清热解毒 开窍安神 安宫牛黄丸 热闭如门紧锁，安宫清热又开窍
379 jujube flood 攻逐水饮 水饮壅积 逐水而下 十枣汤 想十枚枣随着水流下，记攻逐水饮
380 stomach firewater 玉女清热 胃热 阴不足 清热剂 玉女煎遇胃热，归到清热剂中
381 heart drain 心火下移 心经热 小肠热 导赤散 从心到小肠，赤色的热让导赤散来疏导
382 faceHot wind 大头瘟 清热解毒 疏风散邪 普济消毒饮 普济消毒清热毒，还须疏风散邪
385 vessel clot 瘀血成积 血瘀 癥块 理血剂 桂枝茯苓丸化瘀消癥，分类找理血
388 headWind rise 肝阳上扰 眩晕 头痛 天麻钩藤饮 肝阳上冲头晕痛，天麻钩藤平风浪
389 pearl dry 温病后期 舌绛少苔 阴虚风动 大定风珠 温病后期阴液少，虚风动时记定风珠
390 horn water 凉肝息风 热极生风 筋脉拘急 羚角钩藤汤 羚角钩藤凉肝息风，增液再舒筋
391 pearl water 滋阴息风 阴液亏少 虚风内动 大定风珠 想象水珠压住风，滋阴才能息虚风
392 liver sink 平肝息风 平肝息风 清热活血 天麻钩藤饮 天麻钩藤先平风，还带清热与活血
393 feather wind 风疹瘙痒 消风 止痒 祛风剂 消风散见风字，风疹瘙痒归祛风
394 knee ice 久痹及虚 风寒湿痹 肝肾两虚 独活寄生汤 久痹再添肝肾虚，独活寄生记牢根
395 liver water 肝阴濡养 滋阴 疏肝 一贯煎 一条清泉贯穿肝，滋阴同时又疏肝
396 stomach rise 中气升提 补中益气 升阳举陷 补中益气汤 补足中气往上托，升阳举陷记方向
397 stomach drain 健脾渗湿 益气健脾 渗湿止泻 参苓白术散 参术把脾扶起来，茯苓渗湿再止泻
398 lungKidney water 百合固金 肺肾 阴亏 补益剂 百合固金补肺肾之阴，分类归补益
399 lungKidney glint 金水相生 滋肾保肺 止咳化痰 百合固金汤 肾水润肺金，百合固金止咳化痰
401 plum orbit 乌梅安蛔 乌梅丸 蛔虫 驱虫剂 乌梅酸，蛔得酸则静，归在驱虫剂
402 compass bridge 领路与协调 引经到病所 调和诸药 使药 一手拿地图引经，一手调和诸药
403 pill orbit 丸如圆珠 细末黏合 圆形 丸剂 细末加黏合剂，滚成圆珠就是丸
404 pot fever 炉火炼丹 矿物 烧炼 丹剂 矿物入炉见高温，烧炼成丹记剂型
405 liver sink 镇肝潜阳 镇肝息风 滋阴潜阳 镇肝熄风汤 镇住肝风，滋阴让上亢的阳往下潜
406 root sink 重在下引 君药 下行 怀牛膝 怀牛膝是君药，记住向下引的方向
483 moonHeart flash 胆怯易惊 心胆气虚 不寐 安神定志丸 心胆气虚易受惊，安神还要定志
484 moonHeart dry 血少内热 肝血不足 阴虚内热 酸枣仁汤 肝血少、虚热扰，夜不安记酸枣仁
485 moonHeart haze 虚烦不寐 咽干口燥 脉弦细 酸枣仁汤 虚烦难眠兼咽干，弦细脉提示酸枣仁
486 heartSpleen fade 心脾两虚 心神失养 脾虚 归脾汤 心脾两虚睡不安，把思路带回归脾汤
487 moonHeart flicker 梦中易惊 胆怯心悸 易惊醒 安神定志丸 胆怯、心悸、梦中易醒，安神定志
488 moonHeart fever 病后难眠 血虚 肝热 琥珀多寐丸 先看病后，再看血虚肝热，记琥珀多寐
489 moonHeart rise 阳浮不寐 血虚 虚烦 酸枣仁汤 血虚托不住阳，虚烦不寐联酸枣仁
490 heartKidney fever 心肾不交 心悸不眠 五心烦热 黄连阿胶汤 上心悸下耳鸣，烦热不眠联黄连阿胶
491 liver fever 肝火扰眠 急躁目赤 彻夜难眠 龙胆与龙荟 两个龙字泻肝火，龙胆泻肝、当归龙荟
492 moonHeart turn 阳不入阴 肝阳扰动 心脾劳伤 心肾不交 肝阳扰，心脾伤，心肾不交夜难眠
493 organs moon 不寐四脏 心与脾 肝与肾 心脾肝肾 想一轮月亮照四脏，心脾与肝肾
494 lampDim fade 昏仆欲脱 息低肢冷 汗多 参附汤加减 旧题见口张肢冷汗多，记虚脱与参附
495 calendar stop 便秘辨非 间隔天数 个人习惯 间隔两天以上 单凭间隔两天以上，不能判断便秘
496 cycle damp 经迟痰湿 经少黏稠 呕恶痰湿 燥湿化痰养血调经 经迟色淡质黏，燥湿化痰兼养血调经
497 cycle turn 周期不定 肾虚肝郁 脾气虚弱 冲任失调 经期忽早忽晚，把肾肝脾三个环想全
498 shell glint 软坚散结 甲壳类 本题分类 鳖甲 想到鳖甲那片硬壳，联记软坚散结
499 liver fever 气郁发热 气郁 郁而化热 丹栀逍遥散 气郁发热给逍遥散添两字，丹栀
500 sun damp 热被湿困 身热不扬 头身困重 湿郁发热 像太阳藏在湿云里，热不扬又身重
501 lampDim rise 劳则热甚 益气健脾 劳后加重 甘温除热 越劳越热兼气短，益气健脾甘温除热
502 scales firewater 内伤发热 解郁滋阴 温阳养血 四类治法 郁散、阴滋、肾阳温、血养，分四路记
503 belly damp 鼓胀攻逐 水停 热结 水热蕴结 攻逐对应哪种鼓胀，抓水和热两字
504 heart dry 热后心悸 热病后期 心阴受损 生脉散 热退心阴受损，心悸联想到生脉散
505 liver squeeze 胁痛辨非 肝郁气滞 以胀为主 痛处拒按 气滞多胀痛走窜，本题排除痛处拒按
506 lungs haze 原题待核 直接病位 相关脏腑 待核对 先区分直接病位和相关脏腑，再核原题
507 liverLung rise 肝火犯肺 清肝降火 泻肺止咳 肝火犯肺 怒后肝火上冲肺，清肝降火泻肺止咳
509 lungs dry 燥咳少痰 咽干口燥 痰黏难咯 燥邪伤津 燥邪来袭耗肺津，咽干痰少还难咯
510 lungKidney bridge 虚喘辨位 肺主气 肾纳气 肺肾 一上一下看虚喘，上肺主气下肾纳气
511 lungs together 外寒里热 感寒起病 喘咳黄痰 表寒肺热 外面受寒，里面咳黄痰，分两层看喘
512 lungs fade 声低气怯 咳声低 自汗畏风 生脉合补肺 喘声低弱又自汗，生脉散合补肺汤
513 lungs fever 痰热郁肺 清热化痰 宣肺平喘 肺热与痰 先清热化痰，再把肺气宣开以平喘
514 lungKidney fade 正虚喘脱 扶阳固脱 镇摄肾气 固脱纳气 记住两头，扶阳固脱还须镇摄肾气
515 lungSpleen bridge 哮病气虚 肺气虚 脾气虚 六君子汤 哮病肺脾同气虚，六君子来扶两脏
516 lungs wind 肺气虚耗 喘促气短 肺气不足 生脉合补肺 肺气虚耗喘无力，生脉散合补肺汤
517 lungKidney sink 肾虚不纳 金匮配参蛤 都气配生脉 两组合方 金匮肾气配参蛤，七味都气配生脉
518 lungKidneyHeart fade 喘脱三脏 肺气欲竭 心肾阳衰 肺心肾 肺气将竭，心肾阳衰，三脏同看喘脱
519 lungs ice 喘因辨非 喘证成因 题库分类 肺气虚冷 本题按旧库分类，反向选肺气虚冷
520 headWind sink 肝阳上扰 头痛而眩 急躁口苦 平肝潜阳 头痛眩晕兼口苦易怒，平肝再潜阳
521 headBoth glint 头痛归经 侧头少阳 巅顶厥阴 侧与顶 手指侧面记少阳，移到头顶记厥阴
522 headWind wind 外感头痛 外邪侵袭 头为高位 风邪 风先吹到高处，外感头痛以风为主
523 heart moon 阴虚火旺 心悸烦躁 睡眠少 心悸少寐 阴虚生热扰心神，心悸烦躁睡不安
524 scales bridge 心悸首辨 正气不足 邪气阻滞 虚与实 心悸先过天平这一关，先辨虚实
525 jujube moon 悲忧善哭 神志恍惚 善悲欲哭 甘麦大枣汤 易惊善悲又纳少，想起甘麦大枣汤
526 heart water 火热不显 阴虚 心悸 天王补心丹 心悸阴虚但火不显，天王补心来联想
527 headWind turn 感冒辨非 风寒可痛 风热也可痛 头痛与否 两边都能头痛，靠痛不痛分不出寒热
528 crowd wind 时行之意 多人相继 症状相似 流行性 从一个人看到一群人，时行看流行
529 crowd fever 时行热毒 症状相类 热毒明显 清热解毒药 多人同病热毒显，银翘加味清热解毒
530 honeysuckle fever 风热感冒 疏风 清热 银翘散 风里带热，联想金银花与连翘
531 sun rain 暑湿感冒 头顶暑热 身上湿气 新加香薷饮 夏日骄阳遇雨雾，暑湿感冒记新加香薷
532 gate together 表寒里热 恶寒无汗 痰黄便秘 外寒内热 外层恶寒无汗，里层黄痰便秘
533 gate fade 表实里虚 发热咽痛 便溏乏力 外实内虚 咽痛发热看表，便溏乏力看里
534 calendar wind 感冒时令 春风 冬寒 春冬 四季都能感冒，题问最多记春冬
535 crowd spread 感冒病因 风邪 时行病毒 风与时行 一阵风吹过一群人，记风邪和时行病毒
536 nose wind 风寒感冒 鼻塞喷嚏 口淡不渴 荆防败毒散 风寒鼻塞又喷嚏，口不渴联荆防败毒
537 cycle ice 温通冲任 寒滞冲任 月经后期 温经汤 经迟遇寒，记温经二字暖冲任
538 cycle rise 经期提前 摄血无力 迫血妄行 气虚或血热 提前有两路，气虚拉不住、血热推着走
539 cycle fade 气虚经早 色淡质稀 纳少便溏 补中益气汤 经早色淡还乏力，补中益气把气提
540 kidneys fade 经迟兼腰酸 带下清稀 腰膝酸软 补肾益气养血调经 肾虚经迟，补肾益气兼养血调经
541 cycle fever 热迫经早 深红质稠 渴喜冷饮 凉血调经 深红量多又先至，清热降火兼凉血
542 cycle squeeze 经迟腹胀 量少暗红 小腹胀痛 肝郁气滞 暗红经迟看胀字，胀像气堵在腹中
543 cycle ice 虚寒经迟 色淡质稀 喜温喜按 阳虚寒凝 温手按着才舒服，经迟色淡辨虚寒
544 kidneys sink 精亏经迟 头晕耳鸣 腰膝酸软 肾精亏虚 上听耳鸣下看腰，合上经迟想肾精
545 cycle clot 实寒经迟 暗红有块 冷痛拒按 寒滞冲任 冷痛拒按兼暗块，寒滞冲任经来迟
546 cycle damp 经迟质黏 色淡黏稠 脘闷恶心 痰湿阻滞 经迟质黏、胃脘闷，像湿痰粘住钟摆
547 cycle turn 经期无定 早晚反复 连续三期 偏差≥七天 经来忽早忽晚，七天以上连看三期
548 cycle wind 疏肝调经 肝气郁滞 先后无定 逍遥散 肝郁让经期飘忽，逍遥疏肝助调经
549 belly flood 湿热水肿 周身浮肿 皮肤光亮 疏凿饮子 水漫全身又有热，记疏凿如开渠
550 kidneys flood 阳虚水肿 肾阳衰微 水液泛滥 真武汤 肾阳似炉火，火弱水泛联想真武
551 bladder damp 水湿浸渍 水湿弥漫 气化不利 五苓散 水湿浸渍像湿海绵，五苓利水助气化
552 belly firewater 湿热壅盛 湿与热合 水道不畅 疏凿饮子 水和热堵在一起，疏凿二字记通渠
553 lotus glint 认半枝莲 清热 解毒 半枝莲 看紫花偏向一侧，记半枝莲归清热解毒
554 lungs dry 放疗后辨证 低热烦躁 津液受损 养阴清热 低热伴津伤，养阴添水、清热降温
555 tongueBare dry 舌上辨治 舌质红 舌苔少 养阴清热 看舌红记清热，看少苔记养阴
556 colon rise 久泻气陷 久泻反复 食后脘闷 升提中气 久泻绵延兼倦怠，本题抓清阳不升
557 colon drain 久泻辨忌 泄久易虚 顾护津液 忌分利太过 泄久已伤津，分利再过如开双闸
558 bladder water 消渴治则 清热润燥 养阴生津 阴津与燥热 对燥热先清润，对阴亏要添津
559 lungs fever 上消在肺 口渴多饮 口舌干燥 肺热津伤 上消抓渴字，想肺中热盛耗干津液
560 kidneys water 下消在肾 尿浊如膏 腰膝酸软 滋阴补肾润燥止渴 尿浊腰酸看下消，滋阴补肾润燥止渴
561 scales fade 消渴病因 饮食不节 情志失调 体虚劳损 消渴三头找，饮食、体劳、情志
563 knee ice 寒痹锥痛 痛如锥刺 得温则减 乌头汤 锥刺般的冷痛，遇温缓解联乌头汤
564 stomach fade 痿证脾胃虚 脾胃虚弱 四肢失养 参苓白术散 脾胃好比粮仓，仓虚肢软联参苓白术
565 heartSpleen haze 癫证虚象 心悸淡漠 不思饮食 心脾两虚 心悸从心找，纳差从脾找，淡漠联癫证
567 heartLiverSpleen glint 癫狂辨脏 心主神 肝主疏泄 心肝脾 癫狂连三脏，心神、肝气和脾运
568 kidneys turn 髓海不足 空虚眩晕 腰膝酸软 左归丸 眩晕有空虚感，腰酸耳鸣想到左归
569 headHeavy haze 浊蒙清窍 头重如蒙 胸闷恶心 痰浊中阻 头裹湿巾、胃里翻，浊痰阻在中焦
570 lungs haze 外来邪毒 长期接触 空气污染 雾霾 看雾霾从外入，抓题干长期接触
571 vessel clot 祛邪辨法 瘀为病理 祛瘀通行 活血化瘀 把瘀想作路障，活血清障归祛邪
572 vessel water 扶正辨法 阴液不足 补其所亏 养阴生津 补回自身亏少的津液，归入扶正
573 stomach squeeze 气滞腑实 上腹胀痛 痞闷便秘 六磨汤 胀满又便秘，联想六磨行气导滞
574 tongueBare dry 五心烦热 低热心烦 咽干口燥 养阴生津 五心烦热又咽干，抓住津少阴亏
575 scales fade 正虚易感 正气虚弱 邪气易入 正气虚弱 邪之所凑，其气必虚，先看正气
576 gate wind 四时八风 四季风邪 客于经脉 外感六淫 把四时八风看作门外来客，记外感
577 crowd haze 环境线索 搬入新家 接触环境 外来邪毒 新居是题中的环境提示，记外来邪毒
578 stomach wind 肝气犯胃 胀连胸胁 频频嗳气 柴胡疏肝散 胃胀一路牵到胁，嗳气频频记疏肝
579 stomach ice 虚寒胃痛 隐痛喜按 吐清畏冷 黄芪建中汤 喜暖喜按又吐清水，记黄芪温建中焦
580 stomach acid 食积胃痛 胀痛拒按 嗳腐吞酸 保和丸 吞酸带腐味，食物堵在胃里想到保和
581 heart clot 胸痹病机 心脉不通 不通则痛 心脉痹阻 把痹字记成闭，胸痹关键是心脉不通
582 heart rise 胸痹扶正 脏腑偏衰 推动不足 补益心气 题问纠偏补哪里，想心气推动血行
583 heart ice 胸痹待核 寒可诱发 原题存疑 核对教材 寒邪也可诱发胸痹，原题排除项待核
584 heart flicker 心气不足 心胸隐痛 时作时止 气虚胸痹 想灯火忽亮忽暗，隐痛也时作时止
585 heart ice 阳痹胸痛 心胸绞痛 得寒加重 胸阳痹阻 一根寒绳绞紧胸口，记得寒痛重
586 torso spread 胸痛放射 咽喉肩背 胃脘部 左上臂内侧 胸口向上连喉肩背，向下及脘，左臂内侧
587 kidneys rain 寒湿腰痛 腰冷重着 阴雨加重 甘姜苓术汤 腰像挂湿沙袋，遇雨加重联甘姜苓术
588 kidneys ice 腰冷重着 转侧不利 静卧不减 甘姜苓术汤 冷重腰痛翻身难，卧不减联甘姜苓术
589 calendar turn 鼓胀疗程 攻逐法 一疗程 五至七天 题问攻逐一疗程，日历圈住五到七
590 belly blood 变证警示 鼓胀病 严重变证 大出血 鼓胀问到严重变证，记住大出血
591 belly stop 鼓胀饮食 饮食辨非 题问不宜 粗纤维饮食 题干圈住不合适，本题选粗纤维饮食
592 liverSpleenKidney bridge 鼓胀辨脏 肝失疏泄 脾失运化 肝脾肾 鼓胀三脏串起来，肝疏、脾运、肾化
593 belly flood 鼓胀病机 肝脾肾损 腹中停聚 气瘀水 三脏受损、三物停腹，气滞血瘀水停
594 belly rain 鼓胀辨因 独立病因 题问除外 感受湿邪 本题辨独立病因，排除单感湿邪
595 nose blood 血热紫斑 紫斑鼻衄 舌红苔黄 十灰散 紫斑加鼻衄，红舌黄苔联想十灰
596 teeth water 齿衄在肾 齿为骨余 肾主骨 知柏地黄丸 从齿追到骨再追到肾，联知柏地黄
597 teeth fever 齿衄胃火 齿龈红肿 鲜红口臭 胃火炽盛 鲜红齿衄兼口臭，想胃火沿经上炎
598 stomach blood 吐血胃热 夹食物渣 脘胀便秘 泻心汤合十灰散 夹食辨吐血，胃热联泻心汤合十灰散
599 lungs blood 咳血三证 燥热伤肺 肝火犯肺 阴虚肺热 咳血抓肺中热，燥热、肝火、阴虚热
600 kidneys leak 肾失封藏 精关不固 精液外泄 肾失封藏 想仓门没关牢，遗精抓肾失封藏
601 plum squeeze 气滞痰郁 气不畅 痰郁结 半夏厚朴汤 气和痰在咽中打结，联半夏厚朴汤
602 moonHeart fade 心神耗伤 郁证心虚 心神失养 甘麦大枣汤 郁久耗伤心神，记甘麦大枣养心
603 eye rain 悲忧善哭 神情恍惚 时时欠伸 甘麦大枣汤 眼泪掉下来又打哈欠，记住甘麦大枣
604 liver water 肝肾阴虚 眩晕易怒 舌红少苔 滋水清肝饮 眩晕烦怒舌少苔，添肾水来清肝
605 heartLiverSpleen bridge 郁证三脏 肝失疏泄 脾失健运 心失所养 郁证串三失，肝不疏、脾不运、心失养
606 cycle damp 痰湿闭经 形体肥胖 带下量多 痰湿阻滞 月经闭而带下多，合看形胖辨痰湿
607 cycle clot 瘀滞闭经 精神抑郁 少腹胀痛 气滞血瘀 先见情郁气滞，再看少腹胀痛经闭
608 cycle fade 气血虚闭经 头晕眼花 心悸气短 气血虚弱 眼花心悸联血少，气短联气虚
609 faceOrange turn 黄疸辨非 辨阴阳 辨轻重 排除气血病位 黄疸先辨阴阳，题中排除气血病位
610 liverSpleen fade 黄退辨证 脘痞乏力 胁肋隐痛 肝脾不调 黄退以后，脘痞从脾、胁痛从肝看
611 liverSpleen haze 黄疸待核 肝胆 脾胃 原题待核 黄疸先联肝胆脾胃，原题脏腑组合待核
612 faceOrange firewater 急黄病机 湿热夹毒 热毒炽盛 急黄 黄色来势急，湿热夹毒、热毒炽盛
旧178 faceHot fever 满面通红 整脸皆红 热势较盛 外感实热 目光扫过整张脸，红满一面辨实热
旧267 stomach sink 脾失升举 食后脘胀 重坠无力 脾气下陷 脾虚再多一个坠字，箭头指向下陷
旧268 stomach fade 脾运无力 食少便溏 面黄气短 脾气虚 少吃也胀、便溏无力，先辨脾气虚
练09 sun water 白虎清热 白虎汤 清热生津 清热剂 想白虎衔来一口清泉，降热又生津
练11 gate alternate 和解少阳 小柴胡汤 表里之间 和解剂 门轴一转调和表里，小柴胡归和解
练12 gate alternate 寒热往来 胸胁苦满 口苦喜呕 小柴胡汤 寒热轮换、胁苦口苦，联想小柴胡
练13 vessel clot 血瘀胸痛 痛如针刺 痛有定处 血府逐瘀汤 刺在胸中一个定点，见舌暗想血府
练20 gate wind 营卫不和 恶风汗出 脉浮缓 桂枝汤 风吹门缝漏出汗，记桂枝汤调营卫
练21 compass firewater 四方功用 白虎清热 四逆回阳 理中温中健脾 白虎清、四逆回，理中温补、血府行气活血
练39 colon sink 脾虚与下陷 脘腹坠胀 脱肛 脾气下陷 脾虚之外有坠胀、脱肛，抓住向下二字
练40 tonguePale ice 虚寒四象 畏寒肢冷 喜温喜按 舌淡胖嫩 喜温喜按舌淡胖，再摸脉沉迟无力
练41 kidneys moon 肾阳虚证 腰膝酸冷 夜尿频多 肾阳虚 腰膝冷、四肢冷，夜里频频起小便
练42 gate together 表证初起 恶寒发热 苔薄脉浮 表证 寒热同时到门外，苔薄脉浮定位表
练43 pulseFloat rise 水面浮木 轻取即得 重按稍减 浮脉 似木浮水面，轻摸即得、重按不空
练44 pulseString shimmer 如按琴弦 肝胆病 痛证与痰饮 弦脉 指下直长如琴弦，肝胆、痛、痰饮
练45 faceBlush moon 阴虚面色 两颧色红 如潮而至 两颧潮红 看两颧像潮水泛红，阴虚内热有定位`.trim().split('\n').reduce((m,line)=>{
 const [id,icon,fx,title,left,right,answer,hook]=line.split(' ');
 m[id]={icon,fx,title,left,right,answer,hook};
 return m;
},Object.create(null));
let sequence=0;
const honey='#ffe29f',mint='#99f3de',glacier='#96d9ff',coal='#122536',red='#ff846a',rgba='#fff2d8';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const g=(attrs,body)=>'<g '+attrs+'>'+body+'</g>';
const place=(x,y,k,body,rotation=0)=>g('transform="translate('+x+' '+y+') rotate('+rotation+') scale('+k+')"',body);
const mirror=body=>g('transform="scale(-1 1)"',body);
const dupe=body=>body+mirror(body);
const alpha=(o,body)=>g('opacity="'+o+'"',body);
const path=(d,fill='none',stroke='none',sw=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const pen=(d,color=honey,width=3)=>path(d,'none',color,width);
const oval=(x,y,a,b,fill,stroke='none',width=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
const dot=(x,y,r,c,b,w)=>oval(x,y,r,r,c,b,w);
const fill=id=>'url(#@'+id+')';
const grad=(id,colors,type='radialGradient')=>'<'+type+' id="@'+id+'" '+(type[0]==='r'?'cx="35%" cy="24%" r="80%"':'x1="15%" x2="90%" y1="0%" y2="100%"')+'>'+colors.split(' ').map((v,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+v+'"/>').join('')+'</'+type+'>';
const linear=(id,colors)=>grad(id,colors,'linearGradient');
const defs=grad('blueSpot','9484bc 564479 2c2958')+grad('flesh','ffe1b4 de947e 905055 4b2d42')+
 grad('red','ffb590 ec6659 a9323f 531f32')+grad('wine','ffaba1 c35a56 802641 411831')+grad('pink','ffd6ad f98a7f c85762 762b48')+
 grad('silk','fffce1 e8dbba 93c0b9 566781')+grad('black','54727c 1a3043 0c1421')+grad('jade','edffdc 75e6ca 22998e 0b3b56')+
 grad('ice','edfff8 8ed5ff 4588ca 245687')+grad('amber','ffffb7 ffb14c e44924 881433')+grad('coal','9b7886 4c3844 180e25')+
 linear('gold','fff3ce e39649 fff2b0 af6b37')+linear('vein','7b3644 ff877d 81213e')+linear('bronze','89d7be 21736c 103c4a 071927 56867b')+linear('bone','bb8672 fff5ce e8b085 795454')+
 '<radialGradient id="@shine"><stop stop-color="#ffffef"/><stop offset=".35" stop-color="#ffd786" stop-opacity=".7"/><stop offset="1" stop-color="#f8a640" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="@aura"><stop stop-color="#74f6d2" stop-opacity=".48"/><stop offset="1" stop-color="#20c298" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="@rouge"><stop stop-color="#d7192c" stop-opacity=".97"/><stop offset=".42" stop-color="#ee322d" stop-opacity=".7"/><stop offset="1" stop-color="#e74a35" stop-opacity="0"/></radialGradient>';
const anim=(values,dur=3,attr='opacity')=>'<animate attributeName="'+attr+'" values="'+values+'" dur="'+dur+'s" repeatCount="indefinite"/>';
const motion=(values,dur=3,type='translate')=>'<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" dur="'+dur+'s" repeatCount="indefinite"/>';
const breathe=(body,v='.6;1;.6',speed=3)=>g('',anim(v,speed)+body);
const rise=(body,n=10,speed=3)=>g('',motion('0 0;0 '+(-n)+';0 0',speed)+body);
const star=(x,y,s=1)=>place(x,y,s,dot(0,0,45,fill('shine'))+path('M0 -29Q3 -3 20 0Q3 3 0 29Q-3 3 -20 0Q-3 -3 0 -29',rgba));
const light=(x,y,r=20)=>place(x,y,1,dot(0,0,r*1.6,fill('shine'))+breathe(dot(0,0,r,'none',honey,2)+dot(0,0,r*.3,rgba),'.3;1;.3',2));
const trail=(d,c=mint,w=3)=>alpha(.4,pen(d,c,w))+g('stroke-dasharray="14 26"',anim('40;0',1.8,'stroke-dashoffset')+pen(d,c,w));
const arrow=(d,head,c=honey)=>alpha(.28,pen(d,coal,18))+pen(d,c,8)+g('stroke-dasharray="8 32"',anim('40;0',1.4,'stroke-dashoffset')+pen(d,rgba,3))+path(head,c,rgba,1.3);
const blue=fill('ice'),ruby=fill('red'),ivory=fill('silk'),gold=fill('gold'),skin=fill('flesh'),rose=fill('pink'),wine=fill('wine'),green=fill('jade'),bronze=fill('bronze'),bone=fill('bone'),black=fill('black');
const drop=(x,y,s=1,col=green)=>place(x,y,s,path('M0 -33C-1 -17 -20 -6 -18 9A18 18 0 0 0 18 9C20 -6 1 -17 0 -33Z',col,'#fdecc5',1.2)+pen('M-9 12Q-15 6 -8 -4',rgba,2.4));
const icy=()=>repeat(6,i=>place(0,0,1,pen('M0 0V-52M-11 -46L0 -36L11 -46M-14 -34L0 -23L14 -34',glacier,4),i*60))+dot(0,0,7,rgba);
const sun=()=>dot(0,0,75,fill('shine'))+repeat(12,i=>place(0,0,1,pen('M0 -39V-52',honey,3),i*30))+dot(0,0,29,fill('amber'),honey,2);
const crescent=path('M28 34 A49 49 0 1 1 -8 -47 A50 50 0 0 0 28 34',ivory,rgba,2)+star(23,-22,.55);
const fire=()=>path('M-16 39Q-57 14 -25 -21Q-26 -5 -18 -4C-32 -35 7 -39 -3 -72Q40 -47 24 6Q36 -5 34 -15C53 17 26 38 12 41',fill('amber'),'#ffb279',2)+rise(path('M-5 41C-17 32 -21 19 -11 8Q-12 16 -7 18Q6 1 3 -15Q32 17 8 41',honey),4,1.7);
function face(key){
 const tones={Pale:'fff8de f6dbc3 d5b59f 9b7670',Tired:'f0cf9a c9986a 925658 603849',Wither:'ddc892 c69755 97634e 573939',Blue2:'bed9ea 6594a9 534f79 332840',Gold:'fff3b7 e6be7c b4805c 76514e',Orange:'ffeb8c fbb137 cc6d1c 98422d',Yellow:'ffe59a ecc260 b88e37 785341',Hot:'ffb086 fa7658 cb3932 7a2a3c',Dark:'9c7368 705352 493139 272131',Puff:'ffe998 f1bf66 cb8447 83574c',Mask:'f8e9da e5c8bd b69499 78606d'};
 const t=key.slice(4),p=t==='Tilt',a=t==='Tired'||t==='Wither',b=t==='Puff',c=t==='Blue',f=tones[t]?fill('t'):skin;
 const eye=pen('M12 -27Q37 -46 65 -29','#492837',6)+path(a?'M12 -8Q38 -22 60 -11Q38 2 12 -8':'M12 -6Q32 -30 60 -13Q44 8 12 -6',ivory,'#613a3d',3)+oval(35,a?-10:-11,9,a?6:9,black)+dot(32,-13,2.8,rgba)+alpha(.46,pen('M19 3Q41 13 55 0','#723b43',2));
 return (tones[t]?'<defs>'+grad('t',tones[t])+'</defs>':'')+path('M-46 60L-51 108Q-109 119 -116 145Q0 171 116 145Q108 120 51 108L46 60',skin)+dupe(oval(81,8,15,32,skin,honey))+g('transform="scale('+(b?1.12:1)+' 1)"',path('M0 -122C-93 -122 -92 -59 -75 28C-73 63 -33 104 0 106C33 104 73 63 75 28C92 -59 93 -122 0 -122Z',f,honey,2)+path('M-80 2Q-85 -67 -48 -65Q26 -53 39 -80Q75 -72 80 2C113 -91 67 -143 0 -140Q-29 -151 -51 -125Q-107 -111 -80 2',black,'#769691',1.6)+alpha(.52,dupe(pen('M2 -128Q-40 -126 -59 -84M-37 -122Q-73 -107 -79 -61','#7a7472',2)))+
 (p?place(0,-5,1,eye,17):eye)+mirror(eye)+dupe(pen('M6 -5Q8 16 15 21Q19 27 5 27','#8c4949',2.2))+pen('M-4 0L-5 18',rgba,2)+
 place(0,51,1,path('M-29 0Q-12 -10 0 -7Q12 -10 29 0Q0 24 -29 0',t==='Pale'?skin:wine)+pen('M-26 0Q0 5 26 0','#713040',2),p?22:0)+
 ((t==='Blush'||t==='Mask')?breathe(dupe(oval(46,t==='Mask'?29:15,t==='Mask'?35:29,27,fill('rouge'))),'0.63;1;0.63'):c?breathe([-30,10,37].map(y=>dot(0,y,y===37?10:14,fill('blueSpot'),'#e5e9f8',1.3)).join('')):'')+
 (t==='Dark'?dupe(pen('M40 11L31 28L48 34L38 60M31 28L23 45M48 34L63 19M48 34L58 42','#352536',2)):'')+
 (t==='Gold'?star(-36,14,.5):''));
}
function clinicalEye(key){
 const blind=key==='eyeDim',r=key==='eyeRed';
 return path('M-122 5Q-4 -115 119 0Q16 110 -122 5',r?rose:ivory,'#b67361',7)+
 dupe(repeat(4,i=>place(0,(i-1.6)*9,.96,pen('M109 1L92 6L79 -1L61 5M79 -1L68 -8',r?'#b5132e':'#c9796a',r?2.2:1.2),i*5-8)))+
 g('',(key==='eyeTwist'?motion('-35 1;28 -2;-22 5;-35 1',3):'')+dot(0,0,48,blind?fill('coal'):green,coal,5)+alpha(.57,repeat(36,i=>place(0,0,1,pen('M0 -27L3 -43','#194d52',2.5),i*10)))+dot(0,0,26,black)+
 (blind?alpha(.18,dot(0,0,47,'#dcd7d0')):star(-14,-16,.75)+dot(17,9,6,rgba)))+
 pen('M-123 -14Q-19 -125 107 -32M-90 53Q-24 91 61 67','#e59473',4)+path('M-115 -47Q-30 -123 88 -88L100 -73Q-21 -100 -115 -47',fill('bone'));
}
function tongue(key){
 const hot=key==='tongueHot',p=key==='tonguePale',bare=key==='tongueBare',dry=key==='tongueDry',prick=key==='tonguePrick',split=key==='tongueSplit';
 return path('M-122 -70Q-54 -118 0 -107Q54 -118 122 -70Q0 91 -122 -70',wine,'#f79187',3)+oval(0,-54,104,35,'#390e22')+
 dupe(repeat(4,i=>place(i*22,-84,1,path('M0 0L22 1L20 21Q11 25 0 20Z',ivory,'#a98377',1.5),i*4)))+
 g('transform="scale('+(p?1.13:1)+' 1)"',path('M0 -52C35 -72 84 -59 85 10C91 90 55 124 0 126C-55 124 -91 90 -85 10C-84 -59 -35 -72 0 -52',p?skin:key==='tongueCrimson'?wine:hot||bare?ruby:rose,'#f8b79c',3)+
 alpha(bare?.03:hot?.38:.23,path('M0 -48Q65 -69 73 -4Q77 57 19 75Q-60 92 -71 10Q-73 -65 0 -48',hot?'#ffd355':ivory))+
 alpha(.4,pen('M0 -42Q-3 -14 2 76','#7b293c',3))+
 repeat(80,i=>{let a=i*2.4,r=Math.sqrt(i/80),x=70*r*Math.cos(a),y=27+77*r*Math.sin(a);return prick&&i%3===0?place(x,y,.8,path('M-6 7Q0 12 6 6L1 -10Z',wine,honey,1.3)):dot(x,y,1.8,p?'#dca09d':'#ac3b4e')})+
 ((split||dry)?pen('M4 13L23 5L41 12L55 7M40 11L43 -14L29 -23M40 11L59 38M4 60L28 42L35 25M27 42L51 64','#792635',3):'')+
 (split?drop(-45,20,.62)+drop(-23,52,.71)+pen('M0 -43V93',rgba,2):dry?'':alpha(.7,pen('M-73 -7Q-85 63 -38 93',rgba,4))));
}
function lungs(){
 const branch=pen('M-1 -124V-44Q14 -16 49 -6L85 26M46 -8L74 -38M50 -3L47 50L78 77M47 36L24 75','#945552',13)+pen('M-1 -124V-44Q14 -16 49 -6L85 26M46 -8L74 -38M50 -3L47 50L78 77M47 36L24 75',ivory,8)+pen('M60 7L92 3M47 24L72 42M47 51L43 70',honey,4);
 return dupe(path('M17 -70Q30 -104 57 -85C98 -67 120 2 115 83C111 122 67 83 21 93Q4 89 7 28Z',rose,'#ffcbb2',2.4)+pen('M12 72Q55 45 110 6','#81383c',3)+pen('M26 -69Q50 -97 76 -52',rgba,3))+pen('M-103 10L-27 21','#8e4046',3)+dupe(branch)+pen('M0 -132L.01 -44',bone,30)+repeat(7,i=>place(0,i*12-126,1,pen('M-15 0Q0 6 15 0','#94655a',3)))+dupe(trail('M0 -124V-41Q15 -16 48 -5L47 46',mint,4));
}
function liver(){
 return path('M13 18Q38 56 -4 83Q-29 94 -28 67Q-26 46 -2 31L-8 -13',green,mint,2)+path('M-108 -28Q-89 -89 -30 -80C32 -65 85 -90 129 -45C122 -15 85 25 25 27Q16 49 -36 43Q-98 116 -113 83Q-133 36 -108 -28',wine,'#ffc69c',3)+pen('M16 -66Q8 -39 27 26Q-1 67 -34 39','#581832',5)+pen('M-105 19Q-98 -71 -40 -65L-7 -61','#ffa594',4)+pen('M8 80L-5 28L-41 0M-4 30L42 11L66 -13M-29 8L-27 -12M41 10L65 14','#ffc885',7)+pen('M-1 24L-7 2L-64 -27M-10 4L21 -25M-45 -16L-71 2',glacier,4);
}
function spleen(){
 return place(0,0,1,path('M-66 -31Q-54 -129 48 -98Q101 -78 68 -49Q23 -11 35 71Q18 120 -49 93L-49 57L-61 52Q-82 21 -66 -31',wine,'#eea38a',3)+pen('M-5 -56Q-36 -24 -2 59','#7b2944',12)+pen('M78 14L-5 -4L-11 -37M48 13L-11 38',red,8)+pen('M78 31L0 9L-8 -24M45 25L0 21L-5 59',glacier,5)+pen('M-57 -29Q-47 -78 -10 -79','#ffad9a',5),29);
}
function heart(){
 return path('M-23 -31C-66 -117 42 -123 52 -65L60 -18L26 -8Q35 -92 5 -72L3 -32',ruby,'#ffb0a1',3)+pen('M-17 -88L-25 -119M4 -94L7 -127M25 -86L43 -115',ruby,15)+pen('M-51 -97L-43 -28M-25 -18Q36 -56 80 -69',blue,25)+path('M10 109C-114 54 -101 -46 -54 -53Q-23 -60 7 -36Q57 -64 79 -13Q115 89 70 115Q45 125 10 109',ruby,'#ffbd99',3)+path('M-79 -12Q-86 -83 -33 -59Q-4 -46 -16 -12Q-45 -33 -79 -12',wine)+path('M7 -31Q49 -84 68 -24L42 -19Z',wine)+pen('M7 -30Q-7 -9 -44 -8L-75 -1M-16 -13Q3 23 0 64L28 96M-14 -3Q9 9 43 -2M-2 24L-41 53M0 34L34 50L58 85M-34 -8L-56 13','#94243a',7)+pen('M4 -25Q-10 -7 -50 -4M-23 -10L-15 22L-39 48M-15 20L-5 68L12 87M-16 -9L17 4L66 -7M-10 11L53 56',honey,3.8)+pen('M30 -8C8 24 61 38 44 100M12 26L37 39M44 76L69 63',glacier,3.4);
}
function kidneys(){
 return dupe(path('M-81 -77C-150 -43 -113 88 -57 68Q-24 48 -49 15Q-69 -8 -40 -22Q-24 -47 -39 -64Q-56 -90 -81 -77Z',ruby,'#ffb489',2.5)+pen('M-99 -19Q-102 -55 -71 -64','#ffb8a1',4)+pen('M-64 -13Q-18 -9 -39 111',bone,9)+pen('M-55 -4L5 16',glacier,10)+pen('M-53 -18L0 -29',red,10)+path('M-96 -69Q-76 -113 -37 -95L-30 -60Q-65 -88 -96 -69',gold))+pen('M-8 -110L-9 68L-22 98',blue,14)+pen('M7 -110L7 68L20 98',ruby,14);
}
function stomach(){
 return path('M-49 -122C-54 -80 -24 -62 1 -52C21 -102 94 -87 100 -13C111 64 72 102 2 83Q-59 46 -81 75L-72 105L-112 111Q-144 2 -56 11Q12 30 -28 -32C-59 -51 -84 -72 -82 -122Z',rose,'#ffe0b4',3)+
 pen('M-62 -115Q-65 -68 -12 -47Q24 -22 3 21Q-13 57 -65 29Q-112 21 -96 104','#ffe4b2',4)+
 repeat(5,i=>place(8,-5,1-i*.11,pen('M10 -44C68 -76 105 3 53 60Q23 88 -23 55',i%2?'#ffb28e':'#ac3d47',4),i*6))+pen('M-64 8L-65 53','#902a44',6);
}
function colon(){
 const bow='M-81 70Q-95 34 -82 -76Q-68 -103 -4 -68Q93 -107 88 -62L86 44Q84 73 47 59Q-14 40 0 112';
 return oval(0,0,78,78,wine)+repeat(4,i=>place(0,i*28-41,.92,pen('M-64 4Q-37 -16 0 0T64 0',skin,24)))+pen('M-85 67Q-87 100 -67 100',rose,12)+pen(bow,'#813143',51)+pen(bow,rose,45)+g('stroke-dasharray="2 22"',pen(bow,'#8a3544',43))+pen(bow,'#e69078',4);
}
function bladder(){
 return dupe(pen('M-80 -125Q-97 -87 -53 -33',bone,11))+path('M-9 121V84C-9 55 -104 56 -93 -22Q-88 -99 -6 -76Q89 -102 93 -27C111 49 9 56 9 84V121Z',rose,'#fee3b4',3)+path('M-80 -15Q-47 4 -14 -12Q19 -28 81 -13Q77 40 0 55Q-74 42 -80 -15',gold,honey,1.6)+pen('M-65 -28Q-52 -66 -17 -53',rgba,4)+pen('M-16 83L16 83.1',wine,13);
}
function organPlate(key){
 const dictionary={heart,liver,lungs,spleen,kidneys,stomach,colon,bladder};
 if(dictionary[key])return dictionary[key]();
 let pair={heartKidney:[heart,kidneys],heartLiver:[heart,liver],heartSpleen:[heart,spleen],liverLung:[lungs,liver],liverSpleen:[liver,spleen],lungKidney:[lungs,kidneys],lungSpleen:[lungs,spleen],lungKidneyHeart:[lungs,kidneys,heart],heartLiverSpleen:[heart,liver,spleen],liverSpleenKidney:[liver,spleen,kidneys],organs:[heart,liver,spleen,kidneys]}[key];
 if(!pair)return '';
 const pos=pair.length===2?[[-42,-49,.71],[45,62,.68]]:pair.length===3?[[0,-63,.59],[-60,69,.53],[65,69,.53]]:[[-67,-62,.53],[64,-62,.54],[-60,67,.53],[65,67,.53]];
 return trail('M-65 -68L67 -65L65 62L-65 62Z',honey,4)+pair.map((fn,i)=>place(...pos[i],fn())).join('');
}
function anatomy(key){
 if(key.startsWith('face'))return face(key);
 if(key.startsWith('eye'))return clinicalEye(key);
 if(key.startsWith('tongue'))return tongue(key);
 if(key.startsWith('head'))return place(0,0,.92,alpha(.85,face('facePale'))+
  (key==='headTop'||key==='headBoth'?light(0,-134,24):'')+(key==='headBoth'?dupe(light(79,-37,22)):'')+
  (key==='headWind'?trail('M-144 -71C-100 -15 135 -4 142 -69Q153 -112 49 -119',mint,6)+star(102,-41,.7):'')+
  (key==='headCloud'||key==='headHeavy'?repeat(6,i=>oval(-105+42*i,-90+22*Math.cos(i),60,56,fill('aura')))+dupe(arrow('M96 -101V-41','M80 -45L96 -19L112 -45',glacier)):''));
 if(key.startsWith('pulse')){
  const isLow=key==='pulseWeak',top=key==='pulseFloat',string=key==='pulseString',tight=key==='pulseTight',y=isLow?86:top?17:49;
  return path('M-136 5Q-67 -6 15 5T136 5V110Q0 128 -136 110Z',skin,honey,2)+alpha(.4,pen('M-136 20Q-67 9 15 20T136 20',rgba,8))+
   place(0,y,1,tight?repeat(16,i=>place(i*16-121,0,1,oval(0,0,11,16,gold,'#995039',2),-38)):pen('M-135 0H135',string?honey:'#8f243e',isLow?4:string?6:14)+trail('M-135 0H135',rgba,3))+
   rise(repeat(3,i=>place(67*i-67,-97,1,path('M-32 -20L-28 71Q-26 99 0 101Q28 99 28 71L32 -24',skin,honey,1.8)+path('M-21 73V40Q0 28 21 40V73Q0 83 -21 73',rose,honey,1)+pen('M-23 17H22','#8e5348',2))),16,2.4)+light(0,y,15);
 }
 if(key==='finger')return place(-14,0,1,path('M-43 125Q-50 71 -40 34L-35 -101Q-31 -144 0 -141Q39 -143 38 -101L42 41Q91 47 102 110L88 145L-32 145Z',skin,honey,2)+pen('M-26 -63Q0 -53 29 -64M-32 -2Q-8 9 32 -1M-35 63Q0 73 32 57','#8d5250',3)+trail('M-20 66Q-34 34 -24 4','#4a4887',7)+light(2,34,32)+arrow('M119 34H68','M68 20L44 34L68 48'));
 if(key==='ear')return path('M-21 88Q-75 63 -80 -44Q-69 -136 16 -123Q99 -111 83 -24Q74 11 42 39Q14 61 19 96Q-8 148 -45 112L-49 90',skin,honey,3)+pen('M-51 -31Q-55 -109 7 -99Q82 -90 58 -25Q50 2 14 29Q-3 40 -7 75',fill('coal'),17)+pen('M-38 -39Q19 -77 28 -46Q48 -8 3 6M-32 1Q-9 -27 4 5L-28 37','#853c46',10)+oval(-20,17,13,16,black)+light(56,-64,20);
 if(key==='nose')return path('M-52 -121Q-28 -49 -89 19Q-119 63 -91 76Q-60 95 -39 80Q0 112 39 80Q60 95 91 76Q119 63 89 19Q28 -49 52 -121',skin)+dupe(oval(50,69,24,10,'#4e2833')+pen('M28 42Q24 70 60 60Q89 55 95 34','#f3b99a',5))+pen('M-8 -68Q-3 7 -19 20',rgba,6);
 if(key==='skull')return oval(0,0,105,131,bone,honey,2.5)+dupe(oval(104,0,9,24,skin)+pen('M102 -3L70 -19L48 -16L27 -35M0 80L20 93L38 89L56 103','#775043',3))+pen('M0 -130L-4 -99L5 -92L0 -60M0 2L5 31L-3 49L0 80','#6c5145',3)+path('M0 -75L34 -32L0 11L-34 -32Z',green,mint,3)+light(0,-32,37);
 if(key==='teeth')return path('M-132 -68Q0 -105 132 -68L115 75Q0 143 -115 75Z',ruby,'#ffb08a',3)+dupe(repeat(3,i=>place(i*40+21,-52,1-.08*i,path('M-22 -8L-19 27Q4 45 21 25L16 -9Q8 -39 -16 -22Z',bone,'#87625d',2)+path('M-19 61L-20 93L-15 127Q-5 142 17 130L21 65Q7 51 -19 61',ivory,'#a86559',2))))+drop(-37,50,.68,ruby);
 if(key==='knee')return path('M-41 -125L-27 -44C-112 19 -29 56 1 11C24 39 101 16 46 -37L21 -125',bone,honey,3)+path('M-46 124L-42 71Q-102 30 -47 29L-3 37Q64 0 51 58L11 78L8 124',bone,honey,3)+pen('M-61 20Q-11 60 49 24',mint,6)+oval(45,5,21,30,skin)+light(-21,24,27);
 if(key==='belly'||key==='torso'||key==='pressure'){
 const chest=key==='torso';
 return path('M-49 -127Q-46 -86 -111 -85Q-157 -79 -137 47L-91 61L-102 132Q0 159 102 132L91 61L137 47Q157 -79 111 -85Q46 -86 49 -127',skin,honey,2)+dupe(pen('M0 -60Q40 -77 88 -63M12 5Q70 22 96 -9M91 -39L99 70','#994946',3))+
  (chest?place(13,-8,.43,heart())+['M19 0L104 29','M19 0L75 -76','M19 0L-2 82','M19 0L0 -110'].map(d=>trail(d,honey,7)).join('')+light(22,0,27):
  oval(0,68,102,79,skin,'#f8a77c',2)+oval(0,77,8,7,wine)+alpha(.4,pen('M-88 61Q-70 7 -9 14',rgba,5))+(key==='pressure'?rise(arrow('M0 -96V14','M-22 13L0 51L22 13'),12):''));
 }
 if(key==='speech')return path('M-123 -12Q-69 -84 0 -63Q63 -89 123 -12Q0 163 -123 -12',ruby,'#fec598',3)+oval(0,0,96,46,'#451421')+oval(0,30,61,19,rose)+repeat(6,i=>place(i*28-70,-29,1,oval(0,0,14,16,ivory,'#8e6354')))+dupe(repeat(3,i=>place(100+i*14,0,1,breathe(pen('M0 -29Q20 -5 0 29',mint,4),'.4;1;.4',1.8+i*.4))));
 if(key==='vessel'){
 let curve='M-163 44Q-77 -64 -10 -10Q61 47 143 -64';
 return pen(curve,wine,109)+pen(curve,'#751b31',84)+pen(curve,red,72)+pen(curve,'#60152e',62)+
 repeat(7,i=>place(-130+i*40,5-16*Math.sin(i*1.21)-i*3,1,oval(0,0,16,10,ruby,'#ffd3b8',1.2)+oval(1,0,8,5,wine),i*37));
 }
 return organPlate(key);
}
function emblem(k,id){
 if(k==='moonHeart')return place(-25,-14,2.51,crescent)+place(43,27,.76,heart());
 if(k==='sun')return place(0,0,2.35,sun());
 if(k==='lamp'||k==='lampDim'){
  const dim=k==='lampDim'||id==='182';
  return oval(0,116,76,15,bronze,honey,2)+pen('M0 110L.01 29',gold,32)+path('M-122 -10Q0 183 122 -10Z',bronze,honey,3)+oval(0,-11,122,23,gold,honey,3)+oval(0,-9,100,14,black)+oval(0,-8,dim?35:93,9,fill('amber'))+pen('M0 -4L-4 -45',coal,9)+place(-2,-62,dim?.65:1.3,breathe(fire(),dim?'.1;.45;.95;.1':'.75;1;.75'));
 }
 if(k==='gate'){
  const door=path('M-95 -88L-48 -57V124L-95 146Z',bronze,honey,2)+pen('M-88 -72L-57 -51V46L-88 52ZM-88 69L-57 63V116L-88 131Z','#babc91',2)+oval(-60,57,6,9,gold);
  return path('M-113 124V-98H113V124Z',black,honey,3)+path('M-141 -109Q-91 -101 -42 -132H42Q91 -101 141 -109L120 -82H-120Z',bronze,honey,3)+dupe(pen('M-103 -84L-103.1 131',gold,12)+door)+pen('M-137 142H137M-115 131H115',honey,5)+trail('M0 -64V108')+light(0,-10,27);
 }
 if(k==='calendar'||k==='cycle'){
  const late=['496','537','542','543','545','546'].includes(id),early=['538','539','541'].includes(id),off=['606','607','608'].includes(id);
  const moving=late?'0;140;140;140;0':early?'0;-140;-140;-140;0':off?'0;0':'-75;130;-75';
  const col=['539','543','546','608'].includes(id)?rose:['542','545','607'].includes(id)?wine:ruby;
  const ring=repeat(28,i=>place(0,22,1,place(0,-73,1,dot(0,0,i===0?8:4,i===0?honey:mint)),i*360/28));
  const pointer=place(0,22,1,g('',motion(moving,5,'rotate')+pen('M0 -54V0',rgba,5)+dot(0,-67,9,honey)));
  const flow=drop(0,22,1.08,col)+(off?dot(0,22,37,'none',red,6)+pen('M-25 -3L25 47',red,6):'');
  let cycle=k==='cycle',regular=k==='calendar'&&id!=='589';
  return place(0,0,1,path('M-111 -85Q-111 -107 -90 -107H90Q111 -107 111 -85V97Q111 114 90 114H-90Q-111 114 -111 97Z',bronze,honey,3)+dupe(pen('M51 -126L51.1 -91',gold,14))+pen('M-108 -66H108',honey,3)+
   (cycle?ring+pointer+flow:
     repeat(28,i=>place((i%7)*28-84,Math.floor(i/7)*38-36,1,dot(0,0,regular?6:9,!regular&&i>=4&&i<7?honey:mint)))+(regular?'':breathe(pen('M26 -22H91',red,6)))),cycle?-8:3);
 }
 if(k==='crowd')return place(-82,-35,.51,face('facePale'))+place(82,-35,.51,face('facePale'))+place(0,25,.75,face('faceHot'));
 if(k==='scales'){
  const pan=pen('M-143 22L-83 -71L-23 22',honey,2)+path('M-143 22Q-83 96 -23 22Z',bronze,honey,3);
  return oval(0,110,91,16,bronze,honey,2)+pen('M0 104L.01 -120',gold,14)+g('',motion('-7;7;-7',7,'rotate')+pen('M-95 -72L0 -79L95 -72',gold,8)+dupe(pan)+drop(-83,0,.7)+dot(83,3,18,ruby)+dot(0,-79,19,gold));
 }
 if(k==='yin')return g('',motion('0;360',31,'rotate')+dot(0,0,111,black,honey,3)+path('M0 -110A110 110 0 0 1 0 110A55 55 0 0 1 0 0A55 55 0 0 0 0 -110',ivory)+dot(0,-55,19,ivory)+dot(0,55,19,black));
 if(k==='horn')return path('M-89 95Q3 0 97 -135Q5 47 -26 124Z',bone,honey,3)+repeat(13,i=>place(i*10-53,104-i*14,1-i*.055,pen('M-26 -21Q5 -25 28 14','#635047',4)));
 if(k==='shell'){
  if(id==='498')return oval(0,0,102,127,bronze,honey,2)+dupe(repeat(8,i=>place(0,-85+i*24,1,pen('M0 0Q41 -16 '+(72+18*Math.sin(i/2))+' 5','#81ae86',5))))+pen('M0 -111L.1 104',gold,8);
  return path('M-41 -113Q0 -144 37 -104C43 -73 177 17 76 94Q-7 144 -96 71Q-139 14 -41 -113',bone,rgba,3)+repeat(15,i=>place(-4,-95,1,pen('M0 0Q-5 80 0 '+(195-Math.abs(7-i)*6),i%2?'#845848':rgba,4),(i-7)*4.8))+path('M-26 -74Q113 21 51 84Q-17 127 -70 44Q-105 -3 -26 -74',ivory,rgba,3)+oval(-19,18,29,46,fill('coal'));
 }
 if(k==='root')return repeat(6,i=>place((i-3)*10,-14,.89,pen('M0 -39Q-12 11 5 64L-6 153',bone,6),10*i-25))+path('M-24 -95L17 -111Q41 -38 16 24L-16 126Q-31 81 -19 40Q-35 -19 -24 -95',bone,honey,2)+oval(-3,-102,21,10,gold)+repeat(8,i=>place(1,20*i-88,1-i*.08,pen('M-24 0Q-12 7 11 1','#84523a',2)));
 if(k==='jujube'||k==='plum'){
  if(k==='plum'&&id==='601')return place(0,0,.82,face('facePale'))+oval(0,108,38,27,wine,honey,3)+light(0,110,34);
  const j=k==='jujube',many=id==='379';
  const fruit=oval(0,0,61,j?86:64,j?wine:fill('coal'),'#ffc98d',2)+repeat(7,i=>place((i-3)*13,-6,1-Math.abs(i-3)*.10,alpha(.45,pen('M1 -54Q-12 -19 3 6T-6 60','#e59874',2))))+oval(-3,j?-72:-50,13,6,'#48283a')+pen('M-4 '+(j?'-72':'-50')+'L-27 '+(j?'-94':'-76'),gold,5);
  return many?repeat(10,i=>place(70*Math.cos(i*2.39),i*19-92,.41,fruit,i*21)):j?place(-48,-34,.84,fruit,-24)+place(61,-32,.75,fruit,27)+place(12,61,.96,fruit,78):place(0,0,1.46,fruit,11);
 }
 if(k==='pot')return dupe(pen('M72 115L64 54M105 23Q162 -77 71 -39',gold,15))+path('M-82 -68Q-71 -40 -106 -18Q-152 95 0 89Q152 95 106 -18Q71 -40 82 -68Z',bronze,honey,3)+oval(0,-65,93,13,gold,honey,2)+oval(0,-65,77,9,black)+pen('M-107 -7Q0 25 107 -7M-109 18Q0 51 109 18',gold,5)+rise(dot(0,-94,32,ruby,honey,2));
 if(k==='pill'||k==='pearl')return (k==='pill'?repeat(7,i=>place(0,0,1,dot(0,-101,21,wine,'#ffc397',2),i*360/7)):'')+dot(0,0,k==='pill'?74:93,k==='pill'?gold:ivory,honey,2)+star(-41,-36,1.3)+pen('M-33 53Q25 84 54 18',rgba,4);
 if(k==='honeysuckle'){
  const twig=pen('M-65 128Q-22 72 41 -52M-12 44Q-59 16 -68 -8',green,8)+dupe(path('M0 37Q37 -6 109 1Q80 52 0 37Z',green,mint,1.4)+pen('M3 36L87 7','#5c997b',2));
  const blossom=repeat(4,i=>place(0,0,1,path('M0 1C-11 -7 -28 -52 -1 -70C27 -51 7 -9 0 1',gold,honey,2),90*i))+dot(0,0,10,fill('amber'),honey,2);
  const silver=path('M0 0C11 -17 -11 -52 -3 -72Q-20 -71 -23 -78Q-28 -86 -13 -89Q-30 -105 -15 -105Q-7 -103 -4 -97Q3 -117 9 -107Q19 -104 5 -86Q26 -93 20 -77L7 -73Q-1 -58 8 -41Q18 -18 13 0Z',ivory,rgba,1.7)+repeat(4,i=>pen('M-3 -86Q11 -122 '+(14*i-17)+' -126',honey,1.8));
  return twig+place(50,-49,.92,blossom,26)+place(-74,-1,.89,silver,-21)+place(-75,5,.9,silver,11)+place(45,76,.73,blossom,-12);
 }
 if(k==='feather')return place(0,0,.98,repeat(19,i=>place(0,i*12-126,Math.sin(.36+i/8),dupe(path('M0 0Q43 -11 61 -33Q49 3 0 15',green,'#c7eccc',1))))+pen('M0 138L.1 -131',honey,4),33);
 if(k==='lotus'){
 const leaf=path('M0 0Q20 -39 92 -22Q42 3 0 0',green,mint,1)+pen('M0 0L70 -19','#479574',2);
 const fl=path('M0 0Q25 -2 41 -31C71 -66 85 -23 56 -18Q89 8 63 18Q37 21 0 0',fill('violet'),'#ddddff',2)+pen('M38 -9Q57 -28 67 -13','#fff5dc',3);
 return '<defs>'+grad('violet','fffddd 9698eb 6849bb 483876')+'</defs>'+pen('M-10 153L3 -118',green,7)+repeat(3,i=>place(-6,i*35+33,1-i*.04,dupe(leaf),i*9-13))+repeat(5,i=>place(3,i*29-98,.54+i*.12,fl,-17+i*5));
 }
 if(k==='compass')return dot(0,0,110,bronze,honey,3)+repeat(32,i=>place(0,0,1,pen('M0 -101V'+(i%4?'-92':'-80'),honey,i%4?1.8:4),11.25*i))+g('',motion('25;42;25',6,'rotate')+path('M0 -100L22 0H-22Z',gold)+path('M0 100L22 0H-22Z',ivory)+dot(0,0,12,black,honey,3));
 return anatomy(k);
}
function weather(fx,id){
 let left='',right='',base='',under='',overlay='';
 const plume=repeat(3,i=>place(0,20*i,1,trail('M-144 4Q-81 -44 4 -14T125 -13Q152 -38 126 -51Q95 -58 101 -33',mint,4.2)));
 const wave=repeat(3,i=>place(0,i*12,1,trail('M-139 0Q-104 -15 -69 0T0 0T69 0T139 0',i%2?mint:glacier,4)));
 const rain=repeat(9,i=>place(-142+35*i,0,1,g('',motion('0 -144;0 87',2+i%4*.66)+anim('0;.9;.9;0',2+i%4*.66)+pen('M0 0L-10 42',glacier,3))));
 if(fx==='alternate'||fx==='together'){
  const alt=fx==='alternate';
  left=breathe(place(0,0,.98,icy()),alt?'1;.1;1':'.84;1;.84');
  right=breathe(place(0,0,.94,sun()),alt?'.1;1;.1':'.84;1;.84');
 }else if(fx==='ice'){right=rise(place(0,0,.91,icy()));left=place(0,0,.49,icy());}
 else if(fx==='water'||fx==='leak'||fx==='drain'||fx==='damp'||fx==='rain'||fx==='flood'||fx==='acid'){
  const leaking=fx==='leak'||fx==='drain';
  const col=fx==='acid'?fill('amber'):fx==='damp'?gold:blue;
  right=rise(drop(0,0,1.15,col)+drop(30,18,.52,col),10);
  if(fx==='rain'||fx==='damp'||fx==='flood')under=rain;
  if(fx==='water'||fx==='damp'||fx==='flood')base=wave;
  if(leaking)base=g('',motion('0 -35;0 29',2)+anim('0;1;0',2)+drop(0,0,.67,blue));
  if(fx==='acid')left=rise(arrow('M0 55V0','M-16 0L0 -26L16 0',honey),9);
 }else if(fx==='dry'){
  right=g('',motion('0 0;0 -33',3.3)+anim('1;.8;0',3.3)+drop(0,0,1.08,blue));
  left=breathe(pen('M0 -28L-7 -16L13 -1L-14 18L4 42M-2 10L18 21L29 37',honey,4));
 }else if(fx==='fever'||fx==='firewater'){
  right=rise(place(0,0,.9,fire()),5,2);
  if(fx==='firewater')left=rise(drop(0,0,1.2,blue));
  under=repeat(9,i=>place(i*35-140,0,1,g('',motion('0 106;0 -122',3+i%3*.76)+anim('0;.8;.8;0',3+i%3*.76)+dot(0,0,i%3+2,red))));
 }else if(fx==='sun'||fx==='moon'){right=rise(place(0,0,.92,fx==='moon'?crescent:sun()));left=fx==='moon'?star(-6,0,.56):'';}
 else if(fx==='blood'||fx==='clot'){
  right=rise(drop(0,0,1.17,ruby)+drop(30,14,.62,wine),6,2.4);
  if(id==='595')left=dot(0,0,19,wine)+dot(21,19,10,wine)+dot(14,-25,7,wine);
  if(fx==='clot')base=repeat(5,i=>place(21*i-42,0,1,oval(0,0,13,9,wine,'#ffa999',1.8),i*31));
 }else if(fx==='rise'||fx==='sink'){
  const up=fx==='rise';
  const a=arrow('M0 65V-22','M-18 -18L0 -54L18 -18',up?honey:glacier);
  left=rise(place(0,0,.89,a,up?0:180),up?15:-15);
  right=rise(place(0,0,.89,a,up?0:180),up?15:-15);
 }else if(fx==='wind'){under=place(0,-86,1.08,plume);base=place(0,0,.78,plume);}
 else if(fx==='haze'||fx==='smoke'){
  under=rain;overlay=alpha(.65,rise(place(0,-43,1,plume),9));
 }else if(fx==='squeeze'){
  left=rise(arrow('M-55 0H-6','M-9 -16L19 0L-9 16',red),3);right=mirror(left);
 }else if(fx==='spread'){
  left=arrow('M8 0L-32 19','M-36 6L-56 32L-23 32',honey);right=mirror(left);
 }else if(fx==='bridge'){
  base=trail('M-109 -20Q0 41 109 -20',honey,6)+dupe(light(-106,-19,8));
 }else if(fx==='stop'){
  right=breathe(dot(0,0,31,coal,red,5)+pen('M-16 0H16',red,8));
 }else if(fx==='flash'){
  right=breathe(path('M8 -52L-30 6L-4 3L-15 51L30 -17L2 -12Z',gold,rgba,1.8),'.5;1;.8;1;.5',2);
 }else if(fx==='turn'||fx==='orbit'){
  under=g('',motion('0;360',18,'rotate')+trail('M-142 0A142 142 0 1 1 142 0A142 142 0 1 1 -142 0',mint,3)+dupe(star(142,0,.6)));
 }else if(fx==='glint'||fx==='shimmer'||fx==='flicker'){
  left=breathe(star(0,0,.86),'.35;1;.35',2.5);
  right=breathe(star(0,0,.66)+star(23,24,.24),'1;.3;1',2.4);
 }
 let front=place(-123,62,1,left)+place(120,-70,1,right)+place(0,122,1,base)+overlay;
 if(id==='586')front='';
 if(id==='530')front+=place(-117,70,.72,plume);
 const mini=(x,y,k)=>place(x,y,.37,emblem(k,''));
 const flame=(x,y)=>place(x,y,.65,fire());
 const blood=drop(-125,81,.69,ruby);
 const stop=dot(-120,74,25,'none',red,5)+pen('M-139 55L-101 93',red,5);
 const chills=place(-129,70,.59,icy());
 const night=place(-116,67,.63,crescent);
 const sweat=repeat(3,i=>place(-130+22*i,-34,1,g('',motion('0 0;0 58',2+i*.4)+anim('0;1;0',2+i*.4)+drop(0,0,.4,blue))));
 const pulse=trail('M-114 117H-66L-49 90L-26 136L-9 117H74',mint,4);
 switch(id){
 case '184':front+=rise(drop(-46,23,.68,gold),8);break;
 case '179':front+=blood+drop(-91,81,.67,ivory);break;
 case '243':front+=blood+drop(-94,80,.72,gold);break;
 case '191':case '练20':case '练40':front+=sweat;break;
 case '197':case '583':case '198':case '202':case '519':front+=stop;break;
 case '209':front=drop(-123,80,.91,ivory)+drop(112,-50,.71,ivory);break;
 case '210':front+=mini(-105,88,'colon');break;
 case '214':front=night+flame(109,-74)+drop(-107,107,.42,blue);break;
 case '220':front+=arrow('M-52 -10H33','M30 -25L52 -10L30 5',mint);break;
 case '221':case '224':case '235':front+=drop(-112,24,.63,blue);break;
 case '练42':case '241':case '练12':front+=pulse;break;
 case '227':front+=night;break;
 case '228':front+=trail('M-122 64Q-15 119 117 -65',honey,6);break;
 case '234':front+=g('',breathe(place(0,68,.67,icy()),'1;.1;1')+breathe(place(0,68,.61,sun()),'.1;1;.1'));break;
 case '233':front+=place(4,74,.68,icy());break;
 case '532':front+=flame(0,69);break;
 case '246':front+=drop(-104,58,.65,ivory)+drop(-132,77,.53,ivory);break;
 case '247':front+=drop(-119,33,.88,blue);break;
 case '练13':front+=light(8,0,15)+rise(place(8,0,1,path('M0 0L45 -110L55 -104Z',ivory,honey,2)),7);break;
 case '371':front+=place(-102,-63,.7,plume);break;
 case '372':front=drop(-120,56,1.25)+place(0,119,.89,wave);break;
 case '554':case '555':front=drop(-116,51,1.19)+flame(110,-68);break;
 case '574':front=drop(-116,51,.88)+repeat(5,i=>place(114,-57,.44,place(0,-62,1,fire()),i*72));break;
 case '373':front+=drop(-119,45,.8,gold)+drop(-94,84,.58,gold);break;
 case '513':front+=dupe(arrow('M8 -49L55 -7','M43 2L76 9L62 -22',mint));break;
 case '374':front+=flame(49,57);break;
 case '511':front+=drop(-49,53,.86,gold);break;
 case '385':front+=light(-17,-18,26);break;
 case '392':front+=flame(94,74);break;
 case '394':front+=place(-111,-46,.38,kidneys());break;
 case '395':front+=place(-59,99,.63,plume);break;
 case '491':front+=night;break;
 case '497':front+=place(-80,115,.33,kidneys())+place(0,115,.31,liver())+place(80,115,.34,spleen());break;
 case '499':front+=place(-70,80,.71,plume);break;
 case '509':front+=drop(-61,56,.48,gold);break;
 case '507':front+=flame(-75,37);break;
 case '522':front+=light(-41,-111,27);break;
 case '538':front+=flame(-91,-66);break;
 case '547':front+=repeat(7,i=>dot(-75+25*i,122,7,honey));break;
 case '545':case '550':front+=chills;break;
 case '553':front+=star(48,24,.53);break;
 case '558':front+=flame(-111,4);break;
 case '559':front+=drop(-126,44,.68,blue);break;
 case '561':front+=place(0,44,.68,drop(0,0,1.11,blue));break;
 case '570':front+=repeat(18,i=>breathe(dot(105*Math.sin(i*3.71),i*13-125,4+(i%3)*1.5,'#53636f','#96b8be',1),'.25;.95;.25',2.4+i%4));break;
 case '563':front+=rise(path('M-23 27L-123 -30L-132 -4Z',ivory,honey,2),8);break;
 case '564':front+=mini(106,14,'knee');break;
 case '568':front+=mini(95,18,'ear');break;
 case '571':front+=arrow('M-79 -12Q-44 -36 2 -7','M1 -22L26 2L-10 4',mint);break;
 case '579':front+=flame(-64,67);break;
 case '580':front+=repeat(8,i=>dot(53+21*Math.cos(i*2.39),9+33*Math.sin(i),8,gold));break;
 case '584':front+=pulse;break;
 case '585':front+=repeat(3,i=>place(0,15*i-14,1,pen('M-84 -32Q-64 61 74 61',glacier,5)));break;
 case '593':front+=blood+place(0,-7,.59,plume);break;
 case '596':case '597':front+=drop(66,-12,.57,ruby);break;
 case '603':front+=g('',motion('0 0;0 70',2.4)+anim('0;1;0',2.4)+drop(-55,55,.63,blue));break;
 case '604':front+=night;break;
 case '608':front+=pulse;break;
 }
 if(id==='391'||id==='389')under+=place(0,0,1,plume);
 if(id==='182'||id==='187')front='';
 return [under,front];
}
const label=(x,y,s,size=30,c=rgba,weight=660)=>'<text x="'+x+'" y="'+y+'" style="font-family:Microsoft YaHei,PingFang SC,sans-serif;font-size:'+size+'px;font-weight:'+weight+';text-anchor:middle;fill:'+c+';stroke:#0b1c25;stroke-width:6;paint-order:stroke fill;stroke-linejoin:round">'+s+'</text>';
function titleLabel(x,y,s,color){
 if(s.length<=5)return label(x,y,s,s.length===5?29:32,color);
 const n=Math.ceil(s.length/2);
 return label(x,y-17,s.slice(0,n),30,color)+label(x,y+18,s.slice(n),30,color);
}
const leader=pen('M23 118H132Q144 118 155 129L187 153','#89c2b9',1.8)+dot(187,153,4,mint)+dot(187,153,9,'none','#a2e8de',1.2);
function render(row,id,q){
 const {icon,fx,left,right,answer}=row;
 let obj=emblem(icon,id);
 if(!obj)throw new Error('Unmapped clinical figure '+icon);
 const [back,front]=weather(fx,id);
 if(fx==='fade')obj=breathe(obj,'.66;1;.66',4.4);
 if(icon==='heart')obj=g('',motion('1;1.04;1;1;1',1.6,'scale')+obj);
 if(icon==='lungs')obj=g('',motion('.95 .97;1.025 1;.95 .97',5.5,'scale')+obj);
 const reverse=q.neg&&!q.flag&&!/^(排除|忌)/.test(answer);
 const result=(reverse?'除外 · ':'')+answer;
 const baseColor=q.flag||q.neg?'#ffbf95':honey;
 const layout=place(300,164,1,oval(0,0,225,182,fill('aura'))+oval(0,145,155,15,'#031721')+alpha(.4,oval(0,144,156,14,'none','#7ccabc',1.5))+alpha(.35,oval(0,143,122,8,fill('aura')))+back+
   place(0,0,icon==='vessel'?.82:icon==='speech'?.85:.96,obj)+front);
 return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" role="img" aria-label="'+row.title+'，'+left+'，'+right+'，'+result+'" stroke-linecap="round" stroke-linejoin="round"><defs>'+defs+'</defs>'+
 layout+leader+g('transform="translate(600 340) rotate(180)"',leader)+
 titleLabel(85,89,left,mint)+titleLabel(515,277,right,rgba)+
 label(300,378,result,result.length>10?36:43,baseColor,760)+'</svg>').replace(/@/g,'clin'+(++sequence)+'_');
}
window.clinicalArt=q=>{
 const id=q.id.startsWith('q')?String(+q.id.slice(1)):q.id;
 const row=records[id];if(!row)return null;
 return {svg:render(row,id,q),title:row.title,hook:row.hook};
};
})();
