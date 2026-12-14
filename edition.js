const $ = selector => document.querySelector(selector);
const projects = [
  {
    name:'OPPO Find X9 Ultra 與 X9s', type:'產品主視覺', cover:'find-station',
    text:'同一位代言人，兩種產品個性。Ultra 用深橄欖綠呼應機身，X9s 則用淺色調。橫式廣告讓人物和手機並列，直式燈箱把視線集中在手中的鏡頭。後兩張為通路情境示意。',
    images:[['find','Find X9 Ultra 台灣橫式主視覺'],['find-s','Find X9s 台灣橫式主視覺'],['find-station','車站燈箱情境示意'],['find-print','雙機型產品介紹印刷示意']]
  },
  {
    name:'HONOR 600 系列', type:'整合行銷視覺', cover:'honor-campaign',
    text:'以手機的橘色串起服裝、背景和產品。從橫幅到人形立牌，讓代言人的手勢把目光帶回手機。外牆與立牌為情境示意。',
    images:[['honor','HONOR 600 系列台灣代言人主視覺'],['honor-campaign','雙版廣告外牆示意'],['honor-meet','人形立牌陳列示意']]
  },
  {
    name:'OPPO 尋夢者計畫', type:'活動識別', cover:'dream',
    text:'交握的雙手是這套活動識別的起點。金色筆觸橫跨畫面，延伸到海報和證書時，保留相同的題字與光線。海報與證書為印刷情境示意。',
    images:[['dream','尋夢者計畫主視覺與手寫標準字'],['dream-print','雙海報應用示意'],['dream-cert','結訓證書示意']]
  },
  {
    name:'OPPO Reno10 發表會', type:'沉浸式影像', cover:'rena', film:true,
    text:'投影從舞台延伸到兩側牆面。環狀光紋沿著空間展開，把觀眾席、表演者和主畫面放進同一個場景。',
    images:[['rena','Reno10 記者會的環景光紋與座席']]
  },
  {
    name:'OPPO 年節設計', type:'品牌禮贈品', cover:'newyear',
    text:'把 OPPO 字母拆成圓潤的幾何圖形，在深灰與亮黃的紙面上重新排列。從外盒到信封，藉由開盒順序一層層露出品牌綠。',
    images:[['newyear','年節禮品與綠色圖形設計'],['newyear-set','年節禮品包裝組合']]
  },
  {
    name:'花城廣州', type:'書籍與編排', cover:'flower-book',
    text:'用花朵的顏色串起城市影像與章節。跨頁留給風景，圖集則以小尺度的照片排列，讓讀者在翻頁之間切換觀看距離。以下為書冊設計提案與情境示意。',
    images:[['flower-book','嶺南花都書冊跨頁示意'],['flower-pink','花城圖集翻頁示意'],['flower','花城廣州兩版編排提案']]
  },
  {
    name:'OPPO 領航者計畫', type:'活動與空間視覺', cover:'lead',
    text:'蜿蜒的道路從標題一路穿過山景，把「領航」轉成行進的方向。活動海報和頒獎牌沿用同一組山色與題字。以下為應用情境示意。',
    images:[['lead','領航者訓練營海報示意'],['lead-award','頒獎牌設計示意']]
  },
  {
    name:'OPPO 五月心意獻禮', type:'電商活動', cover:'may',
    text:'用花朵與氣泡包圍當期主打商品，再把禮物盒變成抽獎活動的主角。兩張商店橫幅共享同一組粉色調，分別帶出選購與開獎。',
    images:[['may','五月心意獻禮電商橫幅'],['may-play','五月禮遇幸運開獎活動視覺']]
  },
  {
    name:'2023 公司過年賀卡', type:'OPPO 台灣｜節慶設計', cover:'rabbit',
    text:'把 OPPO 的字母拆開再組合，用圓弧勾出兔子的身體，再添上一雙細長的耳朵。灰色底紙襯出粉紅色的漸層，四角的小花與新年祝福圍成一圈。第一張為紙張與光影的情境示意，第二張是直式賀卡原稿。',
    images:[['rabbit','兔年賀卡與粉色紙卷的情境示意'],['rabbit-art','OPPO 台灣 2023 兔年賀卡原稿']]
  },
  {
    name:'2024 Reno11 內部動員會', type:'OPPO 台灣｜活動主視覺', cover:'reno11',
    text:'兩道立體結構交錯成「11」，一道光沿著人物前進的方向穿過畫面，呼應「創新進取，共創輝煌」。從橫式電視牆換到直式入口背板時，標題移到上方，保留人物與光束的方向。',
    images:[['reno11','Reno11 動員會主視覺燈箱情境示意'],['reno11-screen','2024 OPPO Reno11 系列內部動員會電視牆橫式設計'],['reno11-entry','進場處背板直式設計']]
  },
  {
    name:'英業達文化牆', type:'空間與資訊設計', cover:'inventec',
    text:'從左側的 AI Center 字樣出發，光束引導視線走向右側的環形圖。紅、藍、紫三個區域分別呈現智慧製造、智慧醫療與自主機器。遠看先辨認領域，走近再讀每一項應用。第二張為牆面情境示意。',
    images:[['inventec-art','英業達 AI Center 文化牆完整主視覺'],['inventec','金屬百葉牆上的文化牆情境示意']]
  }
];
const deck = $('.deck'), menu = $('#menu'), film = $('#film'), catalog = $('#catalog'), detail = $('#detail');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// Draw each annotation once, as its paragraph comes into view.
if ('IntersectionObserver' in window && !reduce.matches) {
  const accents = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('annotated');
      accents.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('.bio-copy p').forEach(p=>accents.observe(p));
}
const asset = name => 'assets/work/' + name + '.webp';
const num = n => String(n).padStart(2,'0');
const wrap = n => (n + projects.length) % projects.length;
let current = 0;
function imageFor(key,alt,cover=false) {
  const image = new Image();
  if(cover){
    image.width=680;
    image.height=440;
    image.loading='lazy';
    image.sizes='(max-width:740px) 84vw, (max-aspect-ratio:11/10) 86vw, 49vw';
    const large=key==='dream'?'dream-cover':key;
    const width=key==='dream'?1460:key==='rena'?960:key==='newyear'?1280:key==='may'?1520:1536;
    image.srcset=asset(key+'-sm')+' 680w, '+asset(large)+' '+width+'w';
  }
  image.src=asset(key);
  image.alt=alt;
  image.draggable=false;
  image.dataset.source='client';
  return image;
}
function selectProject(index, direction=0) {
  current=wrap(index);
  const item=projects[current];
  $('#discipline').textContent=item.type;
  $('#project-title').textContent=item.name;
  $('.count').textContent=num(current+1)+' / '+num(projects.length);
  deck.setAttribute('aria-label','查看'+item.name+'，可用左右方向鍵切換作品');
  deck.replaceChildren(...[2,1,0].map(offset=>{
    const project=projects[wrap(current+offset)];
    return imageFor(project.cover,offset?'':project.name,true);
  }));
  if (direction && !reduce.matches) {
    deck.lastElementChild.animate([
      {transform:'translateX('+direction*15+'%) rotate('+direction*7+'deg)',opacity:.5},
      {transform:'none',opacity:1}
    ],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'});
    $('#current').animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:340});
  }
}
function openProject(index=current) {
  if (catalog.open) catalog.close();
  selectProject(index);
  const project=projects[current];
  $('#case-label').textContent=num(current+1)+' / '+num(projects.length)+'　'+project.type;
  $('#case-title').textContent=project.name;
  $('#case-text').textContent=project.text;
  const media = project.images.map(([key,alt])=>imageFor(key,alt));
  if (project.film) media.unshift($('#film video').cloneNode(true));
  $('#gallery').replaceChildren(...media);
  if(!detail.open) detail.showModal();
  detail.scrollTop=0;
  detail.querySelector('.close').focus({preventScroll:true});
}
projects.forEach((project,i)=>{
  const row=document.createElement('button');
  const label=document.createElement('span'), type=document.createElement('small');
  label.textContent=num(i+1);type.textContent=project.type;
  row.append(label,project.name,type);
  row.onclick=()=>openProject(i);
  $('.directory').append(row);
});
$('.menu-button').onclick=()=>{
  $('.menu-button').setAttribute('aria-expanded','true');
  menu.showModal();
};
menu.onclose=()=>$('.menu-button').setAttribute('aria-expanded','false');
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
$('.cinema').onclick=()=>{
  film.showModal();
  film.querySelector('video').play().catch(()=>{});
};
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    dialog.querySelectorAll('video').forEach(v=>v.pause());
    if(dialog===detail) $('#gallery').replaceChildren();
  });
});
$('.prev').onclick=()=>selectProject(current-1,-1);
$('.next').onclick=()=>selectProject(current+1,1);
$('.inspect').onclick=()=>openProject();
$('.another').onclick=()=>openProject(wrap(current+1));
$('.index-link').onclick=()=>catalog.showModal();
$('.showroom').addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    const step=e.key==='ArrowLeft'?-1:1;
    selectProject(current+step,step);
  }
});
let drag=null, suppressClick=false;
deck.onpointerdown=e=>{
  if (!e.isPrimary || e.button!==0) return;
  drag={start:e.clientX,id:e.pointerId,delta:0};
  suppressClick=false;
  deck.setPointerCapture(e.pointerId);
  deck.classList.add('active');
};
deck.onpointermove=e=>{
  if(e.pointerType==='mouse' && !reduce.matches) {
    const rect=deck.getBoundingClientRect();
    deck.style.setProperty('--pointer-x',(e.clientX-rect.left)+'px');
    deck.style.setProperty('--pointer-y',(e.clientY-rect.top)+'px');
  }
  if(!drag||drag.id!==e.pointerId) return;
  drag.delta=e.clientX-drag.start;
  if(Math.abs(drag.delta)>7) suppressClick=true;
  if (!reduce.matches) {
    deck.style.setProperty('--drag',Math.max(-140,Math.min(140,drag.delta*.7))+'px');
    deck.style.setProperty('--tilt',Math.max(-10,Math.min(10,drag.delta/18))+'deg');
  }
};
deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=e=>{
  if(!drag||drag.id!==e.pointerId) return;
  const step=e.type==='pointerup' && Math.abs(drag.delta)>38?-Math.sign(drag.delta):0;
  drag=null;
  deck.style.removeProperty('--drag');
  deck.style.removeProperty('--tilt');
  deck.classList.remove('active');
  if (step) selectProject(current+step,step);
};
deck.onclick=e=>{if(!suppressClick || e.detail===0) openProject();suppressClick=false;};
selectProject(0);

if ('IntersectionObserver' in window) {
  const cue=$('.down');
  const observer=new IntersectionObserver(([entry])=>{
    cue.classList.toggle('away',entry.intersectionRatio<.3);
  },{threshold:[0,.3]});
  observer.observe($('.hero'));
}
