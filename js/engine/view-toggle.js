(function(global){
  'use strict';
  function apply(root,real){
    if(!root)return;
    root.querySelectorAll('[data-story-label]').forEach(el=>{
      const value=real?el.getAttribute('data-real-label'):el.getAttribute('data-story-label');
      if(value)el.textContent=value;
    });
    root.querySelectorAll('[data-term-tag]').forEach(el=>el.hidden=real);
    root.dataset.view=real?'real':'story';
  }
  function mount(root,onChange){
    if(!root)return;
    const buttons=root.querySelectorAll('[data-view-mode]');
    buttons.forEach(b=>b.addEventListener('click',()=>{
      const real=b.dataset.viewMode==='real';
      buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      apply(root,real);if(onChange)onChange(real);
    }));
    apply(root,false);
  }
  global.DocksideViewToggle={apply,mount};
})(window);