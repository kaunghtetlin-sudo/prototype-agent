async function buildMIP(figma, useInteractivity) {
  const initial=MIP.initial();
  const views=Array.from({length:10},()=>new Map());
  const queue=[];
  const keysByPage=[
    ['registration','help','notice'],['attached','correction'],[],[],
    ['flow','csv','subtype','typeMenu'],['flow','subtype','csv'],['flow','ref','status','notice'],
    ['cancel','correction'],['selected'],['flow','ref','status','selected','notice']
  ];
  const preferred=[
    {},{},{},{},{ref:'MIP-260185'},{ref:'MIP-260185'},
    {},{flow:'lcl',ref:'MIP-260183',status:'Correction required'},
    {ref:'MIP-260175',status:'Ready for QR'},{flow:'mt',ref:'MIP-260166',status:'QR issued'}
  ];
  function addState(page, state) {
    const projected={...initial,...preferred[page]};
    for(const key of keysByPage[page]) projected[key]=state[key]??projected[key];
    const key=JSON.stringify(keysByPage[page].map(k=>projected[k]));
    if(!views[page].has(key)) {
      const view={page,state:projected,items:MIP.draw(page,projected)};
      views[page].set(key,view);
      queue.push(view);
    }
    return views[page].get(key);
  }
  for(let i=0;i<views.length;i++) addState(i,{...initial,...preferred[i]});
  for(const view of queue) {
    view.actions=new Map();
    for(const item of view.items) {
      if(item.kind!=='hit'||item.action.command||item.action.file!==undefined) continue;
      const action=item.action;
      const target=addState(action.page,{...view.state,...action.changes});
      if(target!==view) view.actions.set(item,target);
    }
  }
  const styles={400:'Regular',500:'Medium',600:'Semi Bold',650:'Semi Bold',700:'Bold'};
  const available=await figma.listAvailableFontsAsync();
  const family=available.some(x=>x.fontName.family==='Inter'&&x.fontName.style==='Semi Bold')?'Inter':'Roboto';
  const fonts=Object.fromEntries(Object.entries(styles).map(([key,style])=>[key,{family,style}]));
  await Promise.all([...new Set(Object.values(styles))].map(style=>figma.loadFontAsync({family,style})));
  const makeColor=(hex)=>({
    r:parseInt(hex.slice(1,3),16)/255,g:parseInt(hex.slice(3,5),16)/255,b:parseInt(hex.slice(5,7),16)/255
  });
  const color=(hex,opacity=1)=>({type:'SOLID',color:makeColor(hex),opacity});
  const transparent=color('#FFFFFF',0.001);
  const logo=figma.createImage(figma.base64Decode(MIP_LOGO.split(',')[1]));
  const originalPage=figma.currentPage;
  const fresh=originalPage.children.length===0;
  const page=fresh?originalPage:figma.createPage();
  if(!fresh) await figma.setCurrentPageAsync(page);
  page.name='Agent prototype';
  const list=figma.variables.createVariableCollection('Agent prototype states');
  const frames=[], pending=[], created=[];
  const uploadVariables=new Map();
  function uploadVariable(file,review=false) {
    if(!uploadVariables.has(file)) {
      const create=(label,value)=>{
        const variable=figma.variables.createVariable(label+' / '+file,list,'STRING');
        variable.scopes=['TEXT_CONTENT'];
        variable.setValueForMode(list.defaultModeId,value);
        return {variable,value};
      };
      const extra=file.startsWith('fcl:')&&Number(file.split(':')[1])>=3;
      uploadVariables.set(file,{
        control:create('Upload control','Choose file'),
        review:create('Review attachment',extra?'Not attached':'Sample')
      });
    }
    const vars=uploadVariables.get(file);
    return review?vars.review.variable:vars.control.variable;
  }
  function put(node,parent,name,item) {
    parent.appendChild(node);
    node.name=name;
    node.x=item.x; node.y=item.y;
    created.push(node.id);
    return node;
  }
  function rect(parent,name,item) {
    const node=put(figma.createRectangle(),parent,name,item);
    node.resize(item.w,item.h);
    return node;
  }
  function draw(parent,item,view) {
    const {kind}=item;
    if(kind==='hit') {
      if(!view.actions.has(item)&&item.action.file===undefined) return;
      const node=rect(parent,'Action / '+item.label,item);
      node.fills=[transparent];
      pending.push({node,view,target:view.actions.get(item),file:item.action.file});
      return;
    }
    if(kind==='input') return;
    if(kind==='text') {
      const node=put(figma.createText(),parent,item.value.replace(/\n/g,' ').slice(0,80),item);
      node.fontName=fonts[item.weight];
      node.fontSize=item.s;
      node.lineHeight={unit:'PERCENT',value:136};
      node.characters=item.value;
      node.fills=[color(item.color)];
      if(item.w) {
        node.textAutoResize='HEIGHT';
        node.resize(item.w,node.height);
        node.textAlignHorizontal=item.align.toUpperCase();
      }
      if(item.file!==undefined) node.setBoundVariable('characters',uploadVariable(item.file));
      if(item.reviewFile!==undefined) node.setBoundVariable('characters',uploadVariable(item.reviewFile,true));
      return;
    }
    if(kind==='icon'||kind==='qr') {
      const svg=kind==='icon'
        ? '<svg viewBox="0 0 20 20" width="20" height="20"><path d="'+MIP.symbols[item.icon]+'" fill="none" stroke="'+item.color+'" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : '<svg viewBox="0 0 25 25" width="132" height="132"><path fill="'+item.color+'" d="'+MIP.qrCells().map(([x,y])=>'M'+x+' '+y+'h1v1h-1z').join('')+'"/></svg>';
      put(figma.createNodeFromSvg(svg),parent,kind==='icon'?'Icon / '+item.icon:'Illustrative QR',item);
      return;
    }
    const node=rect(parent,kind==='logo'?'MIP brand mark':kind==='shade'?'Dialog backdrop':'Surface',item);
    if(kind==='logo') {
      node.fills=[{type:'IMAGE',imageHash:logo.hash,scaleMode:'FIT'}];
      return;
    }
    if(kind==='shade') {
      node.fills=[color('#112A47',0.42)];
      return;
    }
    node.fills=[color(item.fill)];
    node.cornerRadius=item.r;
    if(item.line) node.strokes=[color(item.line)];
    if(item.shadow) node.effects=[{type:'DROP_SHADOW',color:{r:.07,g:.15,b:.26,a:.10},offset:{x:0,y:13},radius:36,spread:0,visible:true,blendMode:'NORMAL'}];
  }
  for(const [index,subviews] of views.entries()) {
    const frame=put(figma.createFrame(),page,String(index+1).padStart(2,'0')+'  '+MIP.names[index],{x:120+(index%3)*1540,y:120+Math.floor(index/3)*1010});
    frame.resize(MIP.W,MIP.H);
    frame.fills=[];
    frames.push(frame);
    let defaultView=true;
    for(const view of subviews.values()) {
      const label=[MIP.workflows[view.state.flow].name, view.state.help?'Password reset':view.state.cancel?'Cancel confirmation':view.state.csv?'CSV upload':view.state.status].join(' / ');
      const group=put(figma.createFrame(),frame,label,{x:0,y:0});
      group.resize(MIP.W,MIP.H);
      group.fills=[];
      if(subviews.size>1) {
        view.variable=figma.variables.createVariable('Screen '+(index+1)+' / State '+([...subviews.values()].indexOf(view)+1),list,'BOOLEAN');
        view.variable.scopes=['ALL_SCOPES'];
        view.variable.setValueForMode(list.defaultModeId,defaultView);
        group.setBoundVariable('visible',view.variable);
      }
      view.frame=frame;
      view.items.forEach(item=>draw(group,item,view));
      defaultView=false;
    }
  }
  page.flowStartingPoints=[{nodeId:frames[0].id,name:'MIP Agent Gate Pass'}];
  const set=(variable,value,type)=>({type:'SET_VARIABLE',variableId:variable.id,variableValue:{type,resolvedType:type,value}});
  for(const {node,view,target,file} of pending) {
    const actions=[];
    if(file!==undefined) {
      actions.push(set(uploadVariable(file),'Attached','STRING'),set(uploadVariable(file,true),'Attached','STRING'));
    }
    if(view.page===3&&target?.page===4) {
      for(const [key,vars] of uploadVariables) {
        if(!key.startsWith(target.state.flow+':')) continue;
        for(const {variable,value} of Object.values(vars)) actions.push(set(variable,value,'STRING'));
      }
    }
    if(target) {
      for(const variant of views[target.page].values()) {
        if(variant.variable) actions.push(set(variant.variable,variant===target,'BOOLEAN'));
      }
    }
    const navigate=target&&view.page!==target.page;
    if(useInteractivity) {
      if(navigate) actions.push({type:'NAVIGATE_TO',destinationId:target.frame.id,transition:{type:'INSTANT'}});
      await node.createInteractionAsync({trigger:{type:'ON_CLICK'},actions});
    } else {
      if(navigate) actions.push({type:'NODE',destinationId:target.frame.id,navigation:'NAVIGATE',transition:null,preserveScrollPosition:false});
      await node.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions}]);
    }
  }
  figma.viewport.scrollAndZoomIntoView(frames.slice(0,3));
  return {
    pageId:page.id,frames:frames.map(frame=>({id:frame.id,name:frame.name})),
    states:views.map(variants=>variants.size),interactions:pending.length,createdNodeIds:created
  };
}
