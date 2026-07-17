(function(){
  // 旧 pages.dev に来たアクセスは新ドメイン savetill.net へ転送（同パスを維持）
  if(location.hostname==='savings-goal-calculator-cfg.pages.dev'){
    location.replace('https://savetill.net'+location.pathname+location.search+location.hash);
    return;
  }
  if(window.__saveTillNav)return;
  window.__saveTillNav=true;

  // Google Analytics 4 (GA4) — measurement ID G-Q8QHQTLGKF. Loaded here so it runs
  // on all pages (nav.js is shared) but not on the old pages.dev host (redirected above).
  (function(){
    var GA_ID='G-Q8QHQTLGKF';
    var g=document.createElement('script');
    g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(g);
    window.dataLayer=window.dataLayer||[];
    function gtag(){dataLayer.push(arguments);}
    window.gtag=gtag;
    gtag('js',new Date());
    gtag('config',GA_ID);
  })();

  var STCUR=localStorage.getItem('stCur')||'$';
  window.ST_CUR=STCUR;

  // Apply the chosen currency symbol to all input prefixes (.pre). Result figures
  // use window.ST_CUR via each tool's fmt(). Symbol swap only — no FX conversion.
  function stApplyCur(){
    var s=window.ST_CUR||'$';
    document.querySelectorAll('.pre').forEach(function(el){el.textContent=s;});
  }
  if(document.readyState!=='loading')stApplyCur();
  else document.addEventListener('DOMContentLoaded',stApplyCur);

  var fav=document.createElement('link');
  fav.rel='icon';fav.type='image/svg+xml';fav.href='favicon.svg';
  document.head.appendChild(fav);

  var st=document.createElement('style');
  st.textContent=[
    '@view-transition{navigation:auto;}',
    'html{background-color:#f1f5f9;}',
    'body{background:#f1f5f9 !important;}',
    '.adslot{display:none !important;}',
    '::view-transition-old(root){animation:none;}',
    '::view-transition-new(root){animation:stfade .35s ease both;}',
    '@keyframes stfade{from{opacity:0}to{opacity:1}}',
    '#stnav{view-transition-name:stnav;}',
    '::view-transition-group(stnav){animation:none;}',
    '::view-transition-old(stnav){animation:none;}',
    '::view-transition-new(stnav){animation:none;}',
    '@media (prefers-reduced-motion:reduce){::view-transition-new(root){animation:none;}}',
    '#stmenubtn{position:fixed;top:12px;right:12px;z-index:1100;width:46px;height:46px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid #dbeafe;border-radius:50%;background:linear-gradient(180deg,#ffffff,#eef2ff);color:#2563eb;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 3px 0 #c7d2fe,0 6px 14px rgba(37,99,235,.2);transition:transform .06s ease,box-shadow .1s ease;}',
    '#stmenubtn:active{transform:translateY(3px);box-shadow:0 0 0 #c7d2fe,0 3px 8px rgba(37,99,235,.15);}',
    '#stnav{background:#fff;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#d6dde6 transparent;}',
    '#stnav::-webkit-scrollbar{width:6px;}',
    '#stnav::-webkit-scrollbar-thumb{background:#d6dde6;border-radius:3px;}',
    '#stnav::-webkit-scrollbar-thumb:hover{background:#c2ccd8;}',
    '#stnav::-webkit-scrollbar-track{background:transparent;}',
    '#stbackdrop{display:none;position:fixed;inset:0;background:rgba(15,23,42,.4);z-index:900;}',
    'body.stnav-lock{overflow:hidden;}',
    '.stbrand{display:flex;align-items:center;gap:10px;text-decoration:none;margin:0 0 12px;padding-bottom:12px;border-bottom:1px solid #eef2f7;}',
    '.stbrand .stlogo{width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,#2563eb,#0ea5e9);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:15px;flex:0 0 auto;}',
    '.stbrand b{display:block;color:#0f172a;font-size:16px;line-height:1.1;}',
    '.stbrand small{display:block;color:#94a3b8;font-size:11px;margin-top:2px;}',
    '#stsearch{width:100%;box-sizing:border-box;margin:0 0 12px;padding:9px 12px;border:1px solid #e2e8f0;border-radius:9px;font-size:13px;outline:none;}',
    '#stsearch:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.15);}',
    '#stcur{width:100%;box-sizing:border-box;margin:0 0 14px;padding:8px 10px;border:1px solid #e2e8f0;border-radius:9px;font-size:13px;background:#fff;color:#334155;outline:none;cursor:pointer;}',
    '#stcur:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.15);}',
    '.stcat.sthidden{display:none;}',
    '.stlabel{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--accent);background:var(--accentBg);padding:5px 10px;border-radius:7px;margin:14px 0 8px;}',
    '.stcat:first-child .stlabel{margin-top:0;}',
    '.sticon{display:inline-flex;align-items:center;}',
    '.strow{display:flex;flex-direction:column;gap:1px;border-left:2px solid var(--accentLine);margin-left:10px;padding-left:12px;}',
    '.stlink{display:block;position:relative;font-size:13px;font-weight:500;text-decoration:none;color:#475569;border-radius:8px;padding:7px 10px;}',
    '.stlink::before{content:"";position:absolute;left:-12px;top:50%;width:8px;height:2px;background:var(--accentLine);}',
    '.stlink:hover{background:var(--accentBg);color:var(--accent);}',
    '.stlink.active{background:var(--accent);color:#fff;font-weight:600;}',
    '.stlink.active::before{background:var(--accent);}',
    '@media (max-width:1319px){#stnav{display:block;position:fixed;top:0;left:0;height:100vh;height:100dvh;width:282px;max-width:84vw;margin:0;border:0;border-radius:0 20px 20px 0;box-shadow:0 0 44px rgba(2,6,23,.30);padding:0 16px max(28px,env(safe-area-inset-bottom));transform:translateX(-100%);transition:transform .25s ease;visibility:hidden;z-index:1000;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;} #stnav.open{transform:translateX(0);visibility:visible;} #stbackdrop.show{display:block;} #stnav .stbrand{position:sticky;top:0;background:#fff;z-index:3;margin:0 0 10px;padding:16px 0 12px;}}',
    '@media (min-width:1320px){header.site{display:none;} #stmenubtn{display:none;} #stbackdrop{display:none !important;} #stnav{display:block;position:fixed;left:0;top:0;height:100vh;width:244px;border-right:1px solid #e5e7eb;margin:0;padding:0 16px 28px;} .stbrand{position:sticky;top:0;z-index:2;background:#fff;margin:0 0 6px;padding:18px 0 12px;}}'
  ].join('');
  document.head.appendChild(st);

  var cats=[
    ['Saving & Investing',[
      ['index.html','Savings Goal'],
      ['compound-interest.html','Compound Interest'],
      ['simple-interest-calculator.html','Simple Interest'],
      ['roi-calculator.html','ROI'],
      ['retirement-calculator.html','Retirement'],
      ['inflation-calculator.html','Inflation'],
      ['crypto-profit-calculator.html','Crypto Profit'],
      ['crypto-dca-calculator.html','Crypto DCA'],
      ['crypto-average-cost-calculator.html','Crypto Avg Cost'],
      ['crypto-staking-calculator.html','Crypto Staking'],
      ['position-size-calculator.html','Position Size'],
      ['stop-loss-calculator.html','Stop-Loss']
    ],'#16a34a','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>'],
    ['Loans & Debt',[
      ['loan-calculator.html','Loan'],
      ['mortgage-calculator.html','Mortgage'],
      ['auto-loan-calculator.html','Auto Loan'],
      ['credit-card-payoff.html','Credit Card'],
      ['dti-calculator.html','Debt-to-Income']
    ],'#dc2626','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10 12 4 21 10"/><line x1="5" y1="10" x2="5" y2="18"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/><line x1="19" y1="10" x2="19" y2="18"/><line x1="3" y1="21" x2="21" y2="21"/></svg>'],
    ['Budget & Income',[
      ['budget-calculator.html','Budget'],
      ['net-worth-calculator.html','Net Worth'],
      ['salary-calculator.html','Salary'],
      ['pay-raise-calculator.html','Pay Raise']
    ],'#2563eb','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h15v-4"/><path d="M20 11h-5a2 2 0 0 0 0 4h5"/></svg>'],
    ['Business & Tax',[
      ['vat-calculator.html','VAT'],
      ['gst-calculator.html','GST'],
      ['profit-margin-calculator.html','Profit Margin'],
      ['markup-calculator.html','Markup']
    ],'#7c3aed','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21z"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="10" y1="12" x2="14" y2="12"/></svg>'],
    ['Everyday',[
      ['percentage-calculator.html','Percentage'],
      ['sales-tax-calculator.html','Sales Tax'],
      ['tip-calculator.html','Tip'],
      ['discount-calculator.html','Discount'],
      ['hours-calculator.html','Hours']
    ],'#0891b2','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="9" y1="11" x2="9" y2="11"/><line x1="12" y1="11" x2="12" y2="11"/><line x1="15" y1="11" x2="15" y2="11"/><line x1="9" y1="15" x2="9" y2="15"/><line x1="12" y1="15" x2="12" y2="15"/><line x1="15" y1="15" x2="15" y2="15"/></svg>']
  ];

  var raw=location.pathname.split('/').pop();
  var cur=(raw===''?'index':raw.replace(/\.html$/,'')).toLowerCase();

  var nav=document.createElement('nav');
  nav.id='stnav';
  nav.setAttribute('aria-label','Tools');

  var brand=document.createElement('a');
  brand.className='stbrand';brand.href='index.html';
  brand.innerHTML='<span class="stlogo">$</span><span><b>SaveTill</b><small>Free money calculators</small></span>';
  nav.appendChild(brand);

  var search=document.createElement('input');
  search.id='stsearch';search.type='search';search.placeholder='Search calculators...';
  search.setAttribute('aria-label','Search calculators');
  nav.appendChild(search);
  search.addEventListener('input',function(){
    var q=this.value.trim().toLowerCase();
    nav.querySelectorAll('.stcat').forEach(function(cat){
      var any=false;
      cat.querySelectorAll('.stlink').forEach(function(a){
        var m=a.textContent.toLowerCase().indexOf(q)>=0;
        a.style.display=m?'':'none';if(m)any=true;
      });
      cat.classList.toggle('sthidden',!any);
    });
  });

  var cursel=document.createElement('select');
  cursel.id='stcur';cursel.setAttribute('aria-label','Currency');
  [['$','USD ($)'],['€','EUR (€)'],['£','GBP (£)'],['¥','JPY (¥)'],['₹','INR (₹)'],['A$','AUD (A$)'],['C$','CAD (C$)']].forEach(function(o){
    var op=document.createElement('option');op.value=o[0];op.textContent=o[1];if(o[0]===STCUR)op.selected=true;cursel.appendChild(op);
  });
  cursel.addEventListener('change',function(){localStorage.setItem('stCur',this.value);location.reload();});
  nav.insertBefore(cursel,nav.querySelector('.stcat'));

  cats.forEach(function(cat){
    var accent=cat[2];
    var c=document.createElement('div');c.className='stcat';
    c.style.setProperty('--accent',accent);
    c.style.setProperty('--accentBg',accent+'14');
    c.style.setProperty('--accentLine',accent+'66');
    var label=document.createElement('div');label.className='stlabel';
    label.innerHTML='<span class="sticon">'+cat[3]+'</span>'+cat[0];
    c.appendChild(label);
    var row=document.createElement('div');row.className='strow';
    cat[1].forEach(function(t){
      var active=(t[0].replace(/\.html$/,'').toLowerCase()===cur);
      var a=document.createElement('a');
      a.href=t[0];a.textContent=t[1];a.className='stlink'+(active?' active':'');
      row.appendChild(a);
    });
    c.appendChild(row);nav.appendChild(c);
  });

  var backdrop=document.createElement('div');
  backdrop.id='stbackdrop';
  (document.body||document.documentElement).appendChild(backdrop);

  var btn=document.createElement('button');
  btn.id='stmenubtn';btn.type='button';
  btn.setAttribute('aria-label','Open calculators menu');
  btn.setAttribute('aria-controls','stnav');
  btn.setAttribute('aria-expanded','false');
  btn.innerHTML='&#9776;';
  nav.setAttribute('tabindex','-1');
  function openMenu(){
    nav.classList.add('open');backdrop.classList.add('show');
    document.body.classList.add('stnav-lock');
    btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','Close calculators menu');
    btn.innerHTML='&#10005;';
    try{nav.focus();}catch(e){}
  }
  function closeMenu(){
    nav.classList.remove('open');backdrop.classList.remove('show');
    document.body.classList.remove('stnav-lock');
    btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open calculators menu');
    btn.innerHTML='&#9776;';
  }
  btn.addEventListener('click',function(){
    if(nav.classList.contains('open')){closeMenu();}else{openMenu();}
  });
  backdrop.addEventListener('click',closeMenu);
  // Close the drawer when a tool link is tapped (before the page navigates)
  nav.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.stlink');if(a)closeMenu();});
  // Esc closes the drawer and returns focus to the button
  document.addEventListener('keydown',function(e){
    if((e.key==='Escape'||e.key==='Esc')&&nav.classList.contains('open')){closeMenu();try{btn.focus();}catch(_){}}
  });

  if(STCUR!=='$'){
    var curRe=/(^|[^A-Za-z$])\$(?=[\d\-.])/g;
    var obs;
    function applyCur(){
      if(obs)obs.disconnect();
      document.querySelectorAll('.pre').forEach(function(sp){
        if(sp.textContent.indexOf('$')>=0&&sp.textContent.indexOf(STCUR)<0)sp.textContent=sp.textContent.replace(/\$/g,STCUR);
      });
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
        var p=n.parentNode;if(!p)return NodeFilter.FILTER_REJECT;
        var tg=p.nodeName;if(tg==='SCRIPT'||tg==='STYLE'||tg==='NOSCRIPT'||tg==='TEXTAREA')return NodeFilter.FILTER_REJECT;
        if(p.closest&&p.closest('#stnav'))return NodeFilter.FILTER_REJECT;
        if(n.nodeValue.indexOf('$')<0)return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }});
      var list=[],x;while(x=w.nextNode())list.push(x);
      list.forEach(function(n){n.nodeValue=n.nodeValue.replace(curRe,function(m,p1){return p1+STCUR;});});
      if(obs)obs.observe(document.body,{childList:true,subtree:true,characterData:true});
    }
    var raf;
    function sched(){if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(applyCur);}
    document.addEventListener('DOMContentLoaded',function(){
      applyCur();
      obs=new MutationObserver(sched);
      obs.observe(document.body,{childList:true,subtree:true,characterData:true});
    });
  }

  var s=document.currentScript;
  if(s&&s.parentNode){s.parentNode.insertBefore(btn,s);s.parentNode.insertBefore(nav,s);return;}
  var h=document.querySelector('header.site');
  if(h&&h.parentNode){h.parentNode.insertBefore(nav,h.nextSibling);h.parentNode.insertBefore(btn,nav);}
})();
