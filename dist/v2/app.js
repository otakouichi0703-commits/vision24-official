const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
function updateHeader(){document.body.classList.toggle('is-scrolled',window.scrollY>30);}
updateHeader();
window.addEventListener('scroll',updateHeader,{passive:true});
function closeMenu(){ menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','メニューを開く'); mobileNav.hidden=true; }
function positionMenu(){mobileNav.style.top=document.querySelector('.site-header').getBoundingClientRect().bottom+'px';}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');positionMenu();mobileNav.hidden=!open;});
window.addEventListener('scroll',()=>{if(!mobileNav.hidden)positionMenu();},{passive:true});
window.addEventListener('resize',closeMenu);
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){closeMenu();menuButton.focus();}});
document.addEventListener('click',e=>{if(!mobileNav.hidden&&!mobileNav.contains(e.target)&&!menuButton.contains(e.target))closeMenu();});
const tabs=Array.from(document.querySelectorAll('[role="tab"]'));
function selectTab(tab,focus=false){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});if(focus)tab.focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectTab(tabs[next],true);}});});
const reviewDialog=document.getElementById('review-dialog');
document.getElementById('review-open').addEventListener('click',()=>reviewDialog.showModal());
document.getElementById('review-close').addEventListener('click',()=>reviewDialog.close());
reviewDialog.addEventListener('click',e=>{if(e.target===reviewDialog){const r=reviewDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)reviewDialog.close();}});
