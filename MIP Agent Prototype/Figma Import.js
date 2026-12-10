const MIP_LOGO = "data:image/jpeg;base64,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";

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
  return {W,H,names,workflows,initial,draw,symbols,qrCells};
})();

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

buildMIP(figma, false).then(
  result => figma.closePlugin('Created '+result.frames.length+' agent screens and '+result.interactions+' prototype interactions.'),
  error => figma.closePlugin('MIP import could not finish: '+error.message)
);
