const apply=enabled=>document.body.classList.toggle('cr-theater-mode',enabled);

chrome.runtime.onMessage.addListener(message=>{
  if(message.action==='toggle') apply(message.enabled);
});

chrome.storage.sync.get('theaterMode',result=>apply(!!result.theaterMode));

document.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()==='t' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){
    const enabled=!document.body.classList.contains('cr-theater-mode');
    chrome.storage.sync.set({theaterMode:enabled});
    apply(enabled);
  }
});

let cursorTimer;
document.addEventListener('mousemove',()=>{
  document.body.classList.remove('cr-hide-cursor');
  clearTimeout(cursorTimer);
  if(document.body.classList.contains('cr-theater-mode')){
    cursorTimer=setTimeout(()=>document.body.classList.add('cr-hide-cursor'),2000);
  }
});