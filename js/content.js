/* 溯音 · 英语篇 — 讲解内容（一）：开篇、源流、音变 */
window.SIBLING = { url: "https://hanfeisun.github.io/suyin/", name: "溯音 · 汉语语音三千年", desc: "同样的做法讲汉语：从原始汉藏语、上古、中古到十四种方言。" };
window.FEATURED = ["father", "night", "water", "stone", "knight", "heart", "three", "house", "tea"];
window.HOME_LEAD = `六千年前，黑海北岸的牧人管父亲叫 <span class="ipa">*ph₂tḗr</span>。这个词向东走到印度成了梵语的 pitā́，向南走到罗马成了 pater，向西北走的那一支把 p 念成了 f：日耳曼人说 <span class="ipa">*fadēr</span>，盎格鲁—撒克逊人说 fæder，乔叟说 fader，莎士比亚说 <span class="ipa">ˈfaðəɹ</span>。今天伦敦人说 <span class="ipa">ˈfɑːðə</span>，芝加哥人说 <span class="ipa">ˈfaðɚ</span>，都柏林人说 <span class="ipa">ˈfaːd̪ɚ</span>，新加坡人说 <span class="ipa">ˈfadə</span>。它们是同一个词。这里把每一步都标出来，并且让你<b>听得见</b>。`;
window.TEASERS = [
  { r: "grimm", h: "pater 为什么是 father", p: "拉丁语的 p、t、k，到了英语里整整齐齐地变成 f、th、h：pater / father，trēs / three，cornū / horn。这就是格林定律。" },
  { r: "gvs", h: "为什么 i 读“爱”、a 读“欸”", p: "别的欧洲语言里字母 i 读“衣”，只有英语读“爱”。1400 到 1700 年间，英语所有的长元音集体往上挪了一格。" },
  { r: "rhotic", h: "美国人为什么卷舌", p: "不是美国人加了 r，是英国人后来丢了 r。莎士比亚时代的伦敦人每个 r 都读，移民把这个习惯带过了大西洋。" },
];

/* ---------------- 源流 ---------------- */
window.TREE_LEAD = `英语属于印欧语系日耳曼语族的西支。它的近亲是弗里西亚语、荷兰语和德语，远亲包括拉丁语、希腊语、梵语、俄语、波斯语。五世纪渡海到不列颠的几个部落把它带上了岛；此后维京人和诺曼人各改造过它一次；1600 年以后，它跟着船队到了北美、澳洲、印度和东南亚，在每个地方都长出了自己的口音。点任何一个节点看它的特征，并听一听。`;
window.STAGES = {
  pie: { lang: "pie", title: "原始印欧语", era: "约公元前 4500—2500 年 · 黑海—里海草原 · 没有文字，全靠比较构拟",
    html: `<p>十八世纪末，在加尔各答当法官的威廉·琼斯发现，梵语和希腊语、拉丁语在动词变位和基本词汇上像得不可能是巧合，它们一定“出自某个共同的、也许已不存在的源头”。此后两百年，语言学家用比较法把这个源头一点点拼了出来，就是原始印欧语。</p>
    <p>它有三套塞音（清、浊、送气浊：<span class="ipa">t d dʰ</span>），三个只留下间接痕迹的“喉音”（写作 h₁ h₂ h₃），元音以 e / o 为主，并且靠变换词根元音来表示语法意义——英语的 sing / sang / sung 就是它留下的活化石。带 * 号的形式都是构拟，这里的发音只是按通行假设做的示意：喉音具体怎么读，学界并无定论。</p>`,
    samples: ["father", "mother", "three", "hundred", "heart", "night", "water", "wolf", "ewe", "yoke", "wheel", "name"],
    more: `用它写成的一则小故事见 <a href="#/texts/fable/pie">朗读 · 羊和马</a>。` },
  sa: { lang: "sa", title: "梵语", era: "印度—伊朗语族 · 吠陀约成于公元前 1500—1000 年",
    html: `<p>印欧语东支最古老的大宗文献。它保留了原始印欧语的送气浊音（<span class="ipa">bʰ dʰ gʰ</span>）和自由重音——正是靠梵语的重音位置，维尔纳才解开了格林定律的“例外”。但它把 e、o、a 三个元音合并成了 a，所以看元音要靠希腊语，看辅音和重音要靠梵语。</p>`,
    samples: ["father", "brother", "three", "seven", "hundred", "tooth", "name", "yoke", "wit", "mead"] },
  grc: { lang: "grc", title: "古希腊语", era: "希腊语族 · 荷马史诗约成于公元前 8 世纪",
    html: `<p>元音系统保存得最好的古印欧语。它的特点是词首的 s 变成 h（<span class="ipa">heptá</span> 对 seven），送气浊音变成送气清音（<span class="ipa">pʰérō</span> 对 bear），喉音在词首留下一个元音（<span class="ipa">astḗr</span> 对 star）。英语里成千上万的学术词直接取自希腊语，于是同一个印欧词根常常在英语里出现两次：本土的 foot 和借来的 podium，本土的 heart 和借来的 cardiac。</p>`,
    samples: ["father", "three", "seven", "heart", "night", "water", "star", "knee", "do", "wheel"] },
  la: { lang: "la", title: "拉丁语", era: "意大利语族 · 古典时期约公元前 1 世纪",
    html: `<p>没有经历格林定律的近亲，所以最适合拿来和英语对比：pater / father，trēs / three，cornū / horn，duo / two，genū / knee。拉丁语后来变成了法语、意大利语、西班牙语；英语先在大陆上从罗马商人那里借了一批词（wine、street、cheese），1066 年以后又通过法语借了上万个，文艺复兴时再直接从书本上借一轮。今天英语词汇里拉丁来源的超过一半，但最常用的那几百个词几乎全是日耳曼语的本土词。</p>`,
    samples: ["father", "three", "ten", "hundred", "heart", "foot", "tooth", "knee", "fish", "new", "wine"] },
  pgm: { lang: "pgm", title: "原始日耳曼语", era: "约公元前 500 年—公元前后 · 斯堪的纳维亚南部和北德",
    html: `<p>印欧语西北的一支在这里发生了三件大事，从此和别的亲戚拉开了距离。第一，<a href="#/rules/grimm">格林定律</a>：三套塞音整体换位，p t k 变成 f þ h。第二，<a href="#/rules/verner">维尔纳定律</a>：这些新擦音在非重读音节后又浊化。第三，重音固定到词的第一个音节上——这直接导致后面的音节越读越轻，最终让英语丢掉了几乎全部词尾。</p>
    <p>它同样没有文献，靠哥特语、古诺尔斯语、古英语、古高地德语互相比较构拟出来。最早的实物是公元 2 世纪起的如尼铭文。</p>`,
    samples: ["father", "three", "heart", "stone", "house", "king", "day", "fish", "goose", "five", "what"] },
  got: { lang: "got", title: "哥特语", era: "东日耳曼语 · 4 世纪乌尔菲拉主教的《圣经》译本",
    html: `<p>日耳曼语里最早的长篇文献，比古英语早四百年，所以常被当作“差不多就是原始日耳曼语”来用。它没有经历 i 变音，也没有把 z 变成 r（哥特语 <span class="ipa">ausō</span> 对英语 ear），词尾还很完整。东日耳曼语这一支后来整个灭绝了，最后的克里米亚哥特语记录在 16 世纪。</p>`,
    samples: ["father", "brother", "three", "ten", "foot", "stone", "night", "ear", "five", "fish"],
    more: `它读的主祷文见 <a href="#/texts/pater/got">朗读 · 主祷文</a>。` },
  on: { lang: "on", title: "古诺尔斯语", era: "北日耳曼语 · 维京时代，约 800—1100 年",
    html: `<p>维京人的语言，今天冰岛语、挪威语、瑞典语、丹麦语的祖先。九世纪起，丹麦人和挪威人占据了英格兰东部和北部的“丹麦法区”。两种语言当时还能大致互通，混居的结果是英语借走了一批最基本的词：sky、egg、take、knife、window、husband，连代词 they / them / their 也是。许多学者认为，英语词尾的迅速简化也和这场接触有关——两边词根相同、词尾不同，干脆都不要了。</p>`,
    samples: ["sky", "egg", "they", "take", "knife", "skirt", "husband"], more: `详见 <a href="#/rules/norse">音变 · 维京人留下的词</a>。` },
  de: { lang: "de", title: "德语", era: "西日耳曼语 · 现代标准德语",
    html: `<p>英语在大陆上的表亲。两者分开以后，南部德语又发生了一次“第二次辅音推移”：p t k 变成 pf / f、ts / s、ch。所以英语的 t 常对德语的 z 或 ss（ten / zehn，water / Wasser），p 对 pf / f（ship / Schiff），d 对 t（day / Tag），th 对 d（three / drei）。反过来，德语没有经历英语的腭化和鼻音脱落，于是 Kinn / chin、Gans / goose、fünf / five 正好让人看到英语走了多远。</p>`,
    samples: ["father", "water", "ten", "day", "three", "ship", "chin", "goose", "five", "stone", "knight"] },
  oe: { lang: "oe", title: "古英语", era: "约 450—1100 年 · 盎格鲁人、撒克逊人、朱特人带到不列颠的语言",
    html: `<p>五世纪中叶，罗马军团撤走后，今天丹麦南部和德国北部沿海的几个部落渡海来到不列颠。他们的语言就是古英语，也叫盎格鲁—撒克逊语。它有四个格、三个性，动词变位齐全，词序自由，读起来更像今天的冰岛语或德语；一个没学过的现代英国人几乎一句也看不懂。</p>
    <p>但发音其实很规整：每个字母都读，c 在前元音旁读 <span class="ipa">tʃ</span>（写作 ċ），g 读 <span class="ipa">j</span>（写作 ġ），sc 读 <span class="ipa">ʃ</span>；f、s、þ 夹在元音之间自动浊化——所以 wulf 的复数 wulfas 读 v，这就是今天 wolf / wolves、house / houses 的来历。这里用的是文献最多的西撒克逊方言，而现代英语其实主要是另一支盎格利亚方言的后代，所以个别词对不上（cold、old）。</p>`,
    samples: ["father", "night", "knight", "day", "king", "church", "ship", "bread", "loaf", "what", "house", "stone"],
    more: `听一段完整的古英语：<a href="#/texts/beowulf/oe">《贝奥武甫》开篇</a>。` },
  fro: { lang: "fro", title: "古法语（诺曼方言）", era: "1066 年诺曼征服之后，英格兰宫廷、法庭和教会的语言",
    html: `<p>征服者威廉带来的是诺曼底的法语，此后三百年里英格兰的贵族说法语，百姓说英语。英语因此借入了约一万个法语词，集中在政治、法律、宗教、饮食和时尚：government、justice、court、prince、beef、fashion。诺曼方言和巴黎法语略有不同——保留 k 和 w，所以英语是 castle、war，而不是 château、guerre。法语还改变了英语的拼写习惯：cw 改写 qu，u 改写 ou，hw 改写 wh，þ 逐渐让位于 th。</p>`,
    samples: ["beef", "pork", "castle", "chief", "judge", "war", "flower", "face"], more: `详见 <a href="#/rules/french">音变 · 诺曼人留下的词</a>。` },
  me: { lang: "me", title: "中古英语", era: "约 1100—1500 年 · 这里取乔叟时代（约 1400 年）的伦敦音",
    html: `<p>诺曼征服之后的英语。短短两三百年里，它丢掉了语法性别和绝大部分格尾，非重读元音一律弱化成 <span class="ipa">ə</span>，词序固定下来，词汇里涌进了法语和北欧语。到乔叟的时候，它已经是今天的英国人勉强能读懂的样子了。</p>
    <p>但听起来仍然很陌生：元音还是“欧洲大陆式”的，time 读 <span class="ipa">ˈtiːmə</span>，house 读 <span class="ipa">huːs</span>，name 读 <span class="ipa">ˈnaːmə</span>；knight 里的 k 和 gh 都要读，r 是大舌颤音，词尾的 e 是一个轻轻的 <span class="ipa">ə</span>。今天英语拼写的大部分怪现象，都是因为拼写在这个时候定了型，而发音后来继续变。</p>`,
    samples: ["time", "house", "name", "knight", "night", "stone", "moon", "sweet", "sun", "flower"],
    more: `听一段乔叟：<a href="#/texts/chaucer/me">《坎特伯雷故事集·总引》</a>。` },
  eme: { lang: "eme", title: "近代早期英语", era: "约 1500—1700 年 · 这里取莎士比亚时代（约 1600 年）的伦敦音",
    html: `<p>印刷术（1476 年）把拼写固定了下来，<a href="#/rules/gvs">元音大推移</a>却正走到一半：time 已经是 <span class="ipa">təim</span>，house 是 <span class="ipa">həus</span>，但 sea 还读 <span class="ipa">seː</span>，name 读 <span class="ipa">nɛːm</span>。每个 r 都卷舌，wh 是清音，knee 的 k 还在，-tion 读 <span class="ipa">sɪən</span>。用这套“原初发音”读莎士比亚，许多今天不押韵的地方重新押上了，还会冒出一些被遗忘的双关。</p>
    <p>更重要的是，正是这个阶段的英语被带出了不列颠：1607 年到弗吉尼亚，1620 年到新英格兰，随后是加勒比、爱尔兰、印度。所以今天各地口音里许多“不像英国”的特点——卷舌的 r、bath 里的短 a——其实是 1600 年的老样子，变了的反而是伦敦。</p>`,
    samples: ["time", "house", "sea", "name", "stone", "knee", "love", "heart", "night", "tea"],
    more: `听一首用原初发音读的十四行诗：<a href="#/texts/sonnet/eme">第 116 首</a>。` },
};

window.TIMELINE = `<ul>
<li><b>约公元前 4500—2500 年</b>　原始印欧语在黑海—里海草原使用，随后向欧洲和南亚扩散。</li>
<li><b>约公元前 500 年</b>　原始日耳曼语形成，发生格林定律。</li>
<li><b>公元 449 年（传统说法）</b>　盎格鲁人、撒克逊人、朱特人渡海进入不列颠。古英语时期开始。</li>
<li><b>约 700 年</b>　最早的古英语文献；《贝奥武甫》的创作年代在 8—10 世纪之间。</li>
<li><b>793 年起</b>　维京人袭击并定居英格兰北部和东部，古诺尔斯语词汇进入英语。</li>
<li><b>1066 年</b>　诺曼征服。法语成为统治阶层的语言，英语进入中古时期。</li>
<li><b>1362 年</b>　议会开幕第一次使用英语；英语重新成为官方语言。</li>
<li><b>约 1387—1400 年</b>　乔叟写《坎特伯雷故事集》。</li>
<li><b>约 1400—1700 年</b>　元音大推移。</li>
<li><b>1476 年</b>　卡克斯顿在威斯敏斯特开办印刷所，拼写开始固定。</li>
<li><b>1564—1616 年</b>　莎士比亚；1611 年钦定本《圣经》出版。</li>
<li><b>1600 年</b>　东印度公司成立，英语开始进入印度。</li>
<li><b>1607 / 1620 年</b>　詹姆斯敦和普利茅斯殖民地建立，英语到达北美。</li>
<li><b>1650 年代</b>　tea 一词经荷兰语从闽南语进入英语。</li>
<li><b>约 1750—1800 年</b>　伦敦一带不再读元音后的 r，bath 类词的元音拉长。此时北美殖民地已经独立，没有跟上。</li>
<li><b>1755 / 1828 年</b>　约翰逊《英语词典》；韦伯斯特《美国英语词典》，美式拼写由此确立。</li>
<li><b>1788 年</b>　第一舰队抵达悉尼，澳大利亚英语开始形成；1840 年新西兰成为殖民地。</li>
<li><b>1819 / 1842 年</b>　莱佛士在新加坡设立商站；香港割让。此前广州的洋泾浜英语已经用了一百年。</li>
<li><b>1835 年</b>　麦考莱的《教育备忘录》使英语成为印度的教育语言。</li>
<li><b>1916—1970 年</b>　美国南方黑人“大迁徙”到北方城市，非裔美国人英语扩散到全国。</li>
<li><b>1982 年</b>　韦尔斯出版《英语口音》，提出用“词汇集”描述各地元音，至今通用。</li>
</ul>`;

/* ---------------- 音变 ---------------- */
window.RULES_LEAD = `语音演变不是一个词一个词乱变，而是一类音整批地变——这就是“规律”。十九世纪的语言学家发现，这些规律严格得可以像自然定律一样用来预测。下面每条规律都配了例词，横着看是一个词的一生，竖着看是一种语言的脾气。`;
const GVS_SVG = `<svg class="gvs" viewBox="0 0 560 250" role="img" aria-label="元音大推移示意图">
<text x="70" y="40">iː</text><text x="470" y="40">uː</text><text x="70" y="100">eː</text><text x="470" y="100">oː</text><text x="70" y="160">ɛː</text><text x="470" y="160">ɔː</text><text x="150" y="220">aː</text>
<text x="230" y="70">əi → aɪ</text><text x="330" y="70">əu → aʊ</text>
<path d="M82,84 L82,50" marker-end="url(#ah)"/><path d="M82,144 L82,110" marker-end="url(#ah)"/><path d="M150,204 L96,166" marker-end="url(#ah)"/>
<path d="M482,84 L482,50" marker-end="url(#ah)"/><path d="M482,144 L482,110" marker-end="url(#ah)"/>
<path d="M100,36 C150,30 190,44 222,62" marker-end="url(#ah)"/><path d="M462,36 C430,30 400,44 392,58" marker-end="url(#ah)"/>
<text class="lbl" x="6" y="40">time</text><text class="lbl" x="6" y="100">feet</text><text class="lbl" x="6" y="160">sea</text><text class="lbl" x="100" y="240">name</text>
<text class="lbl" x="510" y="40">house</text><text class="lbl" x="510" y="100">moon</text><text class="lbl" x="510" y="160">stone</text>
<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--red);stroke:none"/></marker></defs></svg>`;
const G1 = "一　从印欧语到日耳曼语", G2 = "二　从日耳曼语到古英语", G3 = "三　从古英语到中古英语", G4 = "四　从中古英语到近代英语", G5 = "五　今天的口音是怎么分开的";
window.RULES = [
  { id: "grimm", group: G1, when: "约公元前 500 年以前", title: "格林定律：p t k 变 f þ h", short: "格林定律",
    one: "三套塞音像转盘一样整体挪了一格，日耳曼语从此和别的印欧语听起来不一样",
    html: `<p>1822 年，雅各布·格林（就是收集童话的那位）系统地描述了一个现象：拉丁语、希腊语、梵语里的 p，到了日耳曼语里总是 f；t 总是 þ（th）；k 总是 h。不是个别词如此，而是成批如此。这是历史语言学的第一条“音变规律”，丹麦人拉斯克其实比他早四年就发现了。</p>
    <p>整个变化是一条链：清塞音 <span class="ipa">p t k</span> 变成擦音 <span class="ipa">f θ x</span>；空出来的位置由浊塞音 <span class="ipa">b d g</span> 补上，变成 <span class="ipa">p t k</span>；再空出来的位置由送气浊音 <span class="ipa">bʰ dʰ gʰ</span> 补上，变成 <span class="ipa">b d g</span>。拿英语本土词和它的拉丁语、希腊语借词对照，这条规律随处可见：foot / pedal，tooth / dental，heart / cardiac，kin / genus，brother / fraternal。</p>`,
    tables: [
      { cap: "清塞音变擦音：p → f，t → þ，k → h", words: ["father", "foot", "fish", "full", "three", "thou", "thin", "heart", "hound", "hundred", "head", "what"], cols: ["pie", "sa", "grc", "la", "pgm", "oe", "rp"], hl: ["la", "pgm"] },
      { cap: "浊塞音变清塞音：d → t，g → k", words: ["two", "ten", "tooth", "tree", "eat", "sit", "knee", "know", "cold", "chin", "cow", "queen", "come"], cols: ["pie", "sa", "grc", "la", "pgm", "oe", "rp"], hl: ["la", "pgm"] },
      { cap: "送气浊音变浊塞音：bʰ → b，dʰ → d，gʰ → g", words: ["brother", "bear2", "do", "door", "daughter", "mead", "guest", "goose", "gold"], cols: ["pie", "sa", "grc", "la", "pgm", "oe", "rp"], hl: ["sa", "pgm"] },
    ],
    after: `<p>有两处不变：s 后面的 p t k 不动（star、stand、spit、fish 里的 sk），以及两个塞音连在一起时只有第一个变（<span class="ipa">*oḱtṓw</span> → <span class="ipa">*ahtōu</span>，eight 里的 t 还是 t）。</p>` },
  { id: "verner", group: G1, when: "紧接格林定律之后", title: "维尔纳定律：重音决定清浊", short: "维尔纳定律",
    one: "father 和 brother 中间的辅音在古英语里为什么不一样",
    html: `<p>格林定律有一批顽固的“例外”：拉丁语 pater、frāter 中间都是 t，按理日耳曼语都该是 þ，可古英语是 fæder（d）对 brōþor（þ）。五十年里没人能解释。1875 年，丹麦人卡尔·维尔纳躺在沙发上翻梵语语法书时看出了门道：梵语 <span class="ipa">pitā́</span> 重音在后，<span class="ipa">bhrā́tā</span> 重音在前。</p>
    <p>规律是：格林定律造出来的清擦音 <span class="ipa">f θ x s</span>，如果前面的音节不带重音，就浊化成 <span class="ipa">β ð ɣ z</span>。后来日耳曼语把重音统一挪到了词首，条件消失了，只留下结果。这件事的意义超出了它本身——它说明“例外”只是还没找到的规律，音变是没有例外的。</p>
    <p>其中的 z 在西日耳曼语里又变成了 r，于是英语有了 was / were、lose / forlorn 这样的交替，以及哥特语 ausō 对英语 ear。</p>`,
    tables: [{ words: ["father", "brother", "mother", "seven", "hundred", "ear", "deer", "choose"], cols: ["pie", "sa", "pgm", "got", "oe", "rp"], hl: ["sa", "pgm"] }] },
  { id: "centum", group: G1, when: "印欧语分家之初", title: "centum 与 satem：腭音的两种结局", short: "腭音 ḱ",
    one: "同一个“百”，罗马人读 kentum，印度人读 śatám，英国人读 hundred",
    html: `<p>原始印欧语有一套发音部位偏前的软腭音，写作 <span class="ipa">ḱ ǵ ǵʰ</span>。在西边的语言（希腊、意大利、凯尔特、日耳曼）里，它们和普通的 k、g 合并了；在东边的语言（印度—伊朗、斯拉夫、波罗的）里，它们变成了咝音。学者用“一百”这个词给两派命名：拉丁语 centum（c 读 k）和阿维斯塔语 satəm。</p>
    <p>日耳曼语属于 centum 一派，所以 <span class="ipa">ḱ</span> 先是 k，再按格林定律变成 h。这就是为什么 hundred、heart、hound 的 h 对应梵语的 ś 和拉丁语的 c。</p>`,
    tables: [{ words: ["hundred", "ten", "heart", "hound", "white", "eight", "knee"], cols: ["pie", "sa", "la", "grc", "pgm", "rp"], hl: ["sa", "la"] }] },
  { id: "ablaut", group: G1, when: "原始印欧语本身的特点", title: "元音交替：sing、sang、sung", short: "元音交替",
    one: "英语的不规则动词不是不规则，是印欧语语法的化石",
    html: `<p>原始印欧语靠变换词根里的元音来表达语法：同一个词根有 e 式、o 式和干脆没有元音的“零式”。现在时用 e，完成式用 o，分词用零式。日耳曼语把这套办法发展成了“强变化动词”：sing / sang / sung，drink / drank / drunk，ride / rode / ridden，bear / bore / born。</p>
    <p>名词和动词之间也靠它派生：sing 和 song，bear 和 birth、burden，sit 和 seat、saddle、settle、nest。后来出现的 -ed 过去式是日耳曼语自己的发明（很可能来自 did 的黏附），逐渐成为主流，老办法只在最常用的两百来个动词里幸存。</p>`,
    tables: [{ words: ["sing", "drink", "ride", "bear2", "sit", "choose"], cols: ["pie", "pgm", "oe", "me", "rp"] }] },

  { id: "nasal", group: G2, when: "约公元 1—5 世纪 · 北海沿岸", title: "鼻音在擦音前脱落", short: "鼻音脱落",
    one: "德语 fünf、Gans、uns，对英语 five、goose、us",
    html: `<p>英语、弗里西亚语和低地撒克逊语有一条共同的音变：元音后面的 n 或 m，如果紧跟着擦音 f、þ、s，就会脱落，同时把前面的元音拉长作为补偿。德语和哥特语没有这条变化，于是成了现成的对照。</p>
    <p>除了下表，还有 us（德语 uns）、other（ander）、soft（sanft）、mouth（Mund）、south（Süd 本身是借自北海沿岸的形式）。元音拉长之后，它们才赶上了后来的大推移：<span class="ipa">fimf → fiːf → faɪv</span>。</p>`,
    tables: [{ words: ["five", "goose", "tooth", "mouth"], cols: ["pgm", "got", "de", "oe", "me", "rp"], hl: ["de", "oe"] }] },
  { id: "ai", group: G2, when: "古英语形成之前", title: "ai 变成长 ā，后来又变成 o", short: "ai → ā → o",
    one: "德语的 Stein、Bein、Heim，就是英语的 stone、bone、home",
    html: `<p>日耳曼语的双元音 ai 在古英语里变成了长元音 <span class="ipa">ɑː</span>：stān、bān、hām。到了中古英语，泰晤士河以南把它圆唇成 <span class="ipa">ɔː</span>，拼成 o；大推移再把它抬到 <span class="ipa">oː</span>，最后裂成今天的 <span class="ipa">oʊ / əʊ</span>。</p>
    <p>北方没有圆唇那一步，所以苏格兰和英格兰北部方言至今说 stane、bane、hame、ane。另一个日耳曼双元音 au 则变成了古英语的 ēa：eye（Auge）、ear（Ohr）、bread（Brot）、red（rot）、east（Ost）。</p>`,
    tables: [{ words: ["stone", "bone", "home", "one", "goat", "loaf", "snow"], cols: ["pgm", "got", "de", "oe", "me", "eme", "rp", "ga"], hl: ["de", "oe"] }] },
  { id: "bright", group: G2, when: "古英语形成之初", title: "a 变亮成 æ", short: "a → æ",
    one: "古英语多出来的那个字母 æ 是怎么来的",
    html: `<p>日耳曼语的短 a，在古英语和弗里西亚语里向前移动，变成了 <span class="ipa">æ</span>：德语 Tag、Vater、Wasser、was，古英语 dæġ、fæder、wæter、hwæt。只有后一个音节是后元音时才保持 a，所以古英语“日子”单数 dæġ、复数 dagas。</p>
    <p>紧接着，æ 在 r、l、h 加辅音之前又“裂”成双元音 ea：earm（arm）、eald（old）、eahta（eight）。这些双元音到中古英语都并掉了，只在拼写史里留下痕迹。有意思的是，今天英国南部和美国的 cat 又是 <span class="ipa">æ</span>，而英格兰北部读 <span class="ipa">a</span>——同一个位置上来回摆了三千年。</p>`,
    tables: [{ words: ["day", "father", "water", "black", "that", "what", "arm", "old", "cold"], cols: ["pgm", "de", "oe", "me", "rp", "yrk"], hl: ["oe"] }] },
  { id: "palat", group: G2, when: "约 5—7 世纪", title: "腭化：c 变 ch，g 变 y，sc 变 sh", short: "腭化",
    one: "德语 Kinn、Käse、Kirche，英语 chin、cheese、church",
    html: `<p>古英语早期，k 和 g 在前元音 i、e、æ 旁边被“拉”到了硬腭：<span class="ipa">k → tʃ</span>，<span class="ipa">ɡ → j</span>，<span class="ipa">sk → ʃ</span>（这一条不论前后元音）。古英语的拼写没有区分，现代的编辑本在字母上加一点来标记：ċ、ġ、sċ。</p>
    <p>这一条造成了英语和其他日耳曼语最显眼的差别，也给英语留下了一批孪生词：本土的腭化形式和后来从北欧语借来的硬音形式并存——shirt / skirt，ditch / dike，church / kirk，-chester / -caster。凡是今天还读 sk 的常用词，几乎都是借来的。g 腭化成 j 之后和前面的元音合成双元音，就是今天 day、way、rain、nail 里 ay / ai 的来历。</p>`,
    tables: [
      { cap: "k → tʃ", words: ["chin", "child", "cheese", "church", "choose", "cold"], cols: ["pgm", "de", "oe", "me", "rp"], hl: ["de", "oe"] },
      { cap: "g → j，以及 sk → ʃ", words: ["day", "year", "nail", "rain", "give", "guest", "fish", "ship", "sheep", "shirt", "skirt"], cols: ["pgm", "de", "oe", "me", "rp"], hl: ["de", "oe"] },
    ] },
  { id: "umlaut", group: G2, when: "约 6—7 世纪", title: "i 变音：foot 和 feet", short: "i 变音",
    one: "一个后来消失了的 i，把前面的元音拉了过去",
    html: `<p>如果后一个音节里有 i 或 j，前面的后元音就会被同化成前元音：<span class="ipa">u → y</span>，<span class="ipa">oː → eː</span>，<span class="ipa">ɑː → æː</span>，<span class="ipa">a → e</span>。随后那个引起变化的 i 自己弱化、脱落了，只留下变过的元音。</p>
    <p>日耳曼语的许多复数以 -iz 结尾，于是有了 foot / feet（<span class="ipa">*fōtiz → fēt</span>）、tooth / teeth、goose / geese、mouse / mice、man / men。派生词同理：full → fill，food → feed，blood → bleed，gold → gild，long → length，old → elder，strong → strength，tale → tell。king 来自 <span class="ipa">*kuningaz</span>，古英语是 cyning；古英语的圆唇 y 后来展唇成 i，所以 mȳs 变成了 mice。德语把这种变化写在字母上面，就是那两个点：Fuß / Füße，Maus / Mäuse。</p>`,
    tables: [{ words: ["foot", "tooth", "goose", "mouse", "king", "green", "sweet", "full", "old", "long"], cols: ["pgm", "de", "oe", "me", "rp"], hl: ["pgm", "oe"] }] },

  { id: "norse", group: G3, when: "9—11 世纪", title: "维京人留下的词", short: "北欧借词",
    one: "sky、egg、they、take：最日常的词，却是借来的",
    html: `<p>古诺尔斯语和古英语是近亲，许多词只差一点发音。最明显的差别正好是腭化：英语已经把 sk 读成 sh、把 g 读成 y，北欧语没有。所以认北欧借词有个窍门——词首读 sk 的（sky、skin、skill、skirt、scare），或者本该腭化却保持硬 g、硬 k 的（give、get、egg、kid、kettle）。</p>
    <p>这些词是住在一起的普通人互相学来的，所以特别日常：leg、window、knife、husband、wrong、ill、die、take、they。连地名也是：凡是以 -by（Derby、Whitby）、-thorpe、-thwaite 结尾的地方，都是维京人的村子，它们在地图上划出了当年丹麦法区的范围。</p>`,
    tables: [{ words: ["sky", "egg", "they", "take", "knife", "skirt", "shirt", "give", "guest", "sister", "husband"], cols: ["on", "oe", "me", "eme", "rp"], hl: ["on"] }] },
  { id: "french", group: G3, when: "1066 年以后", title: "诺曼人留下的词", short: "法语借词",
    one: "牲口活着的时候说英语，端上桌就说法语",
    html: `<p>司各特在《艾凡赫》里借一个撒克逊农奴之口说过这个现象：猪由撒克逊人养着的时候叫 swine，烤好送到诺曼人桌上就成了 pork。cow / beef、sheep / mutton、calf / veal、deer / venison 全是这样一对一对的。英语因此有了它特有的三层词汇：本土词朴素（ask、kingly、holy），法语词体面（question、royal、sacred），直接取自拉丁语的最书面（interrogate、regal、consecrated）。</p>
    <p>借词的读音还能告诉我们借的时间。早期借词赶上了后来的全部音变，重音也挪到了词首：chief、face、judge、castle。法语的 ch 当时读 <span class="ipa">tʃ</span>，j 读 <span class="ipa">dʒ</span>，英语原样保存至今；法语自己后来变成了 <span class="ipa">ʃ</span> 和 <span class="ipa">ʒ</span>，于是晚借的词是 chef、machine、rouge、garage。</p>`,
    tables: [{ words: ["beef", "cow", "pork", "swine", "castle", "chief", "judge", "war", "flower", "face"], cols: ["la", "fro", "oe", "me", "eme", "rp"], hl: ["fro", "oe"] }] },
  { id: "latin", group: G3, when: "公元 1—7 世纪", title: "更早的借词：罗马人的货物", short: "早期拉丁借词",
    one: "wine、street、cheese：还没上岛就借来了",
    html: `<p>日耳曼部落还住在大陆上的时候，就和罗马帝国做生意、当雇佣兵，借来了一批和贸易、建筑、饮食有关的词：wine（vīnum）、street（strāta）、wall（vallum）、cheese（cāseus）、kitchen（coquīna）、pound（pondō）、mile（mīlia）、cheap（caupō，“小贩”）。皈依基督教之后又借了一批教会词，其中有的源头是希腊语：church、bishop、priest、monk。</p>
    <p>这些词借得早，所以和本土词一样经历了腭化、i 变音和大推移，今天完全看不出是外来的。拿 wine 和一千年后再借一次的 vine 比：前者保留了古典拉丁语 v 读 <span class="ipa">w</span> 的老读法。</p>`,
    tables: [{ words: ["wine", "street", "cheese", "church"], cols: ["grc", "la", "de", "oe", "me", "eme", "rp"], hl: ["la", "oe"] }] },
  { id: "reduce", group: G3, when: "约 1000—1400 年", title: "词尾脱落与开音节拉长", short: "词尾脱落",
    one: "nama → name → 不发音的 e",
    html: `<p>重音固定在词首的后果，在这几百年里集中爆发。第一步，所有非重读的词尾元音 a、o、u、e 一律弱化成 <span class="ipa">ə</span>，拼作 e：nama → name，sunu → sone，mōna → mone。于是靠词尾区分的格和性没法分了，语法被迫改用词序和介词。第二步，到乔叟身后不久，这个 <span class="ipa">ə</span> 也不读了。</p>
    <p>同时，重读开音节里的短元音被拉长：<span class="ipa">ˈnamə → ˈnaːmə</span>，<span class="ipa">ˈnosə → ˈnɔːzə</span>，<span class="ipa">ˈetən → ˈɛːtən</span>。词尾脱落之后，那个不发音的 e 就成了“前面的元音是长音”的记号——英语拼写里的“魔法 e”（mat / mate，not / note，bit / bite）就是这么来的。</p>`,
    tables: [{ words: ["name", "nose", "make", "eat", "speak", "mead", "son", "sun", "love", "time"], cols: ["oe", "me", "eme", "rp", "ga"], hl: ["me"] }] },
  { id: "gh", group: G3, when: "约 1400—1600 年", title: "消失的 gh", short: "gh 的消失",
    one: "night、daughter、laugh 里那个 gh 是真读过的",
    html: `<p>古英语有一个像德语 ach / ich 那样的擦音，写作 h；诺曼抄写员把它改写成 gh。乔叟读 night 是 <span class="ipa">niçt</span>，读 thought 是 <span class="ipa">θɔuxt</span>。十五、十六世纪，它在伦敦逐渐不读了：在前元音后面直接脱落，并把元音拉长（<span class="ipa">niçt → niːt</span>，赶上大推移变成 <span class="ipa">nəit</span>）；在后元音后面，有的脱落（daughter、though），有的变成 f（laugh、enough、tough、cough）。-ough 之所以有七八种读法，原因就在这里。</p>
    <p>苏格兰方言至今保留这个音：nicht、licht、dochter，以及 loch。德语的同源词当然也是：Nacht、Licht、Tochter、lachen、Knecht。</p>`,
    tables: [{ words: ["night", "light", "knight", "daughter", "eight", "high", "laugh"], cols: ["pgm", "de", "oe", "me", "eme", "rp"], hl: ["de", "me"] }],
    after: `<p>词首的 hl、hr、hn 丢得更早：hlāf → loaf，hring → ring，hnutu → nut，hlūd → loud。hw 则一直留到今天的一部分口音里，见<a href="#/rules/wh">which 和 witch</a>。</p>` },

  { id: "gvs", group: G4, when: "约 1400—1700 年", title: "元音大推移", short: "元音大推移",
    one: "所有长元音集体上移一格，最高的两个没处去，裂成了双元音",
    html: `<p>英语语音史上最大的一件事。中古英语有七个长元音，读法和今天的意大利语、德语差不多。从乔叟去世前后开始，它们像排队一样一个推一个地往上挪：<span class="ipa">aː → ɛː → eː</span>，<span class="ipa">ɛː → eː → iː</span>，<span class="ipa">eː → iː</span>，<span class="ipa">ɔː → oː</span>，<span class="ipa">oː → uː</span>；本来就在最高处的 <span class="ipa">iː</span> 和 <span class="ipa">uː</span> 无处可去，只好裂成双元音 <span class="ipa">əi → aɪ</span>、<span class="ipa">əu → aʊ</span>。</p>${GVS_SVG}
    <p>拼写偏偏在推移之前固定了下来，于是英语成了欧洲唯一一个字母 a 读 <span class="ipa">eɪ</span>、e 读 <span class="ipa">iː</span>、i 读 <span class="ipa">aɪ</span> 的语言。短元音没有参加推移，所以同一个词根长短两读时，今天元音差得很远：divine / divinity，serene / serenity，sane / sanity，keep / kept，five / fifth，wise / wisdom。</p>
    <p>为什么会发生，至今没有公认的解释。下面按元音一组一组听：注意 1600 年那一列，推移正走到半路。苏格兰和英格兰最北部的 <span class="ipa">uː</span> 没有动，所以那里至今说 hoose、moose、doon。</p>`,
    tables: [
      { cap: "iː → əi → aɪ", words: ["time", "wife", "five", "ride", "white", "fire", "wine", "I"], cols: ["oe", "me", "eme", "rp", "ga"], hl: ["me", "eme"] },
      { cap: "uː → əu → aʊ", words: ["house", "mouse", "hound", "cow", "mouth", "thou", "flower"], cols: ["oe", "me", "eme", "rp", "sco"], hl: ["me", "eme"] },
      { cap: "eː → iː", words: ["tree", "green", "sweet", "see", "deep", "queen", "me", "field"], cols: ["oe", "me", "eme", "rp", "ga"], hl: ["me", "eme"] },
      { cap: "ɛː → eː → iː（1600 年还没和上一组合流）", words: ["sea", "eat", "speak", "mead", "beef", "tea"], cols: ["oe", "me", "eme", "rp", "ire"], hl: ["me", "eme"] },
      { cap: "aː → ɛː → eɪ", words: ["name", "make", "take", "face"], cols: ["oe", "me", "eme", "rp", "ga"], hl: ["me", "eme"] },
      { cap: "ɔː → oː → oʊ", words: ["stone", "bone", "home", "nose", "goat", "go", "old"], cols: ["oe", "me", "eme", "rp", "ga"], hl: ["me", "eme"] },
      { cap: "oː → uː", words: ["moon", "tooth", "goose", "do", "who", "two"], cols: ["oe", "me", "eme", "rp", "ga"], hl: ["me", "eme"] },
    ] },
  { id: "short", group: G4, when: "约 1500—1700 年", title: "缩短：head、good、blood", short: "元音缩短",
    one: "为什么 ea 有两种读法，oo 有三种读法",
    html: `<p>大推移进行的同时，一部分长元音在某些辅音前缩短了，而且不同的词缩短的时间不一样，结果同一个来源、同一种拼法分出了几种读音。</p>
    <p><b>ea</b>：中古的 <span class="ipa">ɛː</span> 本该变成今天的 <span class="ipa">iː</span>（sea、meat、speak），但在 d、th、t 前常常缩短，停在了 <span class="ipa">ɛ</span>：head、bread、dead、death、breath、sweat、threat。</p>
    <p><b>oo</b>：中古的 <span class="ipa">oː</span> 推移到 <span class="ipa">uː</span> 之后，分了三路。没缩短的保持 <span class="ipa">uː</span>：moon、food、goose。缩短得早的，跟着 cut 一起从 <span class="ipa">ʊ</span> 变成 <span class="ipa">ʌ</span>：blood、flood、mother、brother、other、done。缩短得晚的没赶上这一步，停在 <span class="ipa">ʊ</span>：good、foot、book、look、wood。个别词到今天还在两可之间（roof、room、soot）。</p>`,
    tables: [{ words: ["head", "bread", "red", "good", "foot", "book", "blood", "mother", "brother", "husband"], cols: ["oe", "me", "eme", "rp", "yrk"], hl: ["eme", "rp"] }] },
  { id: "silent", group: G4, when: "约 1500—1700 年", title: "不发音的字母：kn、wr、w", short: "哑字母",
    one: "knight 五个辅音字母只读两个，每一个都是音变留下的化石",
    html: `<p>英语拼写里的哑字母大都真的读过，只是简化辅音丛的时候拼写没跟上。</p>
    <ul><li><b>kn-、gn-</b>：knee、know、knight、knife、gnaw 的词首塞音一直读到 17 世纪，莎士比亚的观众还听得到。德语 Knie、Knecht 至今读 k。</li>
    <li><b>wr-</b>：write、wrong、wrist 的 w 也在 17 世纪消失。</li>
    <li><b>w</b>：two、who、sword、answer 里的 w 被旁边的圆唇元音吞掉了。</li>
    <li><b>-mb、-lk、-lm</b>：lamb、climb、comb 的 b，talk、walk、folk 的 l，palm、calm 的 l。</li>
    <li><b>hl-、hr-、hn-</b>：最早丢的一批，丢的时候拼写还没固定，所以连字母也没留下（hlāf → loaf）。</li></ul>
    <p>也有从来没读过的：debt、doubt 的 b，island 的 s，是文艺复兴时期的学者为了让它们“看起来像拉丁语”硬加上去的（island 其实是本土词 īġland，和拉丁语 insula 毫无关系）。</p>`,
    tables: [{ words: ["knee", "know", "knight", "knife", "write", "two", "who", "loaf"], cols: ["oe", "de", "me", "eme", "rp"], hl: ["eme", "rp"] }] },
  { id: "strut", group: G4, when: "约 1600—1700 年 · 英格兰南部", title: "foot 和 strut 分家", short: "FOOT—STRUT 分化",
    one: "英格兰北部的人说 bus、cup、love，元音和 put 一样",
    html: `<p>中古英语只有一个短 u，读 <span class="ipa">ʊ</span>。十七世纪，伦敦一带的人把大部分词里的 <span class="ipa">ʊ</span> 展唇、放低，变成了 <span class="ipa">ʌ</span>：cut、sun、love、blood。只有夹在唇音和 l、sh 之间的少数词保住了圆唇：put、full、pull、bull、bush、push、wolf、woman。于是 put 和 cut、bull 和 hull 不再押韵。</p>
    <p>这个变化没有越过英格兰中部。北部和中部至今 strut 和 foot 同音，一句 “a cup of butter” 就能听出说话人来自特伦特河的哪一边。爱尔兰老派口音也没分。分家的时间在英国殖民北美之后不久，所以美国、加拿大、澳洲全都分了；苏格兰也分了，但它的 foot 又和 goose 合成了一个音。</p>`,
    tables: [{ words: ["cut", "sun", "son", "love", "blood", "come", "butter", "foot", "put", "full", "good", "wood", "wolf"], cols: ["me", "eme", "rp", "yrk", "scs", "ga", "sco"], hl: ["rp", "yrk"] }] },

  { id: "rhotic", group: G5, when: "约 1750 年以后 · 从伦敦扩散", title: "r 的去留", short: "r 的去留",
    one: "不是美国人加了 r，是英国人后来把它丢了",
    html: `<p>把英语口音一分为二的那条线。“卷舌口音”在任何位置都读 r；“非卷舌口音”只在元音前读，car、park、water、here 里的 r 变成了元音的延长或一个 <span class="ipa">ə</span>。</p>
    <p>1600 年所有人都读 r。十八世纪后半叶，伦敦的上层开始不读，并很快成了英格兰东南部的时髦。这时北美十三州已经建立，大多数移民（尤其是苏格兰—爱尔兰裔和英格兰西部的人）带去的是卷舌的英语；只有和伦敦往来密切的几个港口城市——波士顿、纽约、查尔斯顿——跟上了新风尚。澳大利亚、新西兰、南非是 1788 年以后才殖民的，一开始就不卷舌。</p>
    <p>今天卷舌的有：美国大部、加拿大、苏格兰、爱尔兰、英格兰西南部、印度的多数人。不卷舌的有：英格兰大部、威尔士、澳大利亚、新西兰、新加坡、马来西亚，以及美国的老派波士顿、纽约和南方口音。在美国，卷舌现在是标准，不卷舌在退潮；在英格兰正好相反。不卷舌之后，r 前面的元音各自变出了新花样，这就是 NEAR、SQUARE、START、NORTH、NURSE 这几类词在各地差别最大的原因。</p>`,
    tables: [{ words: ["car", "park", "heart", "star", "north", "four", "door", "ear", "hair", "nurse", "bird", "girl", "word", "letter", "water"], cols: ["eme", "rp", "ga", "sco", "ire", "wc", "bos", "nyc", "aus", "ind", "sgp"], hl: ["rp", "ga"] }] },
  { id: "bath", group: G5, when: "约 1750 年以后 · 英格兰南部", title: "trap 和 bath 分家", short: "TRAP—BATH 分化",
    one: "bath、laugh、dance：长 ɑː 还是短 a，一开口就知道是南是北",
    html: `<p>1600 年，cat 和 bath 是同一个短元音。十八世纪，伦敦一带在 f、th、s 以及 n 加辅音之前把它拉长、后移：bath、path、laugh、staff、grass、pass、ask、dance、chance、can't 变成了 <span class="ipa">ɑː</span>，和 father、palm 合流；cat、bag、hand 不动。这个变化半途停住了，所以并不整齐：pass 变了，mass 没变；plant 变了，ant 没变。</p>
    <p>它和丢 r 差不多同时发生，分布也相近：英格兰南部、澳大利亚、新西兰、南非有，英格兰北部和几乎整个北美没有。所以 bath 读短音的英国人是北方人，读长音的美国人则多半在演英国人。波士顿是北美唯一沾了一点边的地方，老派口音把 half、aunt、bath 读成 <span class="ipa">a</span>。</p>`,
    tables: [{ words: ["trap", "cat", "bag", "hand", "bath", "laugh", "dance", "ask", "castle", "palm", "father"], cols: ["eme", "rp", "ckn", "yrk", "sco", "ga", "bos", "aus", "nz"], hl: ["rp", "ga"] }] },
  { id: "lot", group: G5, when: "17 世纪至今", title: "lot、cloth、thought：三个音还是一个音", short: "cot 和 caught",
    one: "一半的北美人分不出 cot 和 caught、Don 和 Dawn",
    html: `<p>伦敦标准音里，lot <span class="ipa">ɒ</span>、thought <span class="ipa">ɔː</span>、palm <span class="ipa">ɑː</span> 是三个音。北美把这块地方重新划了界：</p>
    <ul><li><b>father 和 bother 合流</b>：短 o 展唇，lot 变成 <span class="ipa">ɑ</span>，和 palm、father 同音。几乎整个北美都如此，所以美国人说 hot 像英国人耳朵里的 “haht”。</li>
    <li><b>lot 和 cloth 分家</b>：在 f、th、s、ng、g 之前，短 o 拉长并入 thought，所以 dog、long、off、coffee 和 lot 不同音。纽约把这个 <span class="ipa">ɔ</span> 抬得特别高，就是著名的 “cawfee”。</li>
    <li><b>cot 和 caught 合流</b>：更进一步，thought 也并进来，三类只剩一个音。美国西部、加拿大、新英格兰北部、匹兹堡一带和苏格兰都是这样，而且还在扩散。</li></ul>`,
    tables: [{ words: ["lot", "hot", "cot", "cloth", "dog", "coffee", "long", "thought", "caught", "talk", "law", "palm", "father"], cols: ["rp", "ga", "bos", "nyc", "inl", "cal", "can", "sco"], hl: ["ga", "cal"] }] },
  { id: "tflap", group: G5, when: "18 世纪至今", title: "t 的几种命运", short: "t 的弱化",
    one: "water：英国人读 t，美国人读得像 d，伦敦人干脆一顿",
    html: `<p>两个元音之间、重音之后的 t 是英语里最不稳定的辅音，各地用各自的办法把它弱化：</p>
    <ul><li><b>闪音</b> <span class="ipa">ɾ</span>：舌尖轻轻一弹，听起来像很快的 d。北美、澳大利亚、新西兰通行，所以 latter 和 ladder、writer 和 rider 几乎同音。</li>
    <li><b>喉塞音</b> <span class="ipa">ʔ</span>：声门一闭，气流一顿。伦敦和英格兰东南部的标志，苏格兰、纽卡斯尔也有。bottle 读 <span class="ipa">ˈbɒʔo</span>，Gatwick 读 <span class="ipa">ˈɡæʔwɪk</span>。词尾的 t 读成喉塞音则已经遍及英国的年轻人。</li>
    <li><b>擦化</b> <span class="ipa">t̞</span>：舌尖不完全闭合，漏出一点气流，像 s 又不是 s。爱尔兰口音的标志；利物浦类似，甚至弱成 h 或 r（“lorra”）。</li>
    <li><b>老老实实的 t</b>：标准英音，以及印度（卷舌的 <span class="ipa">ʈ</span>）、新加坡。</li></ul>`,
    tables: [{ words: ["water", "butter", "better", "bottle", "city", "little", "letter", "night", "about", "goat"], cols: ["rp", "ckn", "geo", "scs", "ire", "ga", "aus", "ind", "sgp"], hl: ["ckn", "ga"] }] },
  { id: "th", group: G5, when: "各地各时", title: "th 的命运", short: "th 的命运",
    one: "全世界的语言里只有很少几种有这两个音，学英语的人和许多英语母语者都在想办法绕开它",
    html: `<p><span class="ipa">θ</span> 和 <span class="ipa">ð</span> 是日耳曼语从格林定律那里继承来的，德语、荷兰语、北欧大陆语言后来都丢了，只有英语和冰岛语留着。它们发音费力、听感又和别的擦音接近，所以一有机会就被换掉，换法各地不同：</p>
    <ul><li><b>换成 f / v</b>：伦敦腔的 think <span class="ipa">fɪŋk</span>、brother <span class="ipa">ˈbɹavə</span>，如今扩散到英国各地的年轻人；非裔美语在词中和词尾也这样（bath <span class="ipa">bæf</span>）。香港英语同样用 f。</li>
    <li><b>换成齿塞音 t̪ / d̪</b>：爱尔兰、利物浦、老派纽约，印度（<span class="ipa">t̪ʰ</span>，印度语言里本来就有这一套）。three 听起来像 tree，但对说话人来说仍然是两个音。</li>
    <li><b>换成 t / d</b>：新加坡、马来西亚，加勒比；非裔美语的词首 ð（this → dis）。</li>
    <li><b>换成 s / z</b>：汉语普通话、日语、法语、德语母语者。</li></ul>`,
    tables: [{ words: ["think", "three", "thing", "thin", "bath", "mouth", "north", "this", "that", "brother", "mother", "father", "they"], cols: ["rp", "ckn", "ire", "nyc", "aave", "ind", "sgp", "hk", "chn"], hl: ["ckn", "ire"] }] },
  { id: "yod", group: G5, when: "18 世纪至今", title: "j 的脱落：new 和 tune", short: "yod 脱落",
    one: "美国人说 noo、toon、doo-ty",
    html: `<p>中古英语的 <span class="ipa">iu</span>、<span class="ipa">ɛu</span> 后来变成 <span class="ipa">juː</span>，于是 new、tune、duty、music、cute 里都有一个 <span class="ipa">j</span>（语音学家管它叫 yod）。这个 j 在辅音后面不太好发，各地先后把它简化了：</p>
    <ul><li>r、l 加辅音之后，所有口音都丢了：rude、blue、flew。</li>
    <li>t、d、n、s 之后，北美大部分地方丢了：tune <span class="ipa">tun</span>、duty <span class="ipa">ˈduɾi</span>、new <span class="ipa">nu</span>。美国南方的老派口音还留着。</li>
    <li>英国、澳洲不丢，但常把 tj、dj 合成 <span class="ipa">tʃ</span>、<span class="ipa">dʒ</span>：tune 读如 “choon”，duty 读如 “jooty”，Tuesday 读如 “chewsday”。</li>
    <li>英格兰东部的诺福克丢得最彻底，连 beautiful、music 也丢。</li></ul>`,
    tables: [{ words: ["new", "tune", "duty", "cure"], cols: ["me", "eme", "rp", "ckn", "ga", "sou", "can", "aus", "ind"], hl: ["rp", "ga"] }] },
  { id: "wh", group: G5, when: "18 世纪至今", title: "which 和 witch", short: "wh 的清音",
    one: "苏格兰人和爱尔兰人还分得清 whales 和 Wales",
    html: `<p>格林定律把印欧语的 <span class="ipa">kʷ</span> 变成了 <span class="ipa">xʷ</span>，古英语写作 hw：hwæt、hwīt、hwēol。它是一个清的 w，像一边吹气一边说 w。诺曼抄写员把拼写倒成了 wh，读音没变。</p>
    <p>十八世纪起，英格兰南部把它并进了普通的 w，which 和 witch、whine 和 wine 成了同音词。今天还保留清音 <span class="ipa">ʍ</span> 的主要是苏格兰、爱尔兰，以及美国南方和新西兰的一部分老派口音。</p>`,
    tables: [{ words: ["which", "witch", "what", "white", "wheel"], cols: ["oe", "me", "eme", "rp", "ga", "sco", "ire"], hl: ["sco", "ire"] }] },
  { id: "raising", group: G5, when: "19 世纪至今", title: "加拿大式抬高：about 和 night", short: "加拿大式抬高",
    one: "美国人笑话加拿大人把 about 说成 “a boat”",
    html: `<p>在清辅音（p、t、k、f、s、th）之前，双元音 <span class="ipa">aɪ</span> 和 <span class="ipa">aʊ</span> 的起点被抬高：<span class="ipa">ʌɪ</span>、<span class="ipa">ʌʊ</span>。于是 write 和 ride、house（名词）和 houses、out 和 loud 的元音不一样。about 听起来其实更接近 “a-boat” 而不是玩笑里说的 “a-boot”。</p>
    <p>这是加拿大英语最出名的特征（名称是 1973 年语言学家钱伯斯起的），但并不限于加拿大：<span class="ipa">aɪ</span> 的抬高在美国北部也很普遍，而且正是它让 writer 和 rider 在 t 变成闪音之后还能靠元音分清。苏格兰的类似现象则古老得多，属于“苏格兰元音长度规则”。</p>`,
    tables: [{ words: ["price", "nice", "night", "white", "knife", "ride", "five", "time", "about", "out", "house", "mouth", "cow", "hound"], cols: ["rp", "ga", "can", "inl", "bos", "sco"], hl: ["can"] }] },
  { id: "shift", group: G5, when: "20 世纪至今 · 仍在进行", title: "元音还在搬家：三场进行中的链式音变", short: "进行中的链移",
    one: "大推移不是历史，今天的美国、澳洲、新西兰各有一场",
    html: `<p>社会语言学家拉波夫和同事用了几十年在北美各地录音、测量，发现短元音正在成串地移动，而且不同地区方向相反，口音之间的差别不是在缩小，而是在拉大。</p>
    <ul><li><b>北方城市链移</b>（芝加哥、底特律、克利夫兰、布法罗）：<span class="ipa">æ</span> 抬高裂开（cat 像 “kee-at”），<span class="ipa">ɑ</span> 前移补位（block 像别处的 black），<span class="ipa">ɔ</span> 下降，<span class="ipa">ɛ</span> 后退（bet 像 but），<span class="ipa">ʌ</span> 再后退（bus 像 boss）。</li>
    <li><b>南方链移</b>：<span class="ipa">aɪ</span> 变成单元音 <span class="ipa">aː</span>（ride、time），<span class="ipa">eɪ</span> 的起点降低，短元音拖长裂开，就是所谓“南方拖腔”；鼻音前 <span class="ipa">ɛ</span> 并入 <span class="ipa">ɪ</span>，pen 和 pin 同音。</li>
    <li><b>加州 / 加拿大链移</b>：cot 和 caught 合流后腾出了空位，<span class="ipa">æ</span> 下降到 <span class="ipa">a</span>，<span class="ipa">ɛ</span>、<span class="ipa">ɪ</span> 跟着下降；后元音 <span class="ipa">u</span>、<span class="ipa">oʊ</span> 前移。</li>
    <li><b>南半球</b>：方向又反过来，短前元音一路升高。新西兰走得最远：trap 像 “trep”，dress 像 “driss”，kit 被挤到了中央——“fish and chips” 成了 “fush and chups”。伦敦和澳洲的双元音则一起转了半圈：face 像别处的 “fice”，price 像 “proice”。</li></ul>`,
    tables: [
      { cap: "短元音", words: ["cat", "bag", "trap", "hot", "cot", "caught", "dress", "pen", "pin", "kit", "bus", "strut", "fish2"], cols: ["ga", "inl", "sou", "cal", "can", "aus", "nz", "ckn"], hl: ["inl", "nz"] },
      { cap: "双元音", words: ["ride", "time", "five", "price", "face", "today", "goat", "no", "goose"], cols: ["ga", "sou", "aave", "cal", "aus", "nz", "ckn"], hl: ["sou", "ckn"] },
    ] },
  { id: "mono", group: G5, when: "约 1800 年以后", title: "face 和 goat：单元音还是双元音", short: "FACE 与 GOAT",
    one: "1600 年它们是 eː 和 oː；伦敦后来把它们裂开了，别处不一定",
    html: `<p>大推移走完之后，name 和 stone 是两个长的单元音 <span class="ipa">eː</span>、<span class="ipa">oː</span>。大约 1800 年，伦敦把它们读成了双元音 <span class="ipa">eɪ</span>、<span class="ipa">oʊ</span>，标准英音后来又把后者的起点挪到中央，成了 <span class="ipa">əʊ</span>。</p>
    <p>没有跟着变的地方至今还是单元音：苏格兰、爱尔兰、英格兰北部、威尔士，以及美国明尼苏达一带。把英语当第二语言学的地区多半也用单元音，因为当地语言里只有 e 和 o：印度、新加坡、马来西亚、加勒比、非洲。往另一个方向走的是伦敦腔和澳洲：双元音越拉越开，成了 <span class="ipa">æɪ</span> 和 <span class="ipa">ʌʊ</span>。</p>`,
    tables: [{ words: ["face", "name", "day", "make", "today", "goat", "stone", "home", "no", "go"], cols: ["eme", "rp", "ckn", "yrk", "sco", "ire", "ga", "aus", "ind", "sgp"], hl: ["rp", "sco"] }] },
  { id: "mary", group: G5, when: "19 世纪至今 · 北美", title: "Mary、marry、merry", short: "r 前元音的合流",
    one: "对大多数美国人这是一个词读三遍，对英国人是三个不同的词",
    html: `<p>在卷舌口音里，r 会把前面的元音“染色”，原来靠元音区分的词越来越难分。北美大部分地区，<span class="ipa">ɛə</span>、<span class="ipa">æ</span>、<span class="ipa">ɛ</span> 在 r 前合成了一个 <span class="ipa">ɛ</span>：Mary、marry、merry 完全同音。同样，hurry 和 furry 押韵，mirror 和 nearer 押韵。</p>
    <p>三个都分的地方：英国、爱尔兰、澳新，以及美国东北沿海的波士顿、纽约、费城。sorry 则是另一条线：美国人说 <span class="ipa">ˈsɑɹi</span>，加拿大人说 <span class="ipa">ˈsɔɹi</span>，这是分辨两国口音最可靠的一个词。</p>`,
    tables: [{ words: ["Mary", "marry", "merry", "hurry", "sorry"], cols: ["rp", "ga", "bos", "nyc", "can", "sco", "aus"], hl: ["ga", "can"] }] },
  { id: "asia", group: G5, when: "17 世纪至今", title: "亚洲的英语：换了一套节奏", short: "亚洲的英语",
    one: "印度、新加坡、马来西亚、香港和中国：英语遇上了完全不同的语音系统",
    html: `<p>英语在亚洲不是移民带来的，而是当地人学来的，所以它的变化不靠时间，而靠接触：说话人把母语的语音习惯搬了过来，几代之后固定成新的口音。几个共同点：</p>
    <ul><li><b>节奏</b>：英美口音是“重音节拍”，重读音节拉长，非重读音节挤在一起、元音弱化成 <span class="ipa">ə</span>。亚洲的英语大多是“音节节拍”，每个音节差不多一样长、元音都读足，听起来一顿一顿的。</li>
    <li><b>词尾辅音</b>：汉语、马来语的音节结尾很简单，所以词尾的辅音丛被简化（next → <span class="ipa">nɛks</span>，desk → <span class="ipa">dɛs</span>），塞音不除阻或换成喉塞音，浊音清化；说普通话的人则习惯在后面补一个元音（and → <span class="ipa">ændə</span>）。</li>
    <li><b>长短元音不分</b>：ship 和 sheep、full 和 fool 常常同音。</li>
    <li><b>th</b> 各有各的替代办法，见<a href="#/rules/th">上面</a>；印度语言有卷舌的 <span class="ipa">ʈ ɖ</span>，就拿来读 t、d。</li></ul>
    <p>词汇和语法也本地化了。印度英语有 prepone（提前，postpone 的反义词）、lakh（十万）、“do the needful”；新加坡和马来西亚有句末的 lah、lor、meh，和一个字就能当整句的 “Can.”；kiasu（闽南语“惊输”，怕吃亏）已经收进《牛津英语词典》。</p>
    <p>中国和英语的接触从十八世纪广州的“洋泾浜英语”开始，pidgin 这个词本身据说就是 business 的广东腔。long time no see（好久不见）、no can do（不可以）一般认为来自那个时期；lose face（丢脸）、paper tiger（纸老虎）是直译进去的；add oil（加油）2018 年进了《牛津英语词典》。更早借进英语的汉语词则有 tea、ketchup、typhoon、kowtow、gung-ho。</p>`,
    tables: [{ words: ["think", "this", "very", "world", "film", "next", "desk", "school", "apple", "usually", "little", "today", "tea"], cols: ["rp", "ga", "ind", "sgp", "mys", "hk", "chn"], hl: ["sgp", "chn"] }] },
];
