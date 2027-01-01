const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function closeMenu(){menu.setAttribute('aria-expanded','false')}
menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e=>{if(!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
});

const related=$('footer .related');
related?.addEventListener('toggle',()=>{
  if(related.open)related.scrollIntoView({block:'nearest'});
});

// The link itself works without JavaScript. Keep the corresponding section in view.
const language=$('.language');
// Preserve old bookmarks from the home and combined News & Blog pages.
if(($('#home') || $('#blog')) && ['#updates','#news'].includes(location.hash)){
  location.replace($('#nav a[href^="news"]').href);
}else if($('#home') && location.hash==='#blog'){
  location.replace($('#nav a[href^="blog"]').href);
}
const sections=[...document.querySelectorAll('#areas, .research-section, .research-section article[id], .cv[id], .member-group[id]')];
const peopleTabs=$('.people-tabs');
if(peopleTabs){
  // Keep the section links usable even before the tab controls are initialized.
  const tabs=[...peopleTabs.querySelectorAll('a')];
  const pages=tabs.map(tab=>document.getElementById(tab.hash.slice(1)));
  peopleTabs.setAttribute('role','tablist');
  function showPersonTab(active){
    tabs.forEach((tab,i)=>{
      const selected=i===active;
      tab.tabIndex=selected?0:-1;
      tab.setAttribute('aria-selected',String(selected));
      pages[i].hidden=!selected;
    });
  }
  function activate(tab){
    showPersonTab(tabs.indexOf(tab));
    if(location.hash!==tab.hash)history.pushState(null,'',tab.hash);
    syncLanguageLink();
  }
  function followPeopleLink(){
    const target=document.getElementById(location.hash.slice(1));
    const panel=target?.closest('.people-panel');
    if(panel || !location.hash || location.hash==='#people'){
      showPersonTab(panel?pages.indexOf(panel):0);
    }else if(!tabs.some(t=>t.hasAttribute('aria-selected'))){
      showPersonTab(0);
    }
    if(target?.id==='awards-title')$('#awards').open=true;
  }
  tabs.forEach((tab,i)=>{
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',pages[i].id);
    pages[i].setAttribute('role','tabpanel');
    pages[i].setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
      event.preventDefault();
      activate(tab);
    });
    tab.addEventListener('keydown',event=>{
      const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1,' ':i}[event.key];
      if(next===undefined)return;
      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    });
  });
  followPeopleLink();
  window.addEventListener('hashchange',followPeopleLink);
  $('#awards').addEventListener('toggle',()=>{
    if(!$('#awards').open && location.hash==='#awards-title')history.replaceState(null,'','#awards');
    syncLanguageLink();
  });
}
// Plain visits start folded. A bookmark to an item opens just its parent section.
const panels=document.querySelectorAll('details.research-section');
if(panels.length){
  function revealResearchItem(){
    const target=document.getElementById(location.hash.slice(1));
    const panel=target?.closest('.research-section');
    if(panel && target!==panel)panel.open=true;
  }
  revealResearchItem();
  window.addEventListener('hashchange',revealResearchItem);
  for(const panel of panels){
    const jump=$('.research-jumps a[href="#'+panel.id+'"]');
    jump?.addEventListener('click',()=>{panel.open=true});
    panel.addEventListener('toggle',()=>{
      const target=document.getElementById(location.hash.slice(1));
      if(!panel.open && target && target!==panel && panel.contains(target)){
        history.replaceState(null,'','#'+panel.id);
      }
      syncLanguageLink();
    });
  }
}
function syncLanguageLink(){
  const target=document.getElementById(location.hash.slice(1));
  const top=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  let section=sections.filter(s=>s.getClientRects().length && s.getBoundingClientRect().top<=top+60).at(-1);
  if(target?.getClientRects().length && target.getBoundingClientRect().top>=top-2 && target.getBoundingClientRect().top<innerHeight){
    section=target;
  }
  if(peopleTabs){
    const awards=$('#awards');
    if(!$('#members').hidden){
      if(section?.id!=='alumni')section=$('#members');
    }else if(awards.open){
      const bounds=awards.getBoundingClientRect();
      if(bounds.top<innerHeight-90 && bounds.bottom>top)section=awards;
    }
  }
  if(section?.matches('.research-section[open], #awards[open]'))section=section.querySelector('summary h2');
  const hash=section?'#'+section.id:'';
  if(language.hash!==hash)language.hash=hash;
}
window.addEventListener('hashchange',syncLanguageLink);
window.addEventListener('scroll',syncLanguageLink,{passive:true});
window.addEventListener('resize',syncLanguageLink);
window.addEventListener('load',syncLanguageLink);
syncLanguageLink();

// Keep the still frame until an animated example is near the viewport.
for(const link of document.querySelectorAll('.method a[href$=".gif"]')){
  const image=link.querySelector('img');
  const still=image.src;
  const title=link.parentElement.querySelector('i')?.textContent || link.closest('article').querySelector('h3').textContent;
  const ko=document.documentElement.lang==='ko';
  const button=document.createElement('button');
  button.className='motion';
  function showAnimation(play){
    image.src=play?link.href:still;
    button.classList.toggle('playing',play);
    const action=play?(ko?'정지 화면 보기':'Show still image'):(ko?'애니메이션 재생':'Play animation');
    button.title=action;
    button.setAttribute('aria-label',title+' · '+action);
  }
  link.after(button);
  showAnimation(false);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const observer=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return;
    observer.disconnect();
    if(!reduced.matches && !navigator.connection?.saveData)showAnimation(true);
  },{rootMargin:'120px'});
  observer.observe(image);
  button.onclick=()=>{
    observer.disconnect();
    showAnimation(!button.classList.contains('playing'));
  };
  image.onerror=()=>{if(image.src!==still)showAnimation(false)};
  reduced.addEventListener('change',()=>{if(reduced.matches)showAnimation(false)});
}

if ($('#papers')) initPublications();

function addCitation(line,authors,source){
  for(const name of authors.split(/(\bJ Yoon\b)/g)){
    if(name==='J Yoon'){
      const author=document.createElement('strong');
      author.textContent=name;
      line.append(author);
    }else line.append(name);
  }
  line.append('  ·  ',source);
}
function initPublications(){
const list=$('#papers'), toggle=$('#expand'), filters=$('#filters');
const year=$('#filters select'), search=$('#filters input');
const lang=document.documentElement.lang;
const ko=lang==='ko';
const ui=ko ? {
  all:'논문', selected:'주요 논문', showAll:'전체 논문 보기', showSelected:'주요 논문 보기',
  topics:'연구 분야', hint:'선택한 분야의 논문을 표시합니다.',
  count:n=>n+'건', unassigned:'선택한 분야로 분류된 논문이 아직 없습니다.',
  equal:'† Equal Contribution', empty:'검색 결과가 없습니다. 검색어나 필터를 변경해 주세요.'
} : {
  all:'Publications', selected:'Selected publications', showAll:'All publications', showSelected:'Show selected',
  topics:'Research topics', hint:'Shows publications matching any selected topic.',
  count:n=>n+(n===1?' result':' results'), unassigned:'No publications have been assigned to the selected topics yet.',
  equal:'† Equal contribution', empty:'No publications found. Try changing the keywords or filters.'
};
function matchesQuery(row, words){
  const text=[...row,/\bJ Yoon\b/.test(row[1])?'윤준호':''].join(' ').toLowerCase();
  return words.every(word=>text.includes(word));
}
const params=new URLSearchParams(location.search);
let showAll=params.get('view')!=='selected';
const topicFilters=$('#topicFilters');
const topicKeys=Object.keys(researchTopics);
const active=new Set(showAll?params.getAll('topic').filter(key=>topicKeys.includes(key)):[]);
const topicHeading=document.createElement('div');
topicHeading.className='topic-heading';
const matchCount=document.createElement('span');
matchCount.setAttribute('role','status');
topicHeading.append(ui.topics,matchCount);
topicFilters.append(topicHeading);
const topicButtons=new Map();
for(const key of topicKeys){
  const button=document.createElement('button');
  button.textContent=researchTopics[key][lang];
  button.onclick=()=>{
    if(active.has(key))active.delete(key);
    else active.add(key);
    renderPapers();
  };
  topicButtons.set(key,button);
  topicFilters.append(button);
}
const hint=document.createElement('p');
hint.textContent=ui.hint;
topicFilters.append(hint);
function matchesTopic(row){
  return !active.size || paperTopics[row[4]]?.some(key=>active.has(key));
}
const featured=[papers[0],papers[1],papers[3]];
for(const y of new Set(papers.map(row=>row[0])))year.add(new Option(y,y));
if(showAll){
  search.value=params.get('q')||'';
  if([...year.options].some(o=>o.value===params.get('year')))year.value=params.get('year');
}
function renderPapers(){
  const filter=new URLSearchParams();
  if(!showAll)filter.set('view','selected');
  if(search.value)filter.set('q',search.value);
  if(year.value)filter.set('year',year.value);
  for(const [key,button] of topicButtons){
    button.setAttribute('aria-pressed',active.has(key));
    if(active.has(key))filter.append('topic',key);
  }
  language.search=filter.toString();
  list.replaceChildren();
  const words=search.value.trim().toLowerCase().split(/\s+/);
  const matches=showAll ? papers.filter(row=>(!year.value||row[0]===year.value)
    && matchesTopic(row) && matchesQuery(row,words))
    .sort((a,b)=>b[0]-a[0]) : featured;
  matchCount.textContent=ui.count(matches.length);
  for(const [date,authors,title,source,url] of matches){
    const link=document.createElement('a');
    link.className='paper';link.href=url;
    link.innerHTML='<small></small><div><h3></h3><p></p></div><span class="out" aria-hidden="true">↗</span>';
    link.querySelector('small').textContent=date;
    const species=/(Aphis gossypii|Musca domestica|Tetranychus urticae|Spodoptera frugiperda|Drosophila melanogaster)/g;
    link.lang='en';
    title.split(species).forEach((part,i)=>{
      if(i%2===0)link.querySelector('h3').append(part);
      else {
        const taxon=document.createElement('i');
        taxon.textContent=part;
        link.querySelector('h3').append(taxon);
      }
    });
    addCitation(link.querySelector('p'),authors,source);
    if(paperTopics[url]?.length){
      const tags=document.createElement('span');
      tags.className='paper-topics';
      tags.lang=lang;
      for(const key of topicKeys){
        if(!paperTopics[url].includes(key))continue;
        const tag=document.createElement('span');
        tag.textContent=researchTopics[key][lang];
        if(active.has(key))tag.className='matched';
        tags.append(tag);
      }
      link.querySelector('div').append(tags);
    }
    list.append(link);
  }
  if(matches.some(row=>row[1].includes('†'))){
    const note=document.createElement('p');note.className='credit';note.textContent=ui.equal;list.append(note);
  }
  if(!matches.length) list.textContent=papers.some(matchesTopic)?ui.empty:ui.unassigned;
}
function reset(){year.value='';search.value='';active.clear();renderPapers()}
function updateView(){
  filters.hidden=!showAll;
  toggle.setAttribute('aria-expanded',showAll);
  toggle.firstChild.textContent=(showAll?ui.showSelected:ui.showAll)+' ';
  toggle.querySelector('span').textContent=showAll?'↑':'→';
  $('#pubTitle').textContent=showAll?ui.all:ui.selected;
}
toggle.onclick=()=>{
  showAll=!showAll;
  updateView();
  reset();
  if(showAll)search.focus({preventScroll:true});
  if($('#publications').getBoundingClientRect().top<60)$('#publications').scrollIntoView();
};
year.onchange=search.oninput=renderPapers;
$('#reset').onclick=()=>{reset();search.focus()};
updateView();
renderPapers();
}
