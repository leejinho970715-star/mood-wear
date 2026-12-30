export function outfit(host,initial){
 const products=[["무신사 스탠다드","릴렉스드 베이식 블레이저","25242a","j","1","3775960"],["커버낫","아치로고 후디","aaa9a8","h","2","5321961"],["마뗑킴","스트라이프 니트 카디건","373338","j","1","3650861"],["무신사 스탠다드","릴렉스 핏 옥스포드 셔츠","fffdf7","j","1","854337"],["디스이즈네버댓","Brushed Paint Tee","201f20","t","2","6019842"],["인사일런스","CALIK 데님 보머 재킷","686a6a","j","2","2736705"],["무신사 스탠다드","와이드 밴딩 슬랙스","222226","p","1","908908"],["리바이스","501 오리지널 리지드","2f435b","p","2","2425479"],["무신사 스탠다드","코듀로이 파라슈트 카고 팬츠","2e302f","p","2","4210168"],["무신사 스탠다드 우먼","플리츠 미디 스커트","232327","s","1","2117253"],["아디다스","삼바 OG","242424","f","1","5042976"],["뉴발란스","530 M530PT","b3b7b2","f","2","136777"],["컨버스","척 70 클래식 블랙","27272b","f","2","810033"],["닥터마틴","1461","221d1a","f","1","3142126"],["아식스","젤 카야노 14 블랙 실버","535459","f","2","3850001"],["시티브리즈","스트라이프 블루종 셔츠","99bad9","j","1","3967421"],["푸마 × 아더에러","배색 티셔츠","315fcb","t","2","836838"],["글로니","리브 스쿱 롱 슬리브","29272a","l","1","3704360"],["무신사 스탠다드","와이드 데님 라이트 인디고","92aeca","p","2","3676074"],["그라미치","우먼스 개버딘 버뮤다 팬츠","222f46","b","2","2483945"],["아수라","언발란스 셔링 나시","242327","v","1","2591182"],["빈트릴","인사이드 아웃 오버핏 티셔츠","262525","t","2","2470829"],["시그니처","트위스트 커브드 코튼 팬츠","2d2b2a","p","2","5313497"],["무신사 스탠다드","릴렉스드 린넨 셔츠","fffdf7","j","1","5627608"],["데꼬로소","소프트 코튼 브이넥 니트","e5af27","l","1","6000441"],["무신사 스탠다드","와이드 치노 팬츠","c9b69b","p","1","1115290"],["무신사 스탠다드","투 턱 와이드 데님","efe7d7","p","1","2447796"],["언아웃핏","시그네이쳐 윈드브레이커","b22f35","j","2","709030"],["아식스","젤 1130 크림 클레이 그레이","ddd5ca","f","2","4526932"],["리복","클럽 C 85 리플렉트","f6f4ee","f","1","810767"],["파르티멘토","레이어드 롱 슬리브","faf9f3","l","2","2699723"],["무신사 스탠다드 우먼","언밸런스 랩 스커트","242529","s","1","1662383"]]
 const themes=[["강렬함","Intense","긴장감이 높은 날은 선명한 색이나 힘 있는 실루엣으로 에너지를 표현해요.","27 5 21","8 22 7","14 12 10"],["설렘","Vibrant","설레는 기분을 상의 색으로 보여주고 밝은 하의로 연결해요.","24 16 15","26 18 25","29 28 12"],["차분함","Soft","조금 지친 날, 여유 있는 핏과 부드러운 질감을 골랐어요.","1 30 2","18 26 6","11 28 29"],["평온함","Serene","가벼운 소재와 자연스러운 색을 겹쳐 편안한 분위기를 이어가요.","23 3 15","25 26 18","28 29 10"]]

 const root=host.shadowRoot||host.attachShadow({mode:'open'})
 let theme=Math.max(0,themes.findIndex(t=>t[0]===initial)),occasion=0,variant=0
 const paths={j:'M34 12L8 26 2 78 18 81 26 47 25 90H75L74 47 82 81 98 78 92 26 66 12 50 27Z M50 27V90 M34 12L39 35 50 27 61 35 66 12',t:'M36 15L7 29 16 51 26 46V87H74V46L84 51 93 29 64 15Q50 32 36 15Z',l:'M34 12L14 26 5 83 18 86 28 47V90H72V47L82 86 95 83 86 26 66 12Q50 39 34 12Z',v:'M29 14H38L69 28V12H75L70 82 27 90 32 42Z',p:'M23 8H77L86 93H56L50 37 44 93H14Z M23 15H77 M50 15V30',b:'M20 19H80L86 79H54L50 45 46 79H14Z M20 26H80',s:'M31 15H69L88 79 12 89Z M31 22H69 M60 23L33 84',f:'M6 39Q26 55 40 34L65 53Q95 54 95 68Q68 76 5 70Z M5 64Q60 70 94 62 M42 41L53 52 M51 43L61 52'}
 paths.h=paths.l+' M34 16Q35 -6 65 8L66 16 50 31Z M32 74L38 59H62L68 74Z'
 root.innerHTML=`<style>
 :host{display:block;clear:both;max-width:100%;scroll-margin-top:96px;--accent:#1b1b1b}
 *{box-sizing:border-box}section{margin:4vw auto;width:min(92%,1280px);padding:clamp(18px,3vw,46px);background:#fff;color:#151515;border:1px solid currentColor;border-radius:20px;font:500 15px/1.55 Arial,'Malgun Gothic',sans-serif;letter-spacing:-.03em;text-align:left}
 header,.tools,.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,.row{justify-content:space-between}
 small{display:block;font-size:12px;letter-spacing:.03em}h2{margin:8px 0;font-size:clamp(23px,3.3vw,48px);line-height:1.1;letter-spacing:-.055em}
 p{margin:10px 0 20px;word-break:keep-all}button,select{font:700 14px Arial,sans-serif;cursor:pointer;border:1px solid currentColor;border-radius:20px;min-height:44px;padding:0 13px;background:transparent;color:inherit}select{color:#181818;background:white}
 button[aria-pressed=true],button:hover{color:white;background:var(--accent);border-color:transparent}
 .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:20px 0}
 a{display:flex;align-items:center;gap:12px;background:#f6f5f1;color:#151515;text-decoration:none;border-radius:20px;padding:15px;min-height:135px}
 svg{width:32%;max-width:130px;flex:none;transition:transform .3s}a:hover svg{transform:rotate(-4deg) scale(1.09)}
 b{display:block;margin:4px 0;font-size:16px;line-height:1.35}a span{word-break:keep-all;overflow-wrap:anywhere}em{display:block;font-style:normal;font-size:12px;margin-top:12px;text-decoration:underline}
 .row small{max-width:75ch;opacity:.83;word-break:keep-all}
 @media(max-width:1000px){a{flex-direction:column;align-items:start}svg{width:90px;align-self:center}}
 @media(max-width:660px){.grid{grid-template-columns:1fr;gap:8px}a{flex-direction:row;align-items:center;min-height:98px;padding:10px}svg{width:72px}b{font-size:14px}em{margin-top:4px}.tools{gap:5px}button{padding:0 10px;font-size:13px}section{margin:30px auto}select{max-width:100%}}
 </style><section aria-label="무신사 코디 추천"><header><small>STYLE EDIT　/　MUSINSA ↗</small><select aria-label="추천 테마">${themes.map(([key,title])=>'<option>'+key+' · '+title+'</option>').join('')}</select></header>
 <div aria-live="polite"><h2></h2><p></p></div>
 <div class="tools">${['테마 중심','단정하게','활동적으로'].map(x=>'<button type="button">'+x+'</button>').join('')}</div>
 <div class="grid"></div><div class="row"><small>제품 그림은 색상과 형태를 나타낸 예시입니다. 실제 디자인과 판매 여부는 무신사에서 확인하세요.</small><button type="button">다른 코디 ↻</button></div></section>`
 const get=s=>root.querySelector(s)
 function draw(){
 const [key,title,note,...slots]=themes[theme]
 get('select').selectedIndex=theme
 get('h2').textContent=key+' · '+title
 get('p').textContent=note
 root.querySelectorAll('.tools button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===occasion)))
 const selected=slots.map((slot,i)=>slot.split(' ').map((id,j)=>({id:+id,score:3-j+(occasion===+products[id][4]?4:0)})).sort((a,b)=>b.score-a.score)[variant].id)
 get('.grid').innerHTML=selected.map((id,i)=>{
 const [brand,name,color,shape,,sku]=products[id]
 return `<a href="https://www.musinsa.com/products/${sku}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#${color}" stroke="#0005" stroke-width="1.3" stroke-linejoin="round" d="${paths[shape]}"/></svg><span><small>${['TOP','BOTTOM','SHOES'][i]} / ${brand}</small><b>${name}</b><em>무신사에서 보기 ↗</em></span></a>`
 }).join('')
 }
 get('select').onchange=e=>{theme=e.target.selectedIndex;variant=0;draw()}
 root.querySelectorAll('.tools button').forEach((b,i)=>b.onclick=()=>{occasion=i;variant=0;draw()})
 get('.row button').onclick=()=>{variant=(variant+1)%3;draw()}
 host.choose=value=>{const n=themes.findIndex(t=>t[0]===value);if(n>=0){theme=n;variant=0;draw()}}
 draw()
}
