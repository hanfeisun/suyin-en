/* 溯音 · 英语篇 — 讲解内容（三）：谱系图，以及德语、罗曼语等亲属语言 */
(() => {
  const N = [], L = [];
  const n = (id, label, x, y, o = {}) => N.push(Object.assign({ id, label, x, y, w: Math.max(54, [...label].length * 17 + 20), lang: id }, o));
  const m = (id, label, x, y) => n(id, label, x, y, { minor: true, lang: "" });
  n("pie", "原始印欧语", 800, 40);
  m("m_ii", "印度—伊朗语", 215, 120); m("m_bs", "波罗的—斯拉夫语", 450, 120); m("m_ce", "凯尔特语", 580, 120); n("pgm", "原始日耳曼语", 1180, 120);
  n("sa", "梵语", 165, 205); n("grc", "古希腊语", 340, 205); n("la", "拉丁语", 800, 205); n("got", "哥特语", 1010, 205); m("wg", "西日耳曼语", 1180, 205); n("on", "古诺尔斯语", 1420, 205);
  n("fro", "古法语", 900, 290); n("ohg", "古高地德语", 1040, 290); n("oe", "古英语", 1180, 290); n("is", "冰岛语", 1390, 290); n("sv", "瑞典语", 1470, 290);
  n("de", "德语", 1005, 370); n("nl", "荷兰语", 1080, 370); n("me", "中古英语", 1180, 370);
  n("hi", "印地语", 175, 450); n("fa", "波斯语", 262, 450); n("el", "希腊语", 340, 450); n("ru", "俄语", 415, 450); n("lt", "立陶宛语", 492, 450); n("gle", "爱尔兰语", 580, 450);
  n("ro", "罗马尼亚语", 690, 450); n("pt", "葡萄牙语", 795, 450); n("es", "西班牙语", 893, 450); n("it", "意大利语", 988, 450); n("fr", "法语", 1062, 450);
  n("eme", "近代早期英语", 1180, 450);
  [["pie", "m_ii"], ["pie", "grc"], ["pie", "m_bs"], ["pie", "m_ce"], ["pie", "la"], ["pie", "pgm"], ["m_ii", "sa"], ["sa", "hi"], ["m_ii", "fa"], ["grc", "el"], ["m_bs", "ru"], ["m_bs", "lt"], ["m_ce", "gle"],
   ["la", "ro"], ["la", "pt"], ["la", "es"], ["la", "it"], ["la", "fro"], ["fro", "fr"], ["pgm", "got"], ["pgm", "wg"], ["pgm", "on"], ["on", "is"], ["on", "sv"],
   ["wg", "ohg"], ["ohg", "de"], ["wg", "nl"], ["wg", "oe"], ["oe", "me"], ["on", "me"], ["fro", "me"], ["me", "eme"]].forEach(l => L.push(l));
  const clusters = [
    ["h0", "不列颠与爱尔兰", 375, [["rp", "英式", 210], ["wc", "西南腔", 302], ["scs", "利物浦", 396], ["sco", "苏格兰", 490]], [["ckn", "伦敦腔", 255], ["yrk", "北部腔", 349], ["geo", "纽卡斯尔", 446], ["ire", "爱尔兰", 542]]],
    ["h1", "北美", 818, [["ga", "美式", 650], ["nyc", "纽约", 738], ["sou", "美国南方", 840], ["cal", "加州", 940]], [["bos", "波士顿", 692], ["inl", "五大湖", 784], ["aave", "非裔美语", 892], ["can", "加拿大", 996]]],
    ["h2", "南半球", 1125, [["aus", "澳大利亚", 1100]], [["nz", "新西兰", 1150]]],
    ["h3", "亚洲", 1330, [["ind", "印度", 1235], ["mys", "马来西亚", 1335], ["chn", "中式", 1433]], [["sgp", "新加坡", 1278], ["hk", "香港", 1386]]],
  ];
  clusters.forEach(([hid, hl, hx, rowA, rowB], gi) => {
    m(hid, hl, hx, 530);
    L.push(["eme", hid]);
    rowA.forEach(([id, label, x]) => { n(id, label, x, 610, { cls: "g" + gi }); L.push([hid, id]); });
    rowB.forEach(([id, label, x]) => { n(id, label, x, 672, { cls: "g" + gi }); L.push([hid, id]); });
  });
  window.TREE = { W: 1560, H: 700, nodes: N, links: L,
    axis: [{ y: 40, t: "约公元前 4500 年" }, { y: 120, t: "约公元前 500 年" }, { y: 205, t: "公元前后—400 年" }, { y: 290, t: "450—1100 年" }, { y: 370, t: "1100—1500 年" }, { y: 450, t: "1500 年以后" }, { y: 610, t: "今天的英语" }] };
})();
window.TREE_LEAD += `<br>图上英语的那一条线画得最细；它的亲戚只画到今天还在说的几种大语言，横向位置不代表时间。`;

Object.assign(window.STAGES, {
  ohg: { lang: "ohg", title: "古高地德语", era: "约 750—1050 年 · 德国南部和中部的修道院文献",
    html: `<p>今天标准德语的祖先。它和古英语是同时代的表亲，区别主要来自一场只发生在南方的音变——<a href="#/rules/hgshift">高地德语辅音推移</a>：p t k 变成 pf / ff、z / zz、hh。越往北推移越不彻底，到低地德语和荷兰语就完全没有，所以荷兰语的 water、appel、maken 至今和英语站在一边。</p>`,
    samples: ["water", "ten", "tooth", "heart", "ship", "make", "book", "apple", "day", "three"], more: `<a href="#/rules/hgshift">音变 · 高地德语辅音推移 →</a>` },
  nl: { lang: "nl", title: "荷兰语", era: "西日耳曼语 · 荷兰、比利时北部",
    html: `<p>地理上和谱系上都夹在英语和德语之间：没有德语的辅音推移（water、appel、maken），也没有英语的腭化和鼻音脱落（kerk、kin、vijf、gans）。它和弗里西亚语是现存与英语最接近的大陆语言。十七世纪荷兰的海上贸易给英语送来了一批词：yacht、skipper、deck、cookie、boss，还有从闽南语转手的 tea。</p>`,
    samples: ["water", "apple", "make", "day", "church", "five", "goose", "night", "house", "tea"] },
  is: { lang: "is", title: "冰岛语", era: "北日耳曼语 · 874 年起挪威人定居冰岛",
    html: `<p>古诺尔斯语最保守的后代。孤悬海外一千年，语法几乎没变，今天的冰岛人还能直接读十三世纪的萨迦。它和英语是仅有的两种保留了 þ / ð 这两个音的日耳曼语，冰岛语连这两个字母也留着——古英语当年用的正是它们。</p>`,
    samples: ["father", "three", "thou", "that", "night", "house", "king", "day", "egg", "sky"] },
  sv: { lang: "sv", title: "瑞典语", era: "北日耳曼语 · 斯堪的纳维亚大陆",
    html: `<p>古诺尔斯语东支的后代，和丹麦语、挪威语可以大致互通。北欧大陆的语言和英语一样大幅简化了语法，但走了自己的路：定冠词粘在名词后面（hus“房子”，huset“这房子”），k、g、sk 在前元音前软化（kyrka、sju），还发展出了用音高区分词义的“词调”。</p>`,
    samples: ["father", "house", "night", "church", "seven", "egg", "knife", "sky", "new", "young"] },
  fr: { lang: "fr", title: "法语", era: "罗曼语 · 高卢北部的拉丁语",
    html: `<p>离拉丁语最远的罗曼语。高卢的拉丁语先受凯尔特语底层、后受法兰克人的日耳曼语影响，重音特别强，重读音节以外的东西几乎磨光了：<span class="ipa">aqua → eau</span>，<span class="ipa">augustum → août</span>，四个音节只剩一个元音。它还把 ca 腭化成 ch（<span class="ipa">cantāre → chanter</span>），把元音加鼻音合成鼻化元音，把 u 前移成 <span class="ipa">y</span>。拼写大体停在十二世纪，所以词尾那些不发音的字母，都是当年真读过的。</p>`,
    samples: ["father", "night", "eight", "hundred", "full", "star", "head", "hound", "flower", "water"], more: `<a href="#/rules/romance">音变 · 拉丁语的五个女儿 →</a>` },
  es: { lang: "es", title: "西班牙语", era: "罗曼语 · 卡斯蒂利亚的拉丁语",
    html: `<p>发源于伊比利亚半岛北部坎塔布里亚山区的一种拉丁方言，随着收复失地运动南下，再随船队到了美洲。标志性的变化：重读的短 e、o 裂成 ie、ue（<span class="ipa">novem → nueve</span>，<span class="ipa">petra → piedra</span>）；词首的 f 变 h 再消失（<span class="ipa">facere → hacer</span>，<span class="ipa">fīlium → hijo</span>）；pl、cl、fl 变成 ll（<span class="ipa">plēnum → lleno</span>）；ct 变成 ch（<span class="ipa">noctem → noche</span>）；元音之间的 p t k 浊化（<span class="ipa">patrem → padre</span>）。八百年的阿拉伯统治还留下了几千个 al- 开头的词。</p>`,
    samples: ["father", "night", "nine", "new", "full", "do", "eight", "hundred", "wolf", "egg"], more: `<a href="#/rules/romance">音变 · 拉丁语的五个女儿 →</a>` },
  it: { lang: "it", title: "意大利语", era: "罗曼语 · 以托斯卡纳方言为基础",
    html: `<p>留在老家的拉丁语，也是五种里最保守的：词尾元音都在，双辅音都在（notte、otto、sette），重音位置也没动。主要的变化是辅音丛被同化成双辅音（<span class="ipa">noctem → notte</span>，<span class="ipa">septem → sette</span>），pl、cl、fl 变成 pi、chi、fi（<span class="ipa">plēnum → pieno</span>，<span class="ipa">flōrem → fiore</span>），以及 c、g 在 e、i 前读 <span class="ipa">tʃ</span>、<span class="ipa">dʒ</span>。标准语来自但丁、彼特拉克、薄伽丘用的佛罗伦萨话。</p>`,
    samples: ["father", "night", "eight", "seven", "full", "flower", "hundred", "tooth", "star", "new"], more: `<a href="#/rules/romance">音变 · 拉丁语的五个女儿 →</a>` },
  pt: { lang: "pt", title: "葡萄牙语", era: "罗曼语 · 伊比利亚半岛西北的拉丁语",
    html: `<p>和西班牙语是近邻，但口音差得很远。它丢掉了元音之间的 l 和 n（<span class="ipa">lūna → lua</span>，<span class="ipa">colōrem → cor</span>，<span class="ipa">manum → mão</span>），留下一批鼻化元音和鼻化双元音；pl、cl、fl 变成 ch（<span class="ipa">plēnum → cheio</span>）；ct 变成 it（<span class="ipa">noctem → noite</span>）。欧洲葡语的非重读元音弱化得很厉害，听起来辅音成堆，外人常误以为是斯拉夫语。茶在葡语里是 chá——葡萄牙人是从澳门学来的。</p>`,
    samples: ["father", "mother", "night", "eight", "full", "hound", "hundred", "new", "tea", "star"] },
  ro: { lang: "ro", title: "罗马尼亚语", era: "罗曼语 · 多瑙河下游的拉丁语",
    html: `<p>罗马帝国东部唯一幸存的拉丁语后代，被斯拉夫语包围了一千多年。它保留了别的罗曼语都丢掉的格变化和中性，定冠词粘在词尾（lup“狼”，lupul“这只狼”）。语音上，ct 变成 pt（<span class="ipa">noctem → noapte</span>，<span class="ipa">octō → opt</span>），qu 变成 p（<span class="ipa">quattuor → patru</span>，<span class="ipa">aqua → apă</span>），重读的 o 裂成 oa。词汇里约有五分之一来自斯拉夫语。</p>`,
    samples: ["night", "eight", "four", "full", "wolf", "tooth", "star", "new", "sun", "flower"] },
  hi: { lang: "hi", title: "印地语", era: "印度—雅利安语 · 梵语的后代",
    html: `<p>梵语的口语形式（俗语）经过两千年变成了今天北印度的各种语言。变化的方向和罗曼语很像：辅音丛简化，词尾脱落，格变化让位给后置词。<span class="ipa">sapta → sāt</span>（七），<span class="ipa">aṣṭa → āṭh</span>（八），<span class="ipa">hasta → hāth</span>（手）。同时它又不断从梵语原样借回书面词，所以 पिता（pitā）这样的词看起来比实际的演变“古老”得多。</p>`,
    samples: ["father", "mother", "two", "three", "seven", "eight", "ten", "new", "name", "tooth"] },
  fa: { lang: "fa", title: "波斯语", era: "伊朗语 · 古波斯语和阿维斯塔语的亲属",
    html: `<p>印度—伊朗语的西支。它的语法简化得比英语还彻底：没有性，没有格，动词变位也很规整。认亲的线索却很清楚：pedar、mādar、barādar、doxtar 就是 father、mother、brother、daughter。伊朗语的特点是印欧语的 s 变成 h（梵语 sapta 对波斯语 haft，“七”）。用阿拉伯字母书写，从右往左。</p>`,
    samples: ["father", "mother", "brother", "daughter", "two", "seven", "new", "name", "door", "tooth"] },
  el: { lang: "el", title: "现代希腊语", era: "希腊语 · 三千四百年不间断的文献",
    html: `<p>有文字记录最久的印欧语。从荷马到今天，变化主要在发音：送气音变成擦音（<span class="ipa">pʰ tʰ kʰ → f θ x</span>），浊塞音也变成擦音（<span class="ipa">b d g → v ð ɣ</span>），六七个原本不同的元音和双元音全都并成了 <span class="ipa">i</span>，音高重音变成了力度重音。所以古希腊语的 <span class="ipa">tʰygátɛːr</span> 今天读 <span class="ipa">θiɣaˈtera</span>。</p>`,
    samples: ["father", "mother", "daughter", "two", "three", "ten", "new", "name", "heart", "wolf"] },
  ru: { lang: "ru", title: "俄语", era: "斯拉夫语 · 东斯拉夫语支",
    html: `<p>斯拉夫语和波罗的语属于 satem 一派：印欧语的 ḱ 变成 s（<span class="ipa">ḱm̥tóm → сто</span>，“百”；<span class="ipa">ḱḗr → сердце</span>，“心”）。斯拉夫语还经历过几轮腭化，辅音普遍分软硬两套；一度只允许开音节，所以 <span class="ipa">*gordъ</span> 在俄语里拉成 город（城）。它保留了六个格和复杂的动词体。</p>`,
    samples: ["mother", "brother", "sister", "two", "three", "hundred", "new", "night", "water", "wolf"] },
  lt: { lang: "lt", title: "立陶宛语", era: "波罗的语 · 现存最保守的印欧语",
    html: `<p>语言学家梅耶说过：想知道印欧人怎么说话，就去听立陶宛农民说话。它保留了七个格、音高重音和许多原样的词尾：sūnus（儿子）对梵语 sūnús，vilkas（狼）对梵语 vṛ́kas，avis（羊）对拉丁语 ovis，esti（是）对梵语 ásti。</p>`,
    samples: ["son", "wolf", "ewe", "is", "three", "five", "night", "new", "mother", "mead"] },
  gle: { lang: "gle", title: "爱尔兰语", era: "凯尔特语 · 盖尔语支",
    html: `<p>凯尔特语曾经铺满从爱尔兰到土耳其的欧洲，如今只剩大西洋边上的几种。凯尔特语最显眼的音变是丢掉了印欧语的 p：<span class="ipa">ph₂tḗr → athair</span>（父亲），<span class="ipa">pisḱ- → iasc</span>（鱼），<span class="ipa">pl̥h₁nós → lán</span>（满）。爱尔兰语还会按语法环境改变词首辅音，动词放在句首。英语里的 whiskey 来自它的 uisce beatha，“生命之水”。</p>`,
    samples: ["father", "mother", "fish", "full", "three", "hundred", "new", "name", "water", "hound"] },
});

const G6 = "六　亲戚们走的路";
window.RULES.push(
  { id: "hgshift", group: G6, when: "约 500—800 年 · 德国南部", title: "高地德语辅音推移：water 和 Wasser", short: "德语辅音推移",
    one: "德语又转了一次格林定律的转盘，英语和荷兰语没有跟",
    html: `<p>盎格鲁—撒克逊人渡海之后，留在大陆南部的日耳曼语又发生了一轮塞音推移，方向和格林定律一样，所以也叫“第二次辅音推移”：</p>
    <ul><li><b>p → pf / ff</b>：apple / Apfel，ship / Schiff，sleep / schlafen，deep / tief，pepper / Pfeffer。</li>
    <li><b>t → z（ts） / ss</b>：ten / zehn，two / zwei，tooth / Zahn，heart / Herz，water / Wasser，eat / essen，foot / Fuß。</li>
    <li><b>k → ch</b>（元音后）：make / machen，book / Buch，I（古英语 iċ）/ ich，milk / Milch。</li>
    <li><b>d → t</b>：day / Tag，do / tun，daughter / Tochter，door / Tür，deep / tief。</li>
    <li>稍后，<b>þ → d</b>：three / drei，thou / du，that / das，brother / Bruder，thin / dünn。这一条荷兰语和北欧大陆语言也发生了。</li></ul>
    <p>推移从阿尔卑斯山一带开始向北扩散，越往北越弱，在德国中部划出一束方言分界线。线以北的低地德语和荷兰语完全没有推移，所以荷兰语 water、appel、maken、boek 至今和英语一样。知道这几条对应，许多德语词一眼就能认出来。</p>`,
    tables: [{ words: ["water", "ten", "two", "tooth", "heart", "eat", "foot", "sit", "apple", "ship", "sleep", "deep", "make", "book", "milk", "day", "do", "daughter", "door", "three", "thou", "that", "brother", "thin"], cols: ["pgm", "oe", "rp", "nl", "ohg", "de"], hl: ["nl", "de"] }] },
  { id: "germanic", group: G6, when: "公元前后至今", title: "日耳曼语一家：英语、荷兰语、德语和北欧语", short: "日耳曼语一家",
    one: "最常用的那几百个词，六种语言几乎是同一张词表",
    html: `<p>原始日耳曼语分成三支：东支（哥特语，已灭绝）、北支（古诺尔斯语，后代是冰岛语、挪威语、瑞典语、丹麦语）和西支（英语、弗里西亚语、荷兰语、德语）。下面这张表横着读：哥特语最接近源头；古英语到现代英语变化最大；荷兰语居中；德语多了一轮辅音推移；瑞典语简化了词尾；冰岛语几乎原地不动。</p>
    <p>可以留意的地方：英语独有的腭化（church、day、chin 对 kerk / Kirche / kyrka）；英语、冰岛语保留的 th；北欧语把词首的 j 丢了（year 对 år / ár，young 对 ung），把 w 丢在圆唇元音前（word 对 ord，wolf 对 ulv）；瑞典语、冰岛语名词词尾的 -r / -ur 是原始日耳曼语主格 -z 的残留。</p>`,
    tables: [{ words: ["father", "mother", "house", "stone", "night", "day", "king", "book", "bread", "church", "drink", "good", "green", "young", "year", "word", "wolf", "three", "five", "that"], cols: ["pgm", "got", "oe", "rp", "nl", "de", "sv", "is"], hl: ["rp", "de"] }] },
  { id: "romance", group: G6, when: "约 300—900 年", title: "拉丁语的五个女儿", short: "拉丁语到罗曼语",
    one: "noctem：意大利语 notte，西班牙语 noche，葡萄牙语 noite，法语 nuit，罗马尼亚语 noapte",
    html: `<p>罗曼语不是从西塞罗的书面拉丁语来的，而是从士兵、商人和农民说的口语拉丁语来的。帝国瓦解后，各地的口语各自演变，到九世纪已经互相听不懂。同一个拉丁语音，五种语言各有固定的处理办法，像五套不同的转换规则：</p>
    <ul><li><b>ct</b>（noctem、octō、lactem、factum）：意 tt，西 ch，葡 it，法 it，罗 pt。</li>
    <li><b>pl-、cl-、fl-</b>（plēnum、clāvem、flamma）：意 pi / chi / fi，西 ll，葡 ch，法语和罗马尼亚语不变。</li>
    <li><b>重读的短 o、e</b>（novum、bonum、petra）：西 ue / ie，意 uo / ie，法语先裂开后又合成 <span class="ipa">œ</span>、<span class="ipa">je</span>，葡语不裂。</li>
    <li><b>元音间的 p t k</b>（patrem、lupum、amīcum）：西、葡浊化成 b d g（lobo、amigo），法语进一步丢掉（père、ami），意大利语和罗马尼亚语多保持（lupo、lup）。</li>
    <li><b>词尾</b>：意大利语全留，西、葡留 -o / -a，法语和罗马尼亚语大多丢掉；法语连重读音节后面的整个音节都磨没了。</li></ul>
    <p>英语里的拉丁词绝大多数经法语转手，所以带着法语的印记：flower（flōrem）、chief（caput）、beef（bovem）、count（computāre）。直接从书本上借的则保持拉丁原样，于是有了 royal / regal、frail / fragile、sure / secure 这样的成对词。</p>`,
    tables: [
      { cap: "ct、pl / fl、短 o", words: ["night", "eight", "full", "flower", "new", "nine", "egg", "wolf"], cols: ["la", "it", "es", "pt", "fr", "ro"], hl: ["la"] },
      { cap: "更多同源词", words: ["father", "mother", "name", "tooth", "star", "sun", "moon", "salt", "wind", "snow", "fish", "wine", "know", "come", "do", "what", "who", "thou"], cols: ["la", "it", "es", "pt", "fr", "ro", "rp"], hl: ["la"] },
    ] },
  { id: "romcons", group: G6, when: "约 200—800 年", title: "c 的软化，和法语的 ch", short: "罗曼语的腭化",
    one: "centum 的 c：意大利语读 ch，西班牙语读 th，法语读 s",
    html: `<p>古典拉丁语的 c 永远读 <span class="ipa">k</span>：Caesar 是 <span class="ipa">ˈkae̯sar</span>（德语的 Kaiser 就是那时借的），Cicero 是 <span class="ipa">ˈkikeroː</span>。帝国晚期，e、i 前面的 c 开始腭化，各地走到了不同的终点：意大利语和罗马尼亚语停在 <span class="ipa">tʃ</span>（cento、cinci），法语和葡萄牙语一路变成 <span class="ipa">s</span>（cent、cem），西班牙语变成齿间的 <span class="ipa">θ</span>（ciento；拉丁美洲读 s）。g 同理。英语按法语的习惯读，所以 city、cent、gentle 里是软音。</p>
    <p>法语还多走了一步：a 前面的 c 也腭化，变成 ch：<span class="ipa">caput → chef</span>，<span class="ipa">canem → chien</span>，<span class="ipa">castellum → château</span>，<span class="ipa">cantāre → chanter</span>，<span class="ipa">cārum → cher</span>。诺曼底方言没有这一步，所以英语从诺曼人那里借到的是 castle、catch、cattle，后来又从巴黎借到 chief、chase、chattel。法语的 ch 中世纪读 <span class="ipa">tʃ</span>（英语 chief 保存了这个读法），十三世纪以后才变成今天的 <span class="ipa">ʃ</span>（chef）。</p>`,
    tables: [{ words: ["hundred", "ten", "heart", "head", "chief", "castle", "hound", "cheese", "judge", "cow", "beef"], cols: ["la", "it", "es", "pt", "fr", "ro", "rp"], hl: ["la", "fr"] }] },
  { id: "numerals", group: G6, when: "六千年", title: "从一数到十：二十种语言", short: "从一数到十",
    one: "数词是最不容易被替换的词，所以最适合拿来认亲",
    html: `<p>横着看每一行，是同一个印欧语数词在各支语言里的后代。几条规律会反复出现：</p>
    <ul><li><b>日耳曼语的格林定律</b>：别人的 d、t、p、k 在这里是 t、th、f、h（two、three、five、hundred）。</li>
    <li><b>satem 语言的咝音</b>：梵语、印地语、波斯语、俄语、立陶宛语把“十”“百”里的 ḱ 读成 s / ś / š。</li>
    <li><b>希腊语和波斯语的 h</b>：词首的 s 变成 h（希腊语 heptá、波斯语 haft 对 seven）。</li>
    <li><b>凯尔特语丢 p</b>；爱尔兰语的“五”cúig 还把 p 同化成了 k。</li>
    <li><b>“四”和“五”互相传染</b>：日耳曼语的 four 本该以 hw 开头，被 five 带成了 f；拉丁语的 quīnque 本该以 p 开头，被 quattuor 带成了 qu。</li>
    <li><b>“九”</b>：俄语 девять、立陶宛语 devyni 的 d 是被后面的“十”带出来的。</li></ul>`,
    tables: [
      { cap: "一到十，百", words: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "hundred"], cols: ["pie", "sa", "hi", "fa", "grc", "el", "la", "it", "es", "fr", "ru", "lt", "gle", "got", "de", "sv", "rp"], fixed: true },
      { cap: "几个最稳固的词", words: ["mother", "brother", "name", "new", "night", "tooth", "heart", "door", "is", "me", "thou", "what"], cols: ["pie", "sa", "hi", "fa", "grc", "el", "la", "es", "fr", "ru", "lt", "gle", "de", "rp"], fixed: true },
    ] },
);

/* the prayer now has Latin and four living languages as well */
window.TEXT_INFO.pater.intro += `<p>后面加了拉丁语和四种今天的语言。拉丁语版是所有西欧译本的底本，拿它和法语、西班牙语、意大利语逐句对照，可以看到同一句拉丁语怎样变成三种样子：<i>pānem nostrum</i> → 西 <i>nuestro pan</i>、意 <i>il nostro pane</i>、法 <i>notre pain</i>；<i>nōmen tuum</i> → <i>tu nombre</i>、<i>il tuo nome</i>、<i>ton nom</i>。德语版则可以和古英语对着看：<i>geheiligt</i> 对 <i>ġehālgod</i>，<i>Brot</i> 对 <i>bread</i>，<i>Himmel</i> 对 <i>heofon</i>。</p>`;
window.ABOUT = window.ABOUT.replace(`<h3>没有收的</h3>`, `<h3>亲属语言</h3>
<p>每个词还列出它在二十种亲属语言里的同源词：日耳曼语族的哥特语、古高地德语、德语、荷兰语、瑞典语、冰岛语；罗曼语族的拉丁语、法语、西班牙语、意大利语、葡萄牙语、罗马尼亚语；以及梵语、印地语、波斯语、古今希腊语、俄语、立陶宛语、爱尔兰语。只收真正同出一源的词，某种语言没有列出，说明它今天的常用词换成了别的词根；意思不一定完全相同（比如法语 chef 是“首领”，和英语 head 同源）。</p>
<p>活语言的发音用微软 Edge 的神经语音，输入的是该语言的文字，是这一页里最可靠的声音。旁边的小字音标由 eSpeak NG 按各语言的拼读规则自动生成，只供参考，个别词会有偏差。</p>
<h3>没有收的</h3>`);

window.ABOUT += `
<h3>配图</h3>
<p>源流、音变、口音和朗读各页的图片都取自维基共享资源（Wikimedia Commons），多数是抄本、碑刻、画作和实地照片。每张图下面标了作者和授权方式，点那行小字可以看到原图和完整的授权说明；点图片本身可以放大。</p>`;
