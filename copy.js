(function runtime(saved){
 const data=window.blueStudio?.draft||saved;
 function word(key,params={}){
  if(!Object.prototype.hasOwnProperty.call(data,key))return '';
  return data[key].replace(/\{(\w+)\}/g,(match,param)=>Object.prototype.hasOwnProperty.call(params,param)?String(params[param]):match);
 }
 const entities={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
 word.html=(...args)=>word(...args).replace(/[&<>"']/g,ch=>entities[ch]).replace(/\r?\n/g,'<br>');
 window.blueText=word;
 for(const name of ['key','pat']){
  document.documentElement.style.setProperty('--hint-'+name,JSON.stringify(word('hint.'+name)));
 }
 const $=s=>document.querySelector(s);
 const shore=$('#shore');
 if(!shore&&!$('#ocean #headline'))return;
 document.title=word(shore?'global.shore':'global.route');
 function set(selector,key,node){
  const el=$(selector);
  if(el)(node?el[node]:el).textContent=word(key);
 }
 if(shore){
  set('#shore header p','global.series');
  set('#mail .date','cover.to');
  set('#mail .hand','cover.question');
  set('#mail .snapshot em','cover.tag');
  set('#tomorrow figcaption','end.twelve');
  set('#fast','scene.gift','firstChild');
  $('#mail').setAttribute('aria-label',word('cover.open'));
 }else{
  set('#ocean header .eyebrow','global.series');
  set('#return','route.home','lastChild');
  set('#headline','scene.gift');
  set('#openExhibit','global.gallery');
  set('#visitPal','route.play');
  set('#gift','route.again','lastChild');
  set('#unseal','route.find','lastChild');
  set('#reply','route.read','firstChild');
  set('#surpriseText','route.holiday');
  set('#mapMode span','route.map');
  $('#medalButton img').nextSibling.textContent=word('route.earned')+' · '+word('global.award')+' ';
  set('#letter .eyebrow','letter.to');
  set('#letterHeading','letter.title');
  set('#letter a','letter.next','firstChild');
  document.querySelectorAll('#letter p').forEach((el,i)=>el.innerHTML=word.html(['letter.open','letter.body','letter.end'][i]));
 }
})({
  "global.name": "蓝海",
  "global.series": "给蓝海的Repo回信",
  "global.shore": "初见 · 从海边见到的蓝海",
  "global.route": "深海回游 · 给蓝海的回信",
  "global.finale": "十一次快门，一只海豚",
  "global.award": "海的约定",
  "global.gallery": "回忆长廊",
  "cover.title": "初见",
  "cover.to": "致　蓝海",
  "cover.question": "还记得第一张吗？",
  "cover.tag": "初 见",
  "cover.hint": "小海豚捎来了一封信。",
  "cover.open": "拆开信封",
  "cover.back": "信封",
  "first.title": "初见",
  "first.date": "2026.11.21　初见",
  "first.body": "蓝海，第一张拍立得的右下角，\n你画了一枚棕色的小爪印。",
  "first.tag": "第一张",
  "first.photo": "看第一张拍立得 ↗",
  "first.hint": "第一张旁边，还藏着两份礼物。",
  "first.next": "收下初见礼",
  "gift.title": "初见礼",
  "gift.lead": "收到了小海豚，还有一张攻略条。",
  "gift.body": "以后每见一面，就多盖一枚小章。",
  "gift.hint": "小海豚，带我去看看后来吧。",
  "gift.tag": "小海豚",
  "gift.next": "带它去深海",
  "gift.back": "回看初见",
  "scene.gift": "深海回游",
  "print.gift": "玻璃小海豚",
  "story.gift": "你送我的小海豚，今天来带路。沿着珍珠往前游，先找那枚棕色的爪印。",
  "gift.arrival": "从初见带来的小海豚，已经游到了深海。跟着它去找棕色的爪印吧。",
  "scene.first": "初见站台",
  "print.first": "初见的小爪印",
  "story.first": "我们的第一张拍立得。记住右下角那枚棕色的小爪印，后面还会遇见它。",
  "scene.gold": "星光天文台",
  "print.gold": "星星发了芽",
  "story.gold": "我们头顶都冒出了小芽。我从你画的星星里挑了一颗，给海豚指路。",
  "scene.solo": "水族隧道",
  "print.solo": "Ciallo～★",
  "story.solo": "你自己的照片里也藏了一条蓝尾巴。小海豚，快去跟它打个招呼。",
  "scene.knight": "月下骑士城",
  "print.knight": "权杖骑士",
  "story.knight": "你画的小骑士带着权杖，从那张塔罗牌里，一路跑到了月亮底下。",
  "scene.blue": "蓝花药房",
  "print.blue": "蓝色的心",
  "story.blue": "你在蓝色的心旁边画了一只小药箱，还记得叮嘱我，天冷了要注意身体。",
  "scene.snow": "初雪市集",
  "print.snow": "12 ♡ 20",
  "story.snow": "雪人、铃铛、礼物盒。我最喜欢的，还是日期中间那颗小小的心。",
  "scene.luck": "四叶草森林",
  "print.luck": "信里的幸运草",
  "story.luck": "幸福、平安、天天开心。你写了三个愿望。第四片，留给我写吧。",
  "scene.pink": "粉色摩天轮",
  "print.pink": "又见小爪印",
  "story.pink": "找到了！初见的那枚爪印，这次变成了粉色，还在同一个角落。",
  "scene.violet": "紫藤花径",
  "print.violet": "紫色的小花",
  "story.violet": "下次游到这朵紫色的小花旁边，小海豚就知道，离家很近了。",
  "scene.ginger": "圣诞小屋",
  "print.ginger": "姜饼人的圣诞节",
  "story.ginger": "姜饼人守着一封圣诞信。那天抽到的，恰好是你亲手写的那张。",
  "scene.cake": "草莓蛋糕店",
  "print.cake": "蓝海牌蛋糕店",
  "story.cake": "蓝海牌蛋糕店开张啦！一份草莓蛋糕，配攻略条上的第十一枚小章。",
  "route.home": "初见",
  "route.gift": "礼物",
  "route.again": "回看礼物",
  "route.photo": "放大拍立得 ↗",
  "route.find": "寻珠开包",
  "route.play": "陪海豚玩 ♡",
  "route.map": "珍珠图",
  "route.follow": "跟随海豚",
  "route.begin": "一键回游",
  "route.auto": "自动回游",
  "route.pause": "暂停回游",
  "route.replay": "重新回游",
  "route.all": "回看完整航线 →",
  "route.continue": "从第 {n} 颗继续 →",
  "route.jump": "点亮第 {n} 颗 →",
  "route.back": "回到第 {n} 张 →",
  "route.sea": "回到深海 →",
  "route.holiday": "抽圣诞贺卡",
  "route.holidayAgain": "重看圣诞贺卡",
  "route.read": "拆开回信",
  "route.earned": "成就解锁",
  "hint.touch": "上滑潜入下一幕 · 下滑回看",
  "hint.wheel": "滚轮前进或后退 · 点珍珠继续",
  "hint.pat": "长按摸摸它 · 轻点继续",
  "hint.key": "按 P 摸摸它 · 轻点继续",
  "hint.auto": "跟着小海豚，游向下一段回忆",
  "hint.last": "回头看，十一张照片连成了什么？",
  "hint.map": "从 1 开始，按顺序点亮十一颗珍珠",
  "hint.next": "下一颗是 {n} 号，也可以点小海豚",
  "hint.end": "最后一段路，游回出发的地方。",
  "hint.trace": "小海豚正在把回忆连起来…",
  "hint.warn": "先找到发光的 {n} 号珍珠吧。",
  "hint.done": "点珍珠回看，点幸运草拆信",
  "hint.free": "点罗盘换景，或回到深海看终章",
  "stamps.title": "小蓝海的攻略条",
  "stamps.ink": "{title} (^^)",
  "stamps.seal": "好感度",
  "stamps.counter": "{n}/{total}",
  "stamps.progress": "{edition}　·　{n} / {total} 枚",
  "stamps.original": "原件",
  "stamps.replica": "复刻版",
  "stamps.showOriginal": "看原件",
  "stamps.showReplica": "看复刻版",
  "stamps.zoom": "放大看",
  "stamps.restore": "恢复大小",
  "stamps.empty": "第一枚小章，留给初见。",
  "stamps.badge": "第{n}枚小章　·　好感度 {mark}",
  "stamps.fifth": "第一次「加满」",
  "stamps.sixth": "加满以后，又从「+1」开始。",
  "stamps.finale": "第十一枚章，第二次「加满」",
  "stamps.intro": "每点亮一颗珍珠，就盖一枚小章。集齐十一枚，看看那张真的攻略条。",
  "stamps.halfway": "还以为攻略条到头了，翻到下一张，还有一枚小小的「+1」。",
  "stamps.story": "盖到这里，纸上还留着好多空白。下次见面，再往下盖吧。",
  "stamps.float": "好感度 {mark}",
  "stamps.floatHalf": "第一次加满",
  "stamps.floatFull": "里程碑 · {n} 枚",
  "award.kicker": "成 就 解 锁",
  "award.tally": "攻略条里程碑　·　{total} / {total}",
  "award.wish": "从第一张的爪印，到第十一张的草莓蛋糕。\n原来每一次见面，都藏在这枚章里。",
  "award.keep": "收下纪念章",
  "award.continue": "继续写故事",
  "award.letter": "带着它拆开回信 →",
  "christmas.occasion": "Merry Christmas",
  "christmas.title": "那年圣诞，",
  "christmas.snow": "海里下了一场雪。",
  "christmas.loading": "小海豚正在送来贺卡…",
  "christmas.reveal": "我抽中了你亲手写的贺卡。",
  "christmas.draw": "抽出贺卡",
  "christmas.zoom": "放大看贺卡",
  "christmas.keep": "收好，回到深海",
  "pack.kicker": "{name}  ·  画切收藏包",
  "pack.serial": "Nº {n}  /  {total}",
  "pack.hint": "沿封口横向划开",
  "pack.tear": "拆开卡包",
  "pack.opened": "{place}  ·  {n} / {total}",
  "pack.edition": "{name}  ✧  {n} / {total}",
  "pack.replay": "再拆一次",
  "pack.flipBack": "翻到背面",
  "pack.flipFront": "翻回正面",
  "pack.zoom": "放大细看",
  "pack.zoomArt": "放大插画",
  "pack.restore": "恢复大小",
  "pack.keep": "收进展柜",
  "pack.next": "找下一包 →",
  "pack.finish": "收好，回到海里 ✧",
  "pack.return": "返回展柜",
  "pack.collected": "已收藏",
  "pack.locked": "待收藏",
  "atlas.title": "场景图鉴",
  "atlas.start": "起点",
  "atlas.locked": "未解锁",
  "atlas.current": "当前",
  "atlas.next": "下一站",
  "atlas.visited": "已到访",
  "atlas.preview": "自由预览　·　任选一站，不影响收藏进度",
  "atlas.progress": "{n} / {total} 颗珍珠已点亮",
  "atlas.unlock": "按顺序解锁下一站",
  "atlas.stop": "第{n}站",
  "keepsake.save": "保存纪念卡",
  "keepsake.closing": "故事还在继续……",
  "keepsake.drawing": "正在绘制纪念卡…",
  "keepsake.mobile": "长按上图保存，或点下方按钮下载。",
  "keepsake.desktop": "1080 × 1440  ·  不含原照与信件",
  "keepsake.download": "下载纪念卡",
  "letter.to": "给 蓝 海",
  "letter.title": "第四片，是遇见你",
  "letter.open": "第一张右下角的小爪印，\n游到第八张，就变成了粉色。",
  "letter.body": "你在信里种下的幸运草，也长大了。\n幸福、平安、天天开心，\n这三个愿望，也送给你。",
  "letter.end": "我的幸运，是刚好遇见你。",
  "letter.next": "带上回信，翻到下一页",
  "end.title": "故事还在继续",
  "end.lead": "从第一枚爪印，到第十一张草莓蛋糕。",
  "end.body": "第十一枚章盖好了。\n第十二张，留给下一次见面。",
  "end.eight": "第八张",
  "end.twelve": "第十二张",
  "end.hint": "小海豚，我们下次见。",
  "end.egg": "下一张，右下角会画什么呢？",
  "end.again": "回看十一颗珍珠",
  "pal.title": "小海豚在摸鱼",
  "pal.home": "回到旅程",
  "pal.hint": "轻点小海豚，摸摸它",
  "pal.bubble": "用鼻尖顶泡泡",
  "pal.star": "追一颗小星星",
  "pal.roll": "钻个泡泡圈",
  "pal.love": "给你吹颗心",
  "pal.nap": "枕着泡泡打个盹",
  "pal.pat": "好喜欢，再摸一下",
  "pal.pause": "暂停",
  "pal.start": "播放",
  "pal.hide": "只看海豚",
  "pal.menu": "轻点空白处，叫回菜单"
});
