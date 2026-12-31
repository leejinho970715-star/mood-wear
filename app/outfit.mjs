export function outfit(host,initial,basePath=""){
 const products=[["무신사 스탠다드","릴렉스드 베이식 블레이저",1,"3775960"],["커버낫","아치로고 후디",2,"5321961"],["마뗑킴","스트라이프 니트 카디건",1,"3650861"],["무신사 스탠다드","릴렉스 핏 옥스포드 셔츠",1,"854337"],["디스이즈네버댓","Brushed Paint Tee",2,"6019842"],["인사일런스","스모킹 페이드 데님 재킷",2,"3533108"],["무신사 스탠다드","와이드 밴딩 슬랙스",1,"908908"],["리바이스","501 오리지널 리지드",2,"2425479"],["무신사 스탠다드","립스탑 파라슈트 카고 팬츠",2,"3758251"],["무신사 스탠다드 우먼","플리츠 미디 스커트",1,"2117253"],["아디다스","삼바 OG",1,"5042976"],["뉴발란스","530 M530PT",2,"136777"],["컨버스","척 70 클래식 블랙",2,"810033"],["닥터마틴","1461",1,"3142126"],["아식스","젤 카야노 14 블랙 실버",2,"3850001"],["시티브리즈","스트라이프 블루종 셔츠",1,"3967421"],["세터","클래시 노스텔지아 그래픽 티셔츠",2,"4074566"],["글로니","G 클래식 롱 슬리브",1,"3031882"],["무신사 스탠다드","와이드 데님 라이트 인디고",2,"3676074"],["그라미치","우먼스 개버딘 버뮤다 팬츠",2,"2483945"],["아수라","언발란스 셔링 나시 네온",1,"2591169"],["메무아","스티치 시스링 티셔츠",2,"4953994"],["시그니처","트위스트 커브드 코튼 팬츠",2,"5313497"],["무신사 스탠다드","릴렉스드 린넨 셔츠",1,"5627608"],["데꼬로소","소프트 코튼 브이넥 니트",1,"6000441"],["무신사 스탠다드","와이드 치노 팬츠",1,"1115290"],["무신사 스탠다드","투 턱 와이드 데님",1,"2447796"],["무신사 스탠다드","라이트웨이트 후디드 윈드브레이커",2,"1334180"],["아식스","젤 1130 크림 클레이 그레이",2,"4526932"],["리복","클럽 C 85 화이트",1,"1322163"],["파르티멘토","레이어드 롱 슬리브",2,"2699723"],["무신사 스탠다드 우먼","언밸런스 랩 스커트",1,"1662383"]]
 const themes=[["강렬함","Intense","긴장감이 높은 날은 선명한 색이나 힘 있는 실루엣으로 에너지를 표현해요.","27 5 21","8 22 7","14 12 10"],["설렘","Vibrant","설레는 기분을 상의 색으로 보여주고 밝은 하의로 연결해요.","24 16 15","26 18 25","29 28 12"],["차분함","Soft","조금 지친 날, 여유 있는 핏과 부드러운 질감을 골랐어요.","1 30 2","18 26 6","11 28 29"],["평온함","Serene","가벼운 소재와 자연스러운 색을 겹쳐 편안한 분위기를 이어가요.","23 3 15","25 26 18","28 29 10"]]

 const root=host.shadowRoot||host.attachShadow({mode:'open'})
 let theme=Math.max(0,themes.findIndex(t=>t[0]===initial)),occasion=0,variant=0
 root.innerHTML=`<style>:host{display:block;max-width:100%;width:100%;clear:both;scroll-margin-top:100px;container-type:inline-size;--ink:#1b1c1a;--accent:#f5df32;--paper:#fff;--edge:8px;--pill:6px;--line:1px solid #222;--bar:var(--ink);--active:var(--accent)}
*{box-sizing:border-box}
section{margin:clamp(30px,5cqw,90px) auto;width:min(91%,1360px);padding:clamp(18px,3cqw,50px);color:var(--ink);background:var(--paper);font:500 16px/1.55 'Pretendard Variable',Arial,'Malgun Gothic',sans-serif;letter-spacing:-.03em;text-align:left;word-break:keep-all;overflow-wrap:anywhere}
header,.tools,.options,.row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:space-between}
header strong{font:800 13px/1.4 monospace;letter-spacing:.08em;display:flex;align-items:center;gap:12px}
header strong:before{content:'';width:16px;height:16px;background:var(--accent);border:var(--line);border-radius:var(--pill)}
h2{font-size:clamp(26px,4.2cqw,66px);letter-spacing:-.055em;line-height:1.08;margin:24px 0 12px}
p{margin:0 0 26px;font-size:clamp(15px,1.2cqw,18px)}
button,select{cursor:pointer;max-width:100%;min-height:46px;font-family:inherit;font-weight:700;font-size:14px;white-space:nowrap;padding:0 20px;border-radius:var(--pill);border:var(--line);background:var(--paper);color:var(--ink);transition:background .16s,color .16s,transform .16s}
select{padding:0 12px;min-width:min(220px,100%)}
button[aria-pressed=true],.remix{background:var(--bar);color:var(--active)}
.remix{display:flex;align-items:center;justify-content:center;gap:12px}
.remix:after{content:'↻';font:22px/1 Arial}
.options{justify-content:flex-start;gap:12px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,1.65cqw,30px);margin:26px 0 20px}
a{color:inherit;text-decoration:none;display:flex;flex-direction:column;border-radius:var(--edge);min-width:0;overflow:hidden}
.photo{display:grid;place-items:center;position:relative;aspect-ratio:1.22;background:#fff;width:100%}
.photo i{width:76%;aspect-ratio:1;background-size:400% 400%;background-repeat:no-repeat;transition:transform .25s}
.photo small{position:absolute;left:10px;top:10px;background:#f3f3f2;color:#252525;font-size:11px;font-weight:700;letter-spacing:.025em;border-radius:var(--pill);padding:3px 8px}
.info{display:flex;flex:1;flex-direction:column;padding:18px;align-items:flex-start}
.info small{font-size:13px;font-weight:650;letter-spacing:-.02em}
.info b{font-size:clamp(16px,1.55cqw,23px);line-height:1.35;margin:5px 0 18px}
em{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:12px;border-top:1px solid #8886;font:700 13px Arial,sans-serif}
em:after{content:'↗';font-size:18px}
.row small{font-size:13px;opacity:.85;line-height:1.6}
:focus-visible{outline:3px solid #408af3;outline-offset:3px}
@media(hover:hover){a:hover .photo i{transform:scale(1.045)} button:hover{transform:translateY(-2px);background:var(--accent);color:var(--ink)}}
@container (max-width:950px){section{width:94%;padding:20px}.info{padding:13px}.photo{aspect-ratio:1}.photo i{width:84%}.tools,.options{gap:10px}button{padding:0 14px}}
@container (max-width:680px){
 section{padding:16px;width:94%}header{gap:16px}header select{width:100%}h2{margin-top:22px;font-size:clamp(22px,6.4cqw,32px)}p{font-size:14px;margin-bottom:20px}
 .tools,.options{width:100%;display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
 .options{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
 button{font-size:clamp(11px,3.35cqw,14px);min-height:44px;padding:0 3px}
 .remix{font-size:14px}.grid{grid-template-columns:1fr;gap:14px;margin:20px 0}
 a{display:grid;grid-template-columns:38% minmax(0,1fr);align-items:stretch}
 .photo{aspect-ratio:auto;min-height:142px;padding-top:18px}
 .photo i{width:94%}.photo small{font-size:10px;top:6px;left:5px;padding:2px 5px}
 .info{padding:12px 10px}.info b{font-size:15px;margin-bottom:12px}.info small,em{font-size:12px}em{padding-top:8px}
 .row small{font-size:12px}
}
@container (max-width:310px){section{padding:12px}.options{grid-template-columns:1fr}.options button{font-size:14px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
:host{--edge:22px;--pill:36px;--active:#fff;--paper:#f5f4f0;--line:1px solid #232323}
section{width:100%;padding:clamp(16px,2.6cqw,42px);border-radius:clamp(20px,3vw,40px);background:color-mix(in srgb,var(--accent) 17%,#faf9f6)}
header strong:before{border:none;border-radius:50%}
h2{font-family:Arial,sans-serif;font-weight:600}h2 i{font-family:Georgia,serif;font-weight:400}
a{background:white}
.photo small{background:#f5f4f0}
@media(hover:hover){button:hover{background:#333;color:white}}

.row{gap:18px;align-items:center}.row small{flex:1 1 380px}
.row .musinsa{display:inline-flex;flex-flow:row nowrap;align-items:center;justify-content:center;background:var(--ink);color:white;padding:0 19px;font-weight:700;font-size:14px;min-height:46px;border-radius:var(--pill);white-space:nowrap;box-shadow:none}
.row .musinsa:hover{text-decoration:underline}
@container(max-width:680px){.row .musinsa{width:100%}}

.origin{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:18px;padding-top:16px;border-top:1px solid #8886;font-size:14px;font-weight:700}
.origin a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;background:var(--paper);border:var(--line);box-shadow:none;border-radius:var(--pill);font-size:13px}
.origin a:hover{text-decoration:underline}
@container(max-width:500px){.origin a{width:100%}}
</style><section aria-label="무신사 코디 추천"><header><strong>Mood Picks　×　MUSINSA</strong><select aria-label="추천 테마">${themes.map(([key,title])=>'<option>'+key+' · '+title+'</option>').join('')}</select></header><div class="origin"><span>무신사 입점 브랜드 추천 · 외부 상품</span><a href="#own-edit">MOODWEAR 자체 컬렉션 →</a></div><div aria-live="polite"><h2></h2><p></p></div><div class="tools"><div class="options" role="group" aria-label="스타일 기준">${['테마 중심','단정하게','활동적으로'].map(x=>'<button type="button">'+x+'</button>').join('')}</div><button class="remix" type="button">다른 코디</button></div><div class="grid" aria-live="polite"></div><div class="row"><small>상품 사진을 참고해 AI로 재현한 예시입니다. 추천 상품은 무신사에서 새 탭으로 열립니다. 실제 디자인과 재고는 상세 페이지에서 확인하세요.</small><a class="musinsa" href="https://www.musinsa.com/" target="_blank" rel="noopener noreferrer">무신사 바로가기 ↗</a></div></section>`
 const get=s=>root.querySelector(s)
 function draw(){
 const [key,title,note,...slots]=themes[theme]
 get('select').selectedIndex=theme
 host.style.setProperty('--accent',['#D94848','#F4CB45','#507DBB','#83A88B'][theme]);get('h2').innerHTML=key+' <i>'+title+'</i>'
 get('p').textContent=note
 root.querySelectorAll('.tools button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===occasion)))
 const selected=slots.map((slot,i)=>slot.split(' ').map((id,j)=>({id:+id,score:3-j+(occasion===+products[id][2]?4:0)})).sort((a,b)=>b.score-a.score)[variant].id)
 get('.grid').innerHTML=selected.map((id,i)=>{
 const [brand,name,,sku]=products[id]
 const sheet=basePath+'/edit-'+Math.floor(id/16)+'.webp'
 const position=(id%4)*100/3+'% '+Math.floor(id%16/4)*100/3+'%'
 return `<a href="https://www.musinsa.com/products/${sku}" target="_blank" rel="noopener noreferrer"><div class="photo"><i aria-hidden="true" style="background-image:url('${sheet}');background-position:${position}"></i><small>AI 재현 예시</small></div><div class="info"><small>${['TOP','BOTTOM','SHOES'][i]}  /  ${brand}</small><b>${name}</b><em>무신사에서 보기</em></div></a>`
 }).join('')
  window.labMetrics?.watch(get('.grid'))
 }
 get('select').onchange=e=>{window.labMetrics?.theme('filter');theme=e.target.selectedIndex;variant=0;draw()}
 root.querySelectorAll('.tools button').forEach((b,i)=>b.onclick=()=>{window.labMetrics?.theme('occasion');occasion=i;variant=0;draw()})
 get('.remix').onclick=()=>{window.labMetrics?.theme('remix');variant=(variant+1)%3;draw()}
 host.choose=value=>{const n=themes.findIndex(t=>t[0]===value);if(n>=0){theme=n;variant=0;draw()}}
 draw()
 const observer=new IntersectionObserver(([entry])=>{
  document.documentElement.classList.toggle('outfit-in-view',entry.isIntersecting)
 })
 observer.observe(host)
 return ()=>{window.labMetrics?.unwatch(get('.grid'));observer.disconnect();document.documentElement.classList.remove('outfit-in-view')}
}
