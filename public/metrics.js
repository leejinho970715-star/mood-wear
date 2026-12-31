// Analytics is opt-in. Never send quiz answers, moods, room data or arbitrary query values.
(() => {
  const site = 'mood', id = 'G-ZED0GT8G75', host = 'mood-wear.vercel.app';
  if (window.labMetrics || location.hostname !== host) return;
  const key = 'usage-analytics-v1', off = 'ga-disable-' + id;
  const room = site === 'room', mood = site === 'mood';
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  let enabled = false, loaded = false, page = '', engaged = false;
  const seen = new WeakSet();
  const gtag = function(){ (window.dataLayer ||= []).push(arguments); };
  function event(name, data={}) {
    if (enabled) gtag('event', name, {send_to:id, ...data});
  }
  function theme(method) {
    if (!enabled) return;
    if (!engaged) event('theme_start',{method});
    engaged = true;
    event('theme_experience',{method});
  }
  function impression(grid) {
    if (!grid || !enabled || seen.has(grid.firstElementChild) || !grid.firstElementChild) return;
    seen.add(grid.firstElementChild);
    const items = [...grid.querySelectorAll('a')].map((a,index)=>({item_id:a.pathname.split('/').pop(),index}));
    event('view_item_list',{item_list_id:'musinsa',items});
  }
  const watcher = new IntersectionObserver(entries=>{
    for (const e of entries) if(e.isIntersecting && e.intersectionRatio >= .25) impression(e.target);
  },{threshold:[0,.25]});
  function watch(grid) {
    if(!grid) return;
    watcher.unobserve(grid);
    watcher.observe(grid);
  }
  const landingSearch = location.search;
  function route(){
    if (!enabled || page === location.pathname) return;
    const first = !page;
    const safe = new URL(location.origin+location.pathname);
    if(first) for(const [k,v] of new URLSearchParams(landingSearch)){
      if(/^utm_(source|medium|campaign|content|term|id)$/.test(k) && /^[\w가-힣 .-]{1,90}$/.test(v)) safe.searchParams.set(k,v);
    }
    if(first && location.search !== safe.search) history.replaceState(history.state,'',safe.href+location.hash);
    let ref = page ? location.origin+page : '';
    if(!page && document.referrer) try{ref=new URL(document.referrer).origin+'/';}catch{}
    page = location.pathname;
    const meta = {page_location:safe.href,page_referrer:ref,page_title:mood?'MOOD WEAR · '+page.split('/')[1]:document.title};
    gtag('set',meta);
    gtag('config',id,{...meta,...(first?{}:{update:true}),send_page_view:first,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:host,cookie_expires:15552000});
    if(!first) event('page_view',meta);
    if(room && /editor\.html$/.test(page)) event('editor_open');
    if(mood && /^\/result\/?$/.test(page)) event('theme_result_view');
    document.querySelectorAll('#style-edit').forEach(h=>watch(h.shadowRoot?.querySelector('.grid')));
  }
  window.labMetrics={event,watch,theme,route,unwatch:grid=>grid&&watcher.unobserve(grid)};
  function enable(){
    if(enabled) return;
    window[off]=false;
    enabled=true;
    if(!loaded){
      loaded=true;
      gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      gtag('js',new Date());

      const script=document.createElement('script');
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      script.async=true;
      document.head.append(script);
    }else gtag('consent','update',{analytics_storage:'granted'});
    route();
  }

  function disable(){
    if(enabled) gtag('consent','update',{analytics_storage:'denied'});
    window[off]=true;
    enabled=false;
    page='';
    engaged=false;
    for(const pair of document.cookie.split(';')){
      const k=pair.split('=')[0].trim();
      if(k==='_ga'||k==='_ga_'+id.slice(2)) for(const domain of ['','; Domain='+host]) document.cookie=k+'=; Max-Age=0; Path=/'+domain;
    }
  }
  function handle(e){
    if(e.defaultPrevented || !enabled || (e.type==='auxclick' && e.button!==1))return;
    const path=e.composedPath(), link=path.find(x=>x.tagName==='A' && x.href);
    if(!link)return;
    if(room){
      if(link.hostname===host && link.pathname.endsWith('/editor.html') && page!==link.pathname) event('editor_click');
      if(link.id==='download-png'||link.id==='download-pdf')event('room_download',{method:link.id.slice(9)});
      if(/(^|\.)ikea\.com$/.test(link.hostname)){
        event('ikea_outbound',{link_domain:link.hostname,link_url:link.origin+link.pathname,link_type:link.pathname.includes('/p/')?'product':'site'});
      }
      return;
    }
    if(!/(^|\.)musinsa\.com$/.test(link.hostname))return;
    const sku=link.pathname.match(/^\/products\/(\d+)\/?$/)?.[1];
    const source=sku?'product':path.some(x=>x.id==='style-edit')?'recommendation':'family';
    if(sku){
      const grid=link.closest('.grid');
      impression(grid);
      event('select_item',{item_list_id:'musinsa',items:[{item_id:sku,index:grid?[...grid.children].indexOf(link):0}]});
    }
    event('musinsa_outbound',{link_domain:link.hostname,link_url:link.origin+link.pathname,link_type:source});
    if(!sku)event(source==='family'?'family_outbound':'recommendation_outbound');
  }
  document.addEventListener('click',handle,true);
  document.addEventListener('auxclick',handle,true);
  if(mood){
    document.addEventListener('pointerup',e=>{if(e.target.closest?.('.meter'))theme('mood_meter')},true);
    document.addEventListener('change',e=>{if(e.target.matches('.studio input[type=range]'))theme('mood_slider')},true);
    document.addEventListener('click',e=>{if(e.target.closest?.('.studio .mix button'))theme('mood_control')},true);
    window.addEventListener('lab-route',route);
    window.addEventListener('lab-mood-select',()=>theme('shop_mood'));
  }
  const el=document.createElement('lab-controls');
  el.id='usage-controls';
  const root=el.attachShadow({mode:'open'});
  root.innerHTML='<style>:host{all:initial;position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:12px;z-index:2147483600;font:13px/1.55 system-ui,sans-serif;color:#181818}section,button{box-sizing:border-box;border:1px solid #888;background:white;color:#171717;border-radius:8px}section{padding:16px;width:min(360px,calc(100vw - 24px));box-shadow:0 3px 24px #0002;word-break:keep-all}p{margin:5px 0 12px}button{cursor:pointer;font:inherit;font-weight:600;min-height:40px;padding:6px 12px}div{display:flex;gap:8px}div button{flex:1}button:last-child{background:#161616;color:white}a{color:inherit}#prefs{font-size:11px;min-height:30px;padding:4px 8px} [hidden]{display:none!important}</style><button id="prefs" hidden>분석 설정</button><section aria-label="선택적 방문 분석"><strong>방문 분석에 동의하시나요?</strong><p>Google Analytics 쿠키로 유입 경로와 '+(room?'편집기 사용 및 IKEA 링크 클릭':'테마 체험 및 추천 상품 클릭')+'을 분석합니다. 거부해도 이용할 수 있으며 분석 설정에서 변경할 수 있습니다. <a href="https://policies.google.com/privacy?hl=ko" target="_blank" rel="noopener noreferrer">Google 개인정보처리방침</a></p><div><button id="no">거부</button><button id="yes">동의</button></div></section>';
  const prefs=root.querySelector('#prefs'),panel=root.querySelector('section');
  function display(open){prefs.hidden=open;panel.hidden=!open;}
  prefs.onclick=()=>{display(true);root.querySelector('#no').focus()};
  function choice(v){
    try{localStorage.setItem(key,v)}catch{}
    if(v==='yes')enable();else disable();
    display(false);
    prefs.focus({preventScroll:true});
  }
  root.querySelector('#no').onclick=()=>choice('no');
  root.querySelector('#yes').onclick=()=>choice('yes');
  const initial=read();
  display(!initial);
  document.body.append(el);
  if(initial==='yes'){
    if(room && location.pathname.endsWith('/editor.html') && document.readyState!=='complete') document.addEventListener('DOMContentLoaded',()=>{if(read()==='yes') enable()},{once:true});
    else enable();
  }
  window.addEventListener('storage',e=>{if(e.key===key){if(e.newValue==='yes')enable();else disable();display(!e.newValue)}});
})();
