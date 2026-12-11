const MIP = (() => {
  const W = 1440, H = 900;
  const c = {
    ink:'#122741', muted:'#50657D', line:'#D6E1ED', bg:'#F2F6FA', white:'#FFFFFF',
    navy:'#112A47', navy2:'#1C3D61', blue:'#16568E', pale:'#E5F0FA', sky:'#67A9D8',
    red:'#DA3042', amber:'#805000', amberBg:'#FFF1D7', green:'#086047', greenBg:'#E3F5EB',
    redBg:'#FCECEE', faint:'#F8FAFC'
  };
  const names = ['Sign in','Agent registration','Applications','Choose workflow','Details and documents',
    'Review and submit','Application tracking','Correct application','Request QR codes','Digital gate pass'];
  const workflows = {
    fcl:{name:'Import FCL', group:'IMPORT', code:'FCL', detail:'Full Container Load', ref:'Bill of Lading number', value:'BOL-YGN-8319', units:'Container numbers', unitValue:'MIPU 204189 5, MIPU 204214 6', hint:'One B/L can cover multiple containers. Enter container numbers or use CSV batch upload.', docs:['Delivery Order (DO)','Annex 90','Special Power of Attorney']},
    lcl:{name:'Import LCL', group:'IMPORT', code:'LCL', detail:'Less Container Load', ref:'Bill of Lading numbers', value:'BOL-YGN-8427, BOL-YGN-8428', units:'Container number', unitValue:'MIPU 204189 5', quantity:'Cargo quantity', hint:'Link each B/L and its Delivery Order to the container, then enter total cargo quantity.', docs:['Delivery Order (DO)','Annex 90','Special Power of Attorney']},
    mt:{name:'Import MT', group:'IMPORT', code:'MT', detail:'Empty container pickup', ref:'Shipping Order number', value:'SO-3054', units:'Yard inventory selection', unitValue:'MIPU 105017 2, MIPU 105026 0', hint:'Check yard inventory and select specific container numbers for this batch.', docs:['Annex 102']},
    xfcl:{name:'Export FCL', group:'EXPORT', code:'FCL', detail:'Full Container Load', ref:'Booking or Shipping Order number', value:'BK-YGN-42035', units:'Container numbers', unitValue:'MIPU 208126 9, MIPU 208134 2', hint:'Use the booking or Shipping Order reference. MIP verifies the container match.', docs:['Booking note','Annex 103','Shipping Instructions (SI)','Equipment Interchange Receipt (EIR)']},
    xmt:{name:'Export MT', group:'EXPORT', code:'MT', detail:'Empty container export', ref:'Shipping Order number', value:'SO-3118', units:'Container numbers', unitValue:'MIPU 105048 6', hint:'Attach the export empty-container documents for the terminal to verify.', docs:['Annex 91','Detention Letter']}
  };
  const fclTypes=['Normal FCL','Part of Container','Vehicles'];
  const initial = () => ({flow:'fcl', ref:'MIP-260184', status:'Under review', registration:false, csv:false, attached:false, correction:false, cancel:false, selected:1, account:'', help:false, notice:'', subtype:fclTypes[0], typeMenu:false});
  function documentsFor(state) {
    const docs=[...workflows[state.flow].docs];
    if(state.flow==='fcl') docs.push('Other');
    if(state.flow==='fcl'&&state.subtype==='Vehicles') docs.push('Vehicle document 1','Vehicle document 2');
    return docs;
  }
  const go = (page, changes={}) => ({page,changes});
  const statusColors = {
    'Under review':['pale','blue'], 'Correction required':['amberBg','amber'],
    'Ready for QR':['pale','blue'], 'QR issued':['greenBg','green'],
    'Completed':['greenBg','green'], 'Cancelled':['redBg','red'],
    'Rejected':['redBg','red'], 'Advance in progress':['pale','blue'], 'Truck in':['pale','blue']
  };

  function draw(page, state=initial()) {
    const v = workflows[state.flow], out = [];
    const add = (kind, values) => out.push({kind,...values});
    const box = (x,y,w,h,fill='white',line=null,r=0,shadow=false) => add('box',{x,y,w,h,fill:c[fill],line:line?c[line]:null,r,shadow});
    const txt = (value,x,y,s=14,weight=400,color='ink',w=0,align='left') => add('text',{value,x,y,s,weight,color:c[color],w,align});
    const logo = (x,y,w) => add('logo',{x,y,w,h:w*102/308});
    const hit = (label,x,y,w,h,action) => add('hit',{label,x,y,w,h,action});
    const rule = (x,y,w) => box(x,y,w,1,'line');
    const icon = (kind,x,y,color='blue') => add('icon',{icon:kind,x,y,color:c[color]});
    const pill = (label,x,y,fill='pale',color='blue') => {
      const w = label.length*7.2+24;
      box(x,y,w,28,fill,null,14);
      txt(label,x,y+5,12,600,color,w,'center');
    };
    const status = (label,x,y) => pill(label,x,y,...(statusColors[label]||['pale','blue']));
    function button(label,x,y,w,action,kind='primary',h=42) {
      const scheme = {
        primary:['blue',null,'white'], secondary:['white','line','blue'],
        danger:['white','line','red'], login:['sky',null,'ink'], dark:['navy2',null,'white']
      }[kind];
      box(x,y,w,h,scheme[0],scheme[1],7);
      txt(label,x,y+(h-20)/2,14,600,scheme[2],w,'center');
      if(action?.file!==undefined) out[out.length-1].file=action.file;
      if(action) hit(action.label||label,x,y,w,h,action);
    }
    function link(label,x,y,w,action,align='left',color='blue') {
      txt(label,x,y,14,600,color,w,align);
      if(action) hit(label,x,y-4,w,29,action);
    }
    function field(label,value,x,y,w,opts={}) {
      txt(label,x,y,opts.large?16:13,600,'ink',w);
      box(x,y+25,w,opts.large?56:42,'white','line',7);
      txt(value,x+15,y+(opts.large?43:36),opts.large?16:14,400,opts.placeholder?'muted':'ink',w-29);
      if(opts.key) add('input',{label,value,x,y:y+25,w,h:opts.large?56:42,key:opts.key,type:opts.type||(opts.password?'password':'text'),placeholder:opts.placeholder});
    }
    function card(x,y,w,h,title,description) {
      box(x,y,w,h,'white','line',12);
      if(title) txt(title,x+24,y+22,18,650,'ink',w-48);
      if(description) txt(description,x+24,y+52,14,400,'muted',w-48);
    }
    function banner(x,y,w,title,description,kind='pale') {
      box(x,y,w,74,kind,null,9);
      const tone = {amberBg:'amber',greenBg:'green',redBg:'red',pale:'blue'}[kind];
      icon(kind==='greenBg'?'check':'info',x+16,y+15,tone);
      txt(title,x+45,y+13,14,700,tone,w-63);
      txt(description,x+45,y+37,13,400,'ink',w-63);
    }
    function steps(active) {
      box(272,187,1128,56,'white','line',10);
      ['Workflow','Details and documents','Review and submit'].forEach((label,i)=>{
        const x=293+i*365;
        box(x,201,28,28,i+1===active?'blue':i+1<active?'greenBg':'bg',null,14);
        txt(i+1<active?'✓':String(i+1),x,206,12,700,i+1===active?'white':i+1<active?'green':'muted',28,'center');
        txt(label,x+39,204,14,i+1===active?700:500,i+1===active?'ink':'muted',280);
        if(i<2) box(x+236,215,99,1,'line');
      });
    }
    function shell(active,title,desc,crumb='Agent portal') {
      box(0,0,W,H,'bg');
      box(0,0,W,72,'white'); rule(0,71,W);
      logo(23,12,146); box(190,19,1,33,'line');
      txt('Gate Pass',211,23,18,700);
      box(1222,18,35,35,'pale',null,18); txt('TA',1222,26,12,700,'blue',35,'center');
      txt('Thiri Aung',1268,16,13,700); txt('Shipping agent',1268,35,12,400,'muted');
      box(0,72,232,828,'navy');
      txt('AGENT PORTAL',24,106,11,700,'white');
      [
        ['Applications','list',2],['New application','plus',3],['Gate passes','qr',9]
      ].forEach(([label,glyph,target],i)=>{
        const y=139+i*53;
        if(i===active){box(12,y,208,44,'navy2',null,8);box(12,y+7,3,30,'sky',null,2);}
        icon(glyph,27,y+12,'white'); txt(label,58,y+11,14,i===active?700:500,'white');
        if(page!==target) hit(label,12,y,208,44,go(target,target===9?{flow:'mt',ref:'MIP-260166',status:'QR issued',selected:1}:{}));
      });
      box(18,827,195,1,'navy2');
      icon('exit',27,851,'white'); txt('Sign out',58,849,14,500,'white');
      hit('Sign out',12,838,208,46,go(0,{registration:false,help:false,notice:''}));
      txt(crumb,272,92,12,600,'muted');
      txt(title,272,114,34,700);
      txt(desc,272,160,14,400,'muted',1050);
      txt('Myanmar Industrial Port',272,870,11,500,'muted');
      txt('Prototype  ·  Sample data',1200,870,11,500,'muted',200,'right');
    }
    function foot(back, next, action, y=803) {
      button('Back',272,y,96,back,'secondary');
      button(next,1200,y,200,action);
    }
    function docRow(label,x,y,w,uploaded=true,action=null) {
      box(x,y,w,47,'faint','line',7);
      icon('file',x+13,y+13);
      txt(label,x+44,y+13,13,600,'ink',w-165);
      if(uploaded) pill('Attached',x+w-103,y+9,'greenBg','green');
      else button('Choose file',x+w-117,y+7,105,action?.file===undefined?action:{...action,label:'Choose file for '+label},'secondary',33);
    }
    function defineRow(x,y,label,value,w=220) {
      txt(label,x,y,12,500,'muted',w);
      txt(value,x,y+20,15,650,'ink',w);
    }
    function dialog(title,desc,label,submit) {
      add('shade',{x:0,y:0,w:W,h:H});
      card(469,312,502,235,title,desc);
      button('Back',494,482,99,go(page,{help:false,cancel:false}),'secondary');
      button(label,762,482,185,submit,label==='Cancel application'?'danger':'primary');
    }

    if(page===0) {
      box(0,0,W,H,'bg');
      box(496,96,448,688,'white','line',14,true);
      logo(539,145,308); box(535,282,370,3,'red');
      txt(state.registration?'Registration sent for MIP review.':'Please sign in to your account.',535,315,17,400,'muted',368);
      field('Email:','Enter your email',535,367,370,{large:true,placeholder:true,key:'email'});
      field('Password:','Enter your password',535,479,370,{large:true,placeholder:true,key:'password',password:true});
      link('Forgot password?',733,592,172,go(0,{help:true}),'right');
      button('Sign in',535,642,370,go(2,{notice:''}),'login',60);
      txt('New here?',535,725,15,400,'muted');
      link('Create an account',619,725,200,go(1,{registration:false}));
      if(state.help) {
        dialog('Reset your password','Enter your registered email to request a reset link.','Request reset',go(0,{help:false,notice:'Reset requested for the sample account.'}));
        field('Registered email','agent@example.com',494,395,453,{key:'reset',placeholder:true});
      }
      if(state.notice) txt(state.notice,535,796,14,600,'blue',370,'center');
    }
    if(page===1) {
      box(0,0,W,H,'bg'); box(344,43,752,814,'white','line',15,true);
      logo(379,72,206); box(379,157,682,3,'red');
      txt('Create an agent account',379,184,30,700);
      txt('MIP reviews your application and emails sign-in details after approval.',379,226,14,400,'muted',680);
      const pairs=[['Agent name','Enter full name'],['Email address','name@company.com'],['NRC number','Enter NRC number'],['Phone / Viber','+95'],['Address','Enter office address'],['Agent card expiry','DD / MM / YYYY']];
      pairs.forEach(([label,value],i)=>field(label,value,379+i%2*350,273+Math.floor(i/2)*86,332,{placeholder:true,key:'reg'+i}));
      docRow('Valid agent card',379,551,682,state.attached,go(1,{attached:true}));
      docRow('NRC copy',379,610,682,state.correction,go(1,{correction:true}));
      button('Submit registration',379,704,682,go(0,{registration:true,attached:false,correction:false,notice:''}),'primary',48);
      link('Back to sign in',379,783,682,go(0,{notice:''}),'center');
    }
    if(page===2) {
      shell(0,'My applications','Track submissions, resolve document corrections, and retrieve your gate passes.');
      button('+ New application',1218,117,182,go(3));
      const metrics=[['Needs correction','1','amber','Open correction'],['In review','2','blue','Track applications'],['Ready for QR','1','green','Request QR codes']];
      metrics.forEach(([label,num,tone,task],i)=>{
        const x=272+i*380;
        card(x,202,368,124,null);
        box(x+20,222,4,56,tone,null,2);
        txt(label,x+37,222,13,600,'muted');
        txt(num,x+37,247,32,700,'ink');
        link(task+'  →',x+37,294,240,i===0?go(7,{flow:'lcl',ref:'MIP-260183',status:'Correction required',correction:false,cancel:false}):i===1?go(6,{flow:'fcl',ref:'MIP-260184',status:'Under review'}):go(8,{flow:'fcl',ref:'MIP-260175',status:'Ready for QR',selected:1,notice:''}));
      });
      card(272,353,1128,413,'Recent applications','Select a reference to see its status and available actions.');
      const cols=[297,490,666,844,1044,1248];
      box(273,437,1126,40,'faint');
      ['Application','Workflow','B/L or booking','Status','Updated',''].forEach((t,i)=>txt(t,cols[i],449,12,700,'muted'));
      const rows=[
        ['MIP-260184','Import FCL','BOL-YGN-8319','Under review','10 Dec 2026','fcl',6],
        ['MIP-260183','Import LCL','BOL-YGN-8427','Correction required','10 Dec 2026','lcl',7],
        ['MIP-260175','Import FCL','BOL-YGN-8102','Ready for QR','09 Dec 2026','fcl',8],
        ['MIP-260166','Import MT','SO-3054','QR issued','09 Dec 2026','mt',9],
        ['MIP-260161','Export FCL','BK-YGN-42035','Completed','08 Dec 2026','xfcl',6]
      ];
      rows.forEach(([ref,label,booking,stage,date,flow,target],i)=>{
        const y=477+i*55, action=go(target,{flow,ref,status:stage,correction:false,cancel:false,selected:1,notice:''});
        rule(273,y+54,1126); link(ref,cols[0],y+17,145,action); txt(label,cols[1],y+17,14);
        txt(booking,cols[2],y+17,13,400,'muted'); status(stage,cols[3],y+13);
        txt(date,cols[4],y+17,13,400,'muted'); link('Open  →',cols[5],y+17,95,action);
      });
    }
    if(page===3) {
      shell(1,'New application','Choose the direction and cargo type for your gate pass.','Applications  /  New application');
      steps(1);
      for(const [group,y] of [['IMPORT',272],['EXPORT',550]]) {
        txt(group==='IMPORT'?'Import':'Export',272,y,20,700);
        const cardWidth=group==='IMPORT'?368:273;
        Object.entries(workflows).filter(([,item])=>item.group===group).forEach(([key,item],i)=>{
          const x=272+i*(cardWidth+12), top=y+43, innerWidth=cardWidth-36;
          card(x,top,cardWidth,184,null);
          pill(item.code,x+18,top+16); txt(item.detail,x+18,top+59,16,700,'ink',innerWidth);
          const supporting={fcl:'Laden containers under one B/L',lcl:'Multiple B/Ls in one container',mt:'Book units from yard inventory',xfcl:'Laden outbound containers',xmt:'Outbound empty containers'};
          txt(supporting[key],x+18,top+91,13,400,'muted',innerWidth);
          link('Select  →',x+18,top+143,innerWidth,go(4,{flow:key,ref:'MIP-260185',status:'Under review',csv:false,attached:false,subtype:fclTypes[0],typeMenu:false,notice:'',files:[],reference:'',units:'',vessel:'',voyage:'',containerQuantity:''}));
        });
      }
    }
    if(page===4) {
      shell(1,'Details and documents',v.name+'  /  '+v.detail,'Applications  /  New application');
      steps(2);
      card(272,266,602,505,'Shipment details',v.hint);
      card(894,266,506,505,'Supporting documents','Provide clear, complete copies for terminal verification.');
      button('Manual entry',296,354,132,go(4,{csv:false}),state.csv?'secondary':'primary',35);
      button('CSV batch upload',437,354,151,go(4,{csv:true}),state.csv?'primary':'secondary',35);
      if(state.csv) {
        docRow('Container or B/L batch CSV',296,419,553,state.attached,go(4,{attached:true}));
        txt('Include the reference and a row for each container or B/L.',296,486,13,400,'muted',553);
      } else {
        field(v.ref,v.value,296,412,267,{key:'reference'});
        field(v.units,v.unitValue,579,412,270,{key:'units'});
        field('Vessel','MV Ayeyar Horizon',296,500,267,{key:'vessel'});
        field('Voyage','V.026E',579,500,270,{key:'voyage'});
        if(v.quantity) field(v.quantity,'24',296,588,267,{key:'quantity'});
        if(state.flow==='xmt') field('Quantity','Enter container quantity',296,588,267,{key:'containerQuantity',type:'number',placeholder:true});
        if(state.flow==='mt') {
          field('Shipping line','Ayeyar Shipping',296,588,267,{key:'line'});
          field('Container size / type','40 ft  /  High cube',579,588,270,{key:'size'});
          txt('Agent ID  MIP-A-0248',296,692,12,500,'muted');
        }
      }
      if(state.flow==='fcl') {
        field('FCL type',state.subtype,296,588,267);
        icon('chevron',532,624);
        hit('Choose FCL type',296,613,267,42,go(4,{typeMenu:!state.typeMenu}));
        if(state.typeMenu) {
          box(296,659,267,104,'white','line',7,true);
          fclTypes.forEach((type,i)=>{
            const y=664+i*32;
            if(type===state.subtype) box(301,y,257,31,'pale',null,5);
            txt(type,311,y+6,14,500);
            hit(type,301,y,257,31,go(4,{subtype:type,typeMenu:false}));
          });
        }
      }
      documentsFor(state).forEach((doc,i)=>{
        const file=state.flow+':'+i;
        docRow(doc,918,352+i*54,458,(state.files||[]).includes(file),{page:4,changes:{},file,accept:doc==='Other'||doc.startsWith('Vehicle document')?'':'.pdf,.jpg,.jpeg'});
      });
      txt('Delivery Orders accept PDF or JPG. Multi-page files are supported.',918,697,12,400,'muted',448);
      foot(go(3),'Review application',go(5,{typeMenu:false}));
    }
    if(page===5) {
      shell(1,'Review and submit','Confirm shipment details and supporting documents before sending to MIP.','Applications  /  New application');
      steps(3);
      card(272,267,730,255,'Shipment summary');
      defineRow(296,335,'Workflow',state.flow==='fcl'?state.subtype:v.name,208);
      defineRow(527,335,v.ref,state.reference||v.value,440);
      defineRow(296,418,v.units,state.units||v.unitValue,440);
      defineRow(761,418,'Vessel / voyage',[state.vessel||'MV Ayeyar Horizon',state.voyage||'V.026E'].join(' / '),214);
      if(state.flow==='xmt'&&!state.csv) defineRow(296,475,'Quantity',state.containerQuantity||'—');
      const docs=documentsFor(state);
      card(272,539,730,Math.max(211,65+docs.length*29),'Supporting documents');
      docs.forEach((doc,i)=>{
        const y=594+i*29;
        const attached=(state.files||[]).includes(state.flow+':'+i);
        const supplementary=state.flow==='fcl'&&i>=3;
        txt(doc,297,y,13,500,'ink',450);
        txt(attached?'Attached':supplementary?'Not attached':'Sample',889,y,12,700,attached?'green':'muted',90,'right');
        out[out.length-1].reviewFile=state.flow+':'+i;
      });
      card(1023,267,377,221,'What happens next');
      txt('The MIP Terminal Office verifies the application.',1047,326,14,400,'muted',330);
      txt('If MIP needs a correction, open the application to see the reason and resubmit.',1047,384,14,400,'muted',330);
      foot(go(4),'Submit to MIP',go(6,{status:'Under review',notice:'Application submitted to MIP for verification.'}));
    }
    if(page===6) {
      shell(0,'Application '+state.ref,v.name+'  /  '+v.value,'Applications  /  Application tracking');
      status(state.status,1190,123);
      const closed=['Cancelled','Rejected','Completed'].includes(state.status);
      const verified=['Advance in progress','Ready for QR','QR issued','Truck in','Completed'].includes(state.status);
      const issued=['QR issued','Truck in','Completed'].includes(state.status);
      const next=state.notice||({
        'Under review':'MIP is verifying your documents. Check this application for updates.',
        'Completed':'Gate-out recorded. This gate pass has completed its movement.',
        'Cancelled':'You cancelled this application. Its verification process is closed.',
        'Rejected':'MIP rejected this application and closed the verification process.',
        'Advance in progress':'MIP is processing the advance and Movement Order.',
        'QR issued':'The pass is available. View the Digital CMO and assigned QR.',
        'Truck in':'Gate-in recorded. The truck is inside the terminal.'
      }[state.status]||'MIP has completed the advance process.');
      banner(272,205,1128,state.status,next,closed?(state.status==='Completed'?'greenBg':'redBg'):'pale');
      card(272,301,694,490,'Application timeline');
      card(986,301,414,315,'Shipment details');
      defineRow(1010,375,'Reference',state.reference||v.value,365);
      defineRow(1010,445,'Cargo',v.detail,360);
      defineRow(1010,515,'Container details',state.units||v.unitValue,365);
      box(310,384,2,352,'line');
      const t=[
        ['Submitted','Application received by MIP.',true],
        ['Terminal verification',closed&&!verified?'Verification closed.':verified?'Documents verified.':'Terminal Office reviews the documents.',verified],
        ['MIP advance process',verified?'Advance and Movement Order processing.':'Starts after verification.',verified&&state.status!=='Advance in progress'],
        ['QR issuance',issued?'QR and supporting documents issued.':'Available when the advance process finishes.',issued],
        ['Gate in and gate out',state.status==='Completed'?'Gate-out completed.':state.status==='Truck in'?'Truck in recorded.':'Gate scan updates appear here.',state.status==='Completed']
      ];
      t.forEach(([label,desc,done],i)=>{
        const y=374+i*82;
        box(301,y+5,20,20,done?'greenBg':i===1&&!closed?'pale':'bg',null,10);
        if(done) txt('✓',301,y+6,12,700,'green',20,'center');
        else box(308,y+12,6,6,i===1&&!closed?'blue':'line',null,3);
        txt(label,339,y,15,650); txt(desc,339,y+24,13,400,'muted',585);
      });
      button('Back to applications',272,809,190,go(2),'secondary');
      if(['QR issued','Truck in','Completed'].includes(state.status)) button('View gate pass',1210,809,190,go(9));
      if(state.status==='Ready for QR') button('Request QR codes',1210,809,190,go(8));
    }
    if(page===7) {
      shell(0,'Correct application',state.ref+'  /  '+v.name+'  /  '+v.value,'Applications  /  Correction required');
      banner(272,205,1128,'Correction requested by MIP','The Delivery Order’s B/L reference is unreadable. Upload a clearer copy and include a resubmission note.','amberBg');
      card(272,301,704,449,'Replace the requested file','Accepted Delivery Order formats are PDF and JPG.');
      docRow('Delivery Order (DO)',296,387,656,state.correction,go(7,{correction:true}));
      txt('Resubmission note',296,467,13,600);
      box(296,492,656,110,'white','line',8);
      txt('Replaced the Delivery Order with a clear PDF.',312,506,14,400,'muted',624);
      add('input',{label:'Resubmission note',value:'Replaced the Delivery Order with a clear PDF.',x:296,y:492,w:656,h:110,key:'reason',type:'textarea'});
      card(997,301,403,240,'Other documents on file');
      docRow('Annex 90',1020,369,357,true);
      docRow('Special Power of Attorney',1020,429,357,true);
      button('Back to applications',272,804,190,go(2),'secondary');
      button('Cancel application',1007,804,177,go(7,{cancel:true}),'danger');
      button('Resubmit to MIP',1200,804,200,go(6,{status:'Under review',notice:'Corrected documents sent to MIP for another review.',cancel:false}));
      if(state.cancel) dialog('Cancel this application?','Cancelling closes this application and stops terminal verification.','Cancel application',go(6,{status:'Cancelled',notice:'',cancel:false}));
    }
    if(page===8) {
      shell(2,'Request QR codes',state.ref+'  /  '+v.name+'  /  '+v.value,'Applications  /  QR issuance');
      banner(272,205,1128,'MIP advance complete','Select a container or the full batch to request Digital CMO and QR issuance.','greenBg');
      card(272,301,1128,378,'Containers in this application','Each standard container pass receives a unique QR code.');
      button(state.selected===3?'Clear batch':'Select full batch',1210,326,165,go(8,{selected:state.selected===3?0:3}),'secondary',35);
      box(273,400,1126,40,'faint');
      ['Container','Size / type','Issuance status'].forEach((title,i)=>txt(title,[344,810,1092][i],412,12,700,'muted'));
      ['MIPU 204189 5','MIPU 204214 6'].forEach((unit,i)=>{
        const y=440+65*i, on=Boolean(state.selected & 1<<i);
        box(296,y+21,19,19,on?'blue':'white',on?null:'line',4);
        if(on) txt('✓',296,y+21,13,700,'white',19,'center');
        txt(unit,344,y+20,15,650);
        txt('40 ft  /  High cube',810,y+21,14,400,'muted');
        pill('Ready to request',1092,y+16);
        hit('Select '+unit,289,y+6,480,52,go(8,{selected:state.selected ^ 1<<i}));
        rule(273,y+63,1126);
      });
      const count=(state.selected&1)+(state.selected>>1);
      txt(count+' of 2 selected',298,604,13,650,'muted');
      button('Back to applications',272,720,190,go(2),'secondary');
      button('Request selected QR',1190,720,210,count?go(9,{status:'QR issued',notice:'MIP issued the selected sample pass.'}):null);
    }
    if(page===9) {
      const unit=state.flow==='mt'?'MIPU 105017 2':state.selected===2?'MIPU 204214 6':'MIPU 204189 5';
      shell(2,'Digital gate pass',state.ref+'  /  '+v.name,'Gate passes  /  Pass details');
      banner(272,205,1128,state.status==='Completed'?'Gate-out completed':'Pass issued by MIP',state.notice||'Share the selected pass with the driver and follow gate updates in tracking.','greenBg');
      card(272,301,646,398,'Pass and supporting documents');
      defineRow(296,364,'Container',unit);
      defineRow(591,364,'Application reference',state.ref);
      defineRow(296,431,state.flow==='mt'?'Shipping Order':'Vessel / voyage',state.flow==='mt'?v.value:'MV Ayeyar Horizon / V.026E',285);
      defineRow(591,431,'Gate status',state.status==='Completed'?'Gate out / Completed':state.status==='Truck in'?'Truck in':'Awaiting gate-in',280);
      rule(296,490,598);
      docRow('Digital CMO  /  A4 PDF',296,509,598,true);
      docRow('Movement Order (MO)',296,567,598,true);
      if(state.selected===3||state.selected===2) link('Switch container',296,636,220,go(9,{selected:state.selected===3?2:3,notice:''}));
      card(938,301,462,398,'Container QR');
      box(1091,373,154,154,'white','line',9);
      add('qr',{x:1102,y:384,w:132,h:132,color:c.ink});
      txt(unit,1005,548,17,700,'ink',325,'center');
      txt('Sample QR',1005,579,12,600,'muted',325,'center');
      button('Print pass',963,635,192,{command:'print'},'secondary');
      button('Copy pass reference',1165,635,210,{command:'copy',value:state.ref+' / '+unit});
      button('Back to applications',272,731,190,go(2),'secondary');
      button('View gate tracking',1210,731,190,go(6,{notice:''}));
    }
    return out;
  }
  const symbols = {
    list:'M4 5h12M4 10h12M4 15h12M1 5h.1M1 10h.1M1 15h.1',
    plus:'M10 4v12M4 10h12', chevron:'M5 8l5 5 5-5', qr:'M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h3v3h3v3h-6z',
    exit:'M9 4H3v12h6m3-9 4 3-4 3m-5-3h9',
    check:'M3 10l4 4 9-9', info:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm0 6v4m0-7v.1',
    file:'M5 2h7l4 4v12H5zM12 2v5h4M8 10h5m-5 4h5'
  };
  function qrCells() {
    const cells=[];
    const finder=(x,y)=> x===0||x===6||y===0||y===6||(x>=2&&x<=4&&y>=2&&y<=4);
    for(let y=0;y<25;y++) for(let x=0;x<25;x++) {
      let dark;
      if(x<8&&y<8) dark=x<7&&y<7&&finder(x,y);
      else if(x>16&&y<8) dark=x>17&&y<7&&finder(x-18,y);
      else if(x<8&&y>16) dark=x<7&&y>17&&finder(x,y-18);
      else dark=(x*47+y*29+x*y*17+(x*x+y*y)*3)%19<9;
      if(dark) cells.push([x,y]);
    }
    return cells;
  }
  return {W,H,names,workflows,fclTypes,documentsFor,initial,draw,symbols,qrCells};
})();
