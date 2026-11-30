(function(global){
  'use strict';
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  async function type(target,command,annotations,onToken){
    if(!target)return;
    target.textContent='';
    const tokens=String(command).split(/(\s+)/);
    let typed='';
    for(const part of tokens){
      typed+=part;target.textContent=typed;
      if(part.trim()){
        const token=part.trim(),note=(annotations||[]).find(x=>x.token===token);
        if(onToken)onToken({token,note:note?note.says:'',command:typed});
        await sleep(360);
      }else await sleep(90);
    }
  }
  global.DocksideGhostTerminal={type};
})(window);