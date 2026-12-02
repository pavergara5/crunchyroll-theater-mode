const toggle=document.getElementById('toggle');
chrome.storage.sync.get('theaterMode',r=>toggle.checked=!!r.theaterMode);
toggle.addEventListener('change',async()=>{
  chrome.storage.sync.set({theaterMode:toggle.checked});
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  if(tab) chrome.tabs.sendMessage(tab.id,{action:'toggle',enabled:toggle.checked});
});