/* Shared by the static renderer and the browser when a newer feed arrives. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CMHomeFlowChoices=api})(typeof globalThis==='undefined'?this:globalThis,()=>{
  'use strict';
  const key=(A,e)=>A.canonicalKey(e).replace(/(?:\/index)?\.html(?=[?$]|$)/,'');
  function italianInterest(A, entry){
    const title=String(entry.title||'');
    const text=(title+' '+(entry.excerpt||'')).toLocaleLowerCase('it');
    const section=String(entry.section||entry.category||'').toLocaleLowerCase('it');
    let score=0;
    if(section.startsWith('italia / politica')||section==='politica')score+=10;
    else if(section.startsWith('italia / trasporti')||section.startsWith('italia / economia'))score+=14;
    else if(section.startsWith('italia / salute')||section.startsWith('italia / scuola'))score+=14;
    else if(section.startsWith('italia / servizi'))score+=10;
    else if(section.startsWith('italia / cronaca'))score+=8;
    else if(section.startsWith('italia'))score+=8;
    else if(section.startsWith('meteo'))score+=14;
    else if(section.startsWith('sport'))score+=2;
    else if(section.startsWith('mondo / politica'))score+=4;
    if(/\binps\b|pensioni|assegni|contributi scolastici|manovra/.test(text))score+=32;
    if(/sciopero generale|sciopero nazionale/.test(text))score+=30;
    else if(/scioper/.test(text))score+=20;
    if(/allerta|protezione civile|maltempo/.test(text))score+=28;
    if(/benzina|gasolio|\bbollette\b|inflazione/.test(text))score+=20;
    if(/\b(a1|a4|a14)\b/.test(text)&&/chius|deviaz/.test(text))score+=16;
    if(/mattarella|consiglio dei ministri|\bgoverno\b/.test(text))score+=12;
    if(/terremot|alluvion|\bvittime\b/.test(text))score+=22;
    if(/\b(serie a|nazionale italiana|ferrari|sinner|motogp|champions league|juventus|inter|milan|napoli)\b/.test(text))score+=18;
    if(/coppa davis|italia-spagna/.test(text))score+=34;
    if(/violenza di genere|non una di meno|migliaia in corteo/.test(text))score+=30;
    if(/mostra|museo|teatro|festival|biblioteca|ceramica|bozzetti|retrospettiva/.test(title.toLocaleLowerCase('it')))score-=26;
    const local=/^[A-ZÀ-Ù][\w'’\-]+,/.test(title);
    const national=/inps|scioper|allerta|mattarella|manovra|autostrad|\ba1\b|\ba14\b|\ba4\b/.test(text);
    if(local&&!national)score-=18;
    if(/\b(ncaa|g-league|wbbl|nhl|cricket)\b/.test(text))score-=22;
    if(section.startsWith('mondo')&&!/\bitalia\b/.test(text))score-=10;
    score+=Math.max(0,Math.min(20,A.importance(entry)))*2;
    if(entry.updated===true)score+=3;
    return score;
  }
  function compose(A,items,now,preferred){
    const entries=new Map(), dates=new Map(), keys=new Map(), categoriesByEntry=new Map();
    const published=e=>{if(!dates.has(e))dates.set(e,A.firstPublished(e));return dates.get(e)};
    const ident=e=>{if(!keys.has(e))keys.set(e,key(A,e));return keys.get(e)};
    // The category matcher depends only on these three labels. Reuse its
    // result for identical inputs instead of normalizing the entire archive repeatedly.
    const categoriesByLabels=new Map();
    const cat=e=>{
      if(!categoriesByEntry.has(e)){
        const labels=JSON.stringify([e.primaryCategory,e.category,e.section]);
        if(!categoriesByLabels.has(labels))categoriesByLabels.set(labels,A.categoryFor(e)?.id||'');
        categoriesByEntry.set(e,categoriesByLabels.get(labels));
      }
      return categoriesByEntry.get(e);
    };
    for(const e of items){
      const date=published(e), k=ident(e);
      if(!k||!date||date>now||e.draft===true||e.published===false||!e.title||!e.url)continue;
      if(!entries.has(k))entries.set(k,e);
    }
    const ordered=[...entries.values()].sort((a,b)=>published(b)-published(a));
    const stamp=new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Europe/Rome'});
    const today=stamp.format(now);
    const days=new Map(), hourDays=new Map();
    const day=e=>{
      if(!days.has(e)){
        const date=published(e), hour=Math.floor(date.getTime()/3600000)*3600000;
        if(!hourDays.has(hour)){
          const first=stamp.format(new Date(hour)), last=stamp.format(new Date(hour+3599999));
          hourDays.set(hour,first===last?first:null);
        }
        // Every whole-hour bucket in the Rome calendar has a single date
        // unless its endpoints straddle midnight. Use exact formatting for
        // any ambiguous bucket.
        days.set(e,hourDays.get(hour)||stamp.format(date));
      }
      return days.get(e);
    };
    const category=cat;
    // Prima l'ultima finestra di tre ore. Se non ci sono nuove uscite,
    // resta l'ultima edizione: la mezzanotte non riapre tutto l'archivio.
    void preferred;
    const windowMs=A.CONFIG.promotionHours*3600000;
    const latest=ordered[0];
    const latestDay=latest?day(latest):today;
    const editionPool=ordered.filter(e=>day(e)===latestDay);
    const fresh=editionPool.filter(e=>now-published(e)<windowMs);
    const pool=fresh.length?fresh:editionPool.filter(e=>published(latest)-published(e)<windowMs);
    const illustrated=pool.filter(e=>e.image);
    const candidates=illustrated.length?illustrated:pool;
    const lead=candidates.reduce((best,e)=>{
      if(!best)return e;
      const diff=italianInterest(A,e)-italianInterest(A,best);
      if(diff)return diff>0?e:best;
      return published(e)-published(best)>0?e:best;
    },null);
    const heroKey=lead&&ident(lead);
    const groups=new Map();
    for(const e of ordered){
      if(ident(e)===heroKey||!e.image)continue;
      const d=day(e);if(!groups.has(d))groups.set(d,[]);groups.get(d).push(e);
    }
    // Se l'edizione del nuovo giorno non ha ancora cinque pezzi illustrati,
    // mantieni l'ultima selezione completa, con la sua data indicata in pagina.
    const edition=groups.get(today)?.length>=5 ? today : [...groups].find(([,pool])=>pool.length>=5)?.[0]||today;
    const ranked=(groups.get(edition)||[]).map((e,i)=>{
      const t=String(e.title||'');
      const priority=Math.max(0,Math.min(30,A.importance(e)));
      const impact=/\b(allerta|scioper\w*|manovra|elezioni|corte|sentenza|treni|prezz\w*|terremot\w*)\b/i.test(t)?14:0;
      const country=/\b(italia|italian[oi]|ue|europa|nazionale)\b/i.test(t)?6:0;
      const c=category(e);
      const nationalSport=c==='sport'&&/\b(serie a|champions|juventus|inter|milan|napoli|nazionale|mondiali|ferrari|sinner|motogp)\b/i.test(t)?14:0;
      const limited=/\b(nhl.*(richiama|rockford|assegn)|variazione da [\d.]+ euro|riqualificare la strada)\b/i.test(t)?19:0;
      const action=/\b(ritir\w* dal mercato|richiamo alimentare|taglio dei tassi|bollette|scadenza|fasce garantite)\b/i.test(t)?13:0;
      return {e,recent:published(groups.get(edition)[0])-published(e)<windowMs,score:priority*2+impact+country+nationalSport+action-limited+(e.updated===true?4:0)+Math.max(0,13-i/10)};
    }).sort((a,b)=>Number(b.recent)-Number(a.recent)||b.score-a.score);
    const selection=[], seen=new Set(lead?[heroKey]:[]), categories=new Set();
    const add=e=>{const k=ident(e);if(seen.has(k))return;seen.add(k);selection.push(e)};
    for(const recent of [true,false]){
      const group=ranked.filter(item=>item.recent===recent);
      for(const {e} of group){if(selection.length===5)break;const c=category(e);if(!c||categories.has(c))continue;add(e);categories.add(c);}
      for(const {e} of group){if(selection.length===5)break;add(e);}
    }
    const wire=[];
    for(const e of ordered){const k=ident(e);if(seen.has(k))continue;seen.add(k);wire.push(e);if(wire.length===10)break;}
    const poolsByCategory=new Map();
    for(const e of ordered){
      if(seen.has(ident(e)))continue;
      const c=cat(e);
      if(!poolsByCategory.has(c))poolsByCategory.set(c,[]);
      poolsByCategory.get(c).push(e);
    }
    const sections=A.CONFIG.categories.map(category=>{
      const stories=[];
      const pool=(poolsByCategory.get(category.id)||[]).filter(e=>!seen.has(ident(e)));
      const lead=pool.find(e=>e.image&&day(e)===day(pool[0]))||pool[0];
      if(lead){stories.push(lead);seen.add(ident(lead));}
      for(const e of pool){if(seen.has(ident(e)))continue;seen.add(ident(e));stories.push(e);if(stories.length===6)break;}
      return {category,stories};
    });
    return {lead,newest:latest,selection,edition,today,wire,sections,remaining:ordered.filter(e=>!seen.has(ident(e)))};
  }
  const dateLabel=day=>new Intl.DateTimeFormat('it-IT',{day:'numeric',month:'long',timeZone:'Europe/Rome'}).format(new Date(day+'T12:00:00Z'));
  function mountCarousel(block){
    const viewport=block?.querySelector('.cm-featured-carousel__viewport');
    if(!viewport||viewport.dataset.flowMounted)return;
    const slides=[...viewport.querySelectorAll('.cm-featured-carousel__slide')];
    const controls=block.querySelector('.cm-featured-carousel__controls');
    if(!slides.length||!controls)return;
    viewport.dataset.flowMounted='true';
    const dots=[...controls.querySelectorAll('.cm-featured-carousel__dot')];
    const arrows=[...controls.querySelectorAll('.cm-featured-carousel__arrow')];
    const positions=()=>slides.map(slide=>slide.offsetLeft-slides[0].offsetLeft);
    const max=()=>Math.max(0,viewport.scrollWidth-viewport.clientWidth);
    const idx=()=>viewport.scrollLeft>=max()-3&&max()>3 ? slides.length-1 : positions().reduce((best,x,i,all)=>Math.abs(x-viewport.scrollLeft)<Math.abs(all[best]-viewport.scrollLeft)?i:best,0);
    const go=i=>viewport.scrollTo({left:Math.min(max(),positions()[Math.max(0,Math.min(i,slides.length-1))]),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    const update=()=>{
      const index=idx();dots.forEach((dot,i)=>{dot.classList.toggle('is-active',i===index);dot.setAttribute('aria-current',String(i===index));});
      if(arrows[0])arrows[0].disabled=viewport.scrollLeft<=3;
      if(arrows[1])arrows[1].disabled=viewport.scrollLeft>=max()-3;
    };
    const nudge=delta=>viewport.scrollBy({left:delta*(positions()[1]||viewport.clientWidth),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    arrows[0]?.addEventListener('click',()=>nudge(-1));
    arrows[1]?.addEventListener('click',()=>nudge(1));
    dots.forEach((dot,i)=>dot.addEventListener('click',()=>go(i)));
    viewport.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target!==viewport)return;e.preventDefault();nudge(e.key==='ArrowLeft'?-1:1);});
    viewport.addEventListener('scroll',update,{passive:true});
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(update).observe(viewport);
    update();
  }
  return {compose,dateLabel,mountCarousel};
});
