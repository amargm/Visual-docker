(function(global){
  'use strict';
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function type(target,command,annotations,onToken){
    if(!target)return;
    const words=String(command).split(/\s+/),typed=[];
    target.textContent='';
    for(let i=0;i<words.length;i++){
      let word='';
      for(const ch of words[i]){
        word+=ch;typed[i]=word;
        target.innerHTML=typed.map((t,n)=>'<span class="lesson-token '+(n===i?'active':'')+'">'+esc(t)+'</span>').join(' ');
        await sleep(58);
      }
      const note=(annotations||[]).find(x=>x.token===words[i]);
      if(onToken)onToken({token:words[i],note:note?note.says:'',index:i});
      await sleep(250);
    }
  }
  global.DocksideGhostTerminal={type};
})(window);