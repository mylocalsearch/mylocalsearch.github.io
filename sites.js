/* 왼쪽 플로팅 버튼: 다른 사이트로 이동. 첫 화면에서만 보이고, 설치한 앱·PC판·인쇄에는 나오지 않음 (네 사이트 공용 파일) */
(()=>{const S=[['dadamnote','다담노트','#c8372d'],['agatalk','아가톡','#c93a72'],['jipsayong','집사용','#a85a00'],['mylocalsearch','LocalSearch','#0067b8']];
 const me=location.hostname.split('.')[0];if(!/\.github\.io$/.test(location.hostname)||!S.some(s=>s[0]===me)||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)return;
 const st=document.createElement('style');st.textContent='#sites{position:fixed;left:max(6px,env(safe-area-inset-left));top:50%;transform:translateY(-50%);z-index:9001;display:flex;flex-direction:column;align-items:flex-start;gap:6px;transition:opacity .2s}#sites[hidden]{display:none}#sites a{display:block;box-sizing:border-box;padding:6px 9px;border-radius:99px;color:#fff;font:700 11px/1.2 "Noto Sans KR","Malgun Gothic",system-ui,sans-serif;letter-spacing:-.2px;text-decoration:none;white-space:nowrap;box-shadow:0 1px 5px #0003}#sites a:hover{filter:brightness(1.12)}#sites a:focus-visible{outline:2px solid #222;outline-offset:2px}#sites.top{top:max(10px,env(safe-area-inset-top));transform:none;gap:5px}#sites.row{top:max(4px,env(safe-area-inset-top));transform:none;flex-direction:row;gap:4px}#sites.top a,#sites.row a{font-size:10px;padding:5px 8px}#sites.off{opacity:0;pointer-events:none}html.sitesPad body{padding-top:28px}@media print{#sites{display:none}}';document.head.append(st);
 const n=document.createElement('nav');n.id='sites';n.setAttribute('aria-label','다른 사이트');
 n.innerHTML=S.filter(s=>s[0]!==me).map(([h,t,c])=>`<a href="https://${h}.github.io/" target="_blank" rel="noopener" style="background:${c}">${t}</a>`).join('');document.documentElement.append(n);
 /* 자리: 옆 여백이 있으면 왼쪽 세로, 없으면 위쪽 한 줄. 다담노트 작업 화면은 여백이 넓을 때만 표시 */
 const $=i=>document.getElementById(i),vis=e=>!!e&&e.getClientRects().length>0,web=me==='dadamnote'&&!!$('home');
 const up=()=>{const w=innerWidth;let on=true,m='',pad=false;
  if($('pick')){on=vis($('pick'));if(w<=760)m='top'}
  else if(web){if(vis($('cover'))||vis($('gate'))){if(w<=640)m='row'}else on=vis($('home'))&&w>=1400}
  else if(w<(me==='dadamnote'?1400:1020)){m='row';pad=true}
  n.hidden=!on;n.className=m+(m&&scrollY>30?' off':'');document.documentElement.classList.toggle('sitesPad',pad)};
 up();setInterval(up,300);addEventListener('scroll',up,{passive:true});addEventListener('resize',up)})();
