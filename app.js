const sections=[...document.querySelectorAll('.reveal')];
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}},{rootMargin:'0px 0px -24px 0px'});
 for(const section of sections)if(section.getBoundingClientRect().top>window.innerHeight){section.classList.add('pending');observer.observe(section)}
 const revealAnchor=()=>{const id=location.hash.slice(1);const target=document.getElementById(id);if(!target)return;for(const section of sections)if(section===target||target.contains(section)||section.contains(target)){section.classList.remove('pending');observer.unobserve(section)}};
 window.addEventListener('hashchange',revealAnchor);revealAnchor();
}
const videos=[...document.querySelectorAll('video[data-src]')];
const visibleVideos=new Set();
const pauseButton=document.getElementById('video-toggle');
let videosPaused=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
function startVideo(video){
 if(videosPaused||document.hidden)return;
 video.muted=true;video.defaultMuted=true;
 if(!video.getAttribute('src')){video.src=video.dataset.src;video.load();}
 video.play().catch(()=>{video.controls=true;});
}
if(videos.length&&'IntersectionObserver' in window){
 const playback=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){visibleVideos.add(entry.target);startVideo(entry.target);}else{visibleVideos.delete(entry.target);entry.target.pause();}}},{threshold:.05});
 for(const video of videos)playback.observe(video);
}else for(const video of videos){visibleVideos.add(video);startVideo(video);}

if(pauseButton){
 const updateButton=()=>{pauseButton.textContent=videosPaused?'Включить видео':'Пауза видео';pauseButton.setAttribute('aria-pressed',String(videosPaused));};
 pauseButton.hidden=false;updateButton();
 pauseButton.addEventListener('click',()=>{videosPaused=!videosPaused;updateButton();for(const video of videosPaused?videos:visibleVideos){if(videosPaused)video.pause();else startVideo(video);}});
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){for(const video of videos)video.pause();}
 else for(const video of visibleVideos)startVideo(video);
});

const navLinks=[...document.querySelectorAll('.masthead nav a')];
if(navLinks.length&&'IntersectionObserver' in window){
 const targets=['top','process','cases','gallery','identity','posters','guide','folders','download'].map(id=>document.getElementById(id)).filter(Boolean);
 const navigation=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const id=entry.target.id;const group=['gallery','identity','posters'].includes(id)?'cases':['folders','download'].includes(id)?'guide':id;for(const link of navLinks){const active=link.getAttribute('href')==='#'+group;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}},{rootMargin:'-15% 0px -65% 0px'});
 for(const target of targets)navigation.observe(target);
}
