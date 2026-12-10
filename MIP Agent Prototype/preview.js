(() => {
  const canvas=document.querySelector('#canvas');
  const viewport=document.querySelector('#viewport');
  const select=document.querySelector('#screens');
  const live=document.querySelector('#live');
  const ns='http://www.w3.org/2000/svg';
  const startingStates={
    4:{flow:'fcl',ref:'MIP-260185'},5:{flow:'fcl',ref:'MIP-260185',files:['fcl:0','fcl:1','fcl:2']},
    7:{flow:'lcl',ref:'MIP-260183',status:'Correction required'},
    8:{ref:'MIP-260175',status:'Ready for QR'},9:{flow:'mt',ref:'MIP-260166',status:'QR issued'}
  };
  let page=0, state=MIP.initial();
  MIP.names.forEach((name,i)=>select.add(new Option(String(i+1).padStart(2,'0')+'  '+name,String(i))));
  select.onchange=()=>{
    page=Number(select.value);
    state={...MIP.initial(),...startingStates[page]};
    render();
  };

  function size() {
    const scale=Math.min(1,Math.max(720,innerWidth)/MIP.W);
    viewport.style.width=(MIP.W*scale)+'px';
    viewport.style.height=(MIP.H*scale)+'px';
    canvas.style.transform='scale('+scale+')';
  }
  function position(el,item) {
    el.style.left=item.x+'px'; el.style.top=item.y+'px';
    if(item.w) el.style.width=item.w+'px';
    if(item.h) el.style.height=item.h+'px';
    return el;
  }
  function svgNode(tag,attrs) {
    const el=document.createElementNS(ns,tag);
    for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
    return el;
  }
  function run(action) {
    if(action.command==='print') { window.print(); return; }
    if(action.command==='copy') {
      const copy=document.createElement('textarea');
      copy.value=action.value;
      document.body.append(copy);
      copy.select();
      const ok=document.execCommand('copy');
      copy.remove();
      state.notice=ok?'Pass reference copied.':action.value;
      render();
      return;
    }
    if(action.file!==undefined) {
      const input=document.createElement('input');
      input.type='file';
      input.accept=action.accept??'.pdf,.jpg,.jpeg';
      input.onchange=()=>{
        if(input.files.length) {
          state.files=[...new Set([...(state.files||[]),action.file])];
          render();
        }
      };
      input.click();
      return;
    }
    page=action.page;
    Object.assign(state,action.changes);
    render();
  }
  function render() {
    select.value=String(page);
    live.textContent=MIP.names[page]+(state.notice?' — '+state.notice:'');
    canvas.replaceChildren();
    for(const item of MIP.draw(page,state)) {
      let el;
      switch(item.kind) {
        case 'box':
          el=document.createElement('div');
          el.style.background=item.fill; el.style.borderRadius=item.r+'px';
          if(item.line) el.style.border='1px solid '+item.line;
          if(item.shadow) el.style.boxShadow='0 13px 36px #12274113';
          break;
        case 'shade':
          el=document.createElement('div'); el.style.background='#112a476b'; break;
        case 'text':
          el=document.createElement('div'); el.className='text'; el.textContent=item.value;
          el.style.fontSize=item.s+'px'; el.style.fontWeight=item.weight;
          el.style.color=item.color; el.style.textAlign=item.align;
          break;
        case 'logo':
          el=document.createElement('img'); el.src=MIP_LOGO; el.alt='Myanmar Industrial Port'; break;
        case 'hit':
          el=document.createElement('button'); el.className='hotspot';
          el.setAttribute('aria-label',item.label); el.onclick=()=>run(item.action);
          if(item.label==='Choose FCL type') el.setAttribute('aria-expanded',String(state.typeMenu));
          break;
        case 'input':
          el=document.createElement(item.type==='textarea'?'textarea':'input');
          el.className='edit'; el.setAttribute('aria-label',item.label);
          if(item.type!=='textarea') el.type=item.type;
          if(item.type==='number') { el.min='1'; el.step='1'; }
          if(item.placeholder) el.placeholder=item.value;
          if(item.type!=='password') el.value=state[item.key]??(item.placeholder?'':item.value);
          el.oninput=()=>{ if(item.type!=='password') state[item.key]=el.value; };
          if(page===0&&item.type==='password') el.addEventListener('keydown',e=>{
            if(e.key==='Enter') run({page:2,changes:{notice:''}});
          });
          break;
        case 'icon':
          el=svgNode('svg',{viewBox:'0 0 20 20',width:20,height:20,'aria-hidden':'true'});
          el.append(svgNode('path',{d:MIP.symbols[item.icon],fill:'none',stroke:item.color,'stroke-width':1.65,'stroke-linecap':'round','stroke-linejoin':'round'}));
          break;
        case 'qr':
          el=svgNode('svg',{viewBox:'0 0 25 25','aria-label':'Illustrative QR code',role:'img'});
          for(const [x,y] of MIP.qrCells()) el.append(svgNode('rect',{x,y,width:1,height:1,fill:item.color}));
          break;
      }
      if(el) canvas.append(position(el,item));
    }
    if(state.help||state.cancel) {
      const shade=[...canvas.children].find(el=>el.style.background==='rgba(17, 42, 71, 0.42)');
      if(shade) {
        for(let el=shade.previousElementSibling;el;el=el.previousElementSibling) el.inert=true;
      }
    }
  }
  window.addEventListener('resize',size);
  size();
  render();
})();
