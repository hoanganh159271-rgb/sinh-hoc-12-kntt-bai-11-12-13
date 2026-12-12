/* Sinh 12 • Bản vẽ có tỉ lệ, hình quy ước và các thí nghiệm trên giấy.
 * Một hình đề chỉ dùng dữ kiện. Hình giải không được đưa vào đề thi.
 * Tọa độ cho mọi bản vẽ là 520 × 185. Không tải tài nguyên bên ngoài.
 */
(() => {
  "use strict";
  const base=window.BIO12_INK;
  const {green:g,blue:b,plum:p,rust:r,ink:k,mint:m,sky:s,peach:h,lilac:l,white:w,
    rect:R,path:P,text:T,arrow:arr,down,box,fly,rods,bloodCell,figures:F}=base;
  const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const pos=(x,y,parts,z=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${z})">${parts}</g>`;
  const E=(x,y,rx,ry,color,stroke="none",width=1.8)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" stroke="${stroke}" stroke-width="${width}"/>`;
  const C=(x,y,rad,color,stroke,width)=>E(x,y,rad,rad,color,stroke,width);
  const shape=(d,color,stroke="none",width=2)=>`<path d="${d}" fill="${color}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const mark=(x,y,val,color=g,sz=16)=>T(x,y,val,color,sz,700);
  const card=(x,y,width,height,label,fg=g,bg=m,size=18)=>box(x,y,width,height,[label],bg,fg,size);
  const fill=[g,b,r,p], pale=[m,s,h,l];
  // Pictograms, centred on the origin. The same symbols are used across lessons.
  const leaf=(x,y,angle,z=1)=>pos(x,y,shape("M0 0Q-24 -25 0 -44Q24 -25 0 0Z","#65b58b",g,1.8)+P("M0 -4V-35M-7 -25L0 -16 7 -25",g,1.7),z,angle);
  const sprout=(z=1,produce=false)=>pos(0,0,P("M-32 34H32M0 34V-15",g,3)+leaf(0,17,-59,.91)+leaf(0,6,57,.96)+leaf(0,-4,-23,.78)+
    (produce?C(-23,6,12,"#e67c49",r)+C(23,-6,13,"#d45838",r)+P("M15 -17H31M23 -14V-23",g,3):""),z);
  function doubleHelix(highlight=false){
    return loop(13,i=>{const x=i*8-48,y=27*Math.sin(i*Math.PI/6);return P(`M${x} ${-y}V${y}`,i===9&&highlight?r:"#8faea1",i===9&&highlight?6:3)})+
      P("M-48 0Q-24 54 0 0T48 0",b,5)+P("M-48 0Q-24 -54 0 0T48 0",g,5)+
      (highlight?C(24,-27,6,"#ffb07e",r):"");
  }
  const chrom=(x,y,c=b,z=1)=>pos(x,y,P("M-11 -25C-7 -13 -4 -8 0 -3Q8 11 12 28",c,9)+P("M11 -25C7 -13 4 -8 0 -3Q-8 11 -12 28",c,9)+C(0,-3,4,w,c),z);
  const roundCell=(x=0,y=0,z=1,c=g)=>pos(x,y,C(0,0,32,c===g?m:c===b?s:c===r?h:l,c,2)+C(-4,-2,15,w,c)+C(-7,-4,6,c)+P("M16 14Q23 9 23 1M-21 -15l4 -5M-10 21l6 2",c,3),z);
  const cluster=(n=7,c=r)=>loop(n,i=>roundCell(...[[0,0],[-28,0],[28,0],[-14,-24],[14,24],[14,-24],[-14,24]][i],.39,c));
  const person=(x,y,female=false,affected=false,z=1,color=k)=>pos(x,y,female?C(0,0,15,affected?color:w,color,2.5):`<rect x="-14" y="-14" width="28" height="28" fill="${affected?color:w}" stroke="${color}" stroke-width="2.5"/>`,z);
  const family=(dad=0,mum=0,son=0,girl=0)=>P("M-26 -21H26M0 -21V3H-31V23M0 3H31V23",k,2)+person(-26,-21,false,dad,.78)+person(26,-21,true,mum,.78)+person(-31,23,false,son,.78)+person(31,23,true,girl,.78);
  const bead=(x,y,c)=>C(x,y,8,c)+C(x-2,y-3,2.3,w);
  const chain=(mut=false)=>P("M-48 8L-32 -10 -15 -20 1 -11 12 8 25 21 44 6",k,3)+[[-48,8],[-32,-10],[-15,-20],[1,-11],[12,8],[25,21],[44,6]].map(([x,y],i)=>bead(x,y,i===3&&mut?r:[b,g,p,b,g,p,b][i])).join("");
  const eye=()=>shape("M-52 0Q0 -57 52 0Q0 57-52 0Z",w,g,3)+C(0,0,23,"#469786",g)+C(0,0,13,k)+C(-6,-6,5,w);
  const human=()=>C(0,-26,12,"#ebbf93",k)+shape("M-22 34V3Q-22 -12 0 -12T22 3V34Z",s,b)+P("M-12 34V13M12 34V13",b,2);
  const spindle=(normal)=>E(0,0,53,36,w,g,2.3)+loop(3,i=>{
    const y=(i-1)*21;
    return (normal?P(`M-46 0L0 ${y} 46 0`,"#85b9ac",1.8):"")+chrom(0,y,i===1?g:b,.28);
  })+C(-46,0,4,r)+C(46,0,4,r);
  const clipboard=()=>R(-30,-34,60,71,s,7)+R(-25,-29,50,61,w,4)+R(-14,-38,28,13,b,3)+loop(3,i=>P(`M-17 ${-14+i*16}l3 4 6 -7M-1 ${-14+i*16}h18`,g,3));
  const icons={
    fly:()=>fly(0,0,.68,false,false), pea:()=>pos(0,0,E(0,0,53,17,"#6db478",g)+loop(4,i=>C(-32+i*21,0,9,"#ceee92",g))+P("M52 0q18 1 10 -13",g,3),.94,-25),
    pumpkin:()=>P("M0 -11Q-8 -39 6 -38",g,8)+[-24,24,0].map(x=>E(x,5,21,29,"#f9ad52",r)).join(""),
    lily:()=>P("M0 -5V37",g,3)+leaf(0,34,65,.7)+pos(0,-9,loop(6,i=>pos(0,0,E(0,-16,9,18,"#fffaf3","#995a81"),1,i*60))+C(0,0,7,"#dda239")),
    plant:()=>sprout(), tomato:()=>sprout(1,true), cabbage:()=>loop(6,i=>leaf(0,2,i*60,.86))+C(0,2,22,"#add99a",g)+P("M-16 -9Q0 -1 6 21M14 -10L1 8",g,2),
    hen:()=>E(-5,6,33,24,"#f2c494",r)+C(19,-14,17,"#ffdb9f",r)+P("M10 -30l4 -7 5 7 6 -8 2 10",r,5)+shape("M35 -17l15 6 -15 3Z","#e59a30")+C(25,-17,3,k)+P("M-33 -3l-16 -18 8 25M-7 30v7h6M6 30v7h6",r,3)+E(-11,7,18,12,"#c47841"),
    flower:()=>P("M0 0V36",g,4)+leaf(0,32,-56,.65)+pos(0,-13,loop(5,i=>pos(0,0,C(0,-12,11,"#e16c55",r),1,i*72))+C(0,0,8,"#ffcf65")),
    dna:()=>doubleHelix(),variant:()=>doubleHelix(true),protein:()=>chain(),mutant:()=>chain(true),gene:()=>doubleHelix()+R(-16,-39,32,5,r,2),
    cell:()=>roundCell(),white:()=>roundCell(0,0,1.1,p),many:()=>cluster(7),few:()=>cluster(3,g),
    pair:()=>chrom(-24,0,g)+chrom(24,0,b),single:()=>chrom(0,0,b,1.23),triple:()=>chrom(-35,0,b,.9)+chrom(0,0,b,.9)+chrom(35,0,r,.9),
    spindle:()=>spindle(true),noSpindle:()=>spindle(false),
    blood:()=>bloodCell(0,0,false),sickle:()=>bloodCell(0,0,true),eye,
    mito:()=>pos(0,0,E(0,0,50,24,h,r)+P("M-40 0q6 -22 13 0t13 0t13 0t13 0t13 0t13 0",r,5),1,-23),
    pedigree:()=>family(0,0,0,1),kin:()=>family(),patient:human,
    two:()=>pos(-22,0,human(),.78)+pos(22,0,human(),.78),
    report:clipboard, chat:()=>R(-49,-32,67,41,m)+shape("M-32 7v14L-15 7Z",m)+P("M-37 -18h41M-37 -6h27",g,3)+R(-3,-4,52,31,s)+shape("M23 24l13 13V24Z",s)+P("M8 10h29",b,3),
    question:()=>C(0,0,33,w,"#abc7bc")+T(0,13,"?",k,38),
    health:()=>R(-31,-31,62,62,m,16)+P("M0 -18V18M-18 0H18",g,11),
    food:()=>C(0,0,35,w,b)+C(0,0,27,"#fff1d9")+leaf(-8,15,-39,.67)+C(10,7,12,"#d15634")+P("M-46 -21v42M47 -21v42M42 -21V-7H52V-21",k,2.8),
    lens:()=>C(-8,-5,25,s,b,4)+P("M11 14l23 22",b,9)+chrom(-8,-5,g,.5),
    chart:()=>R(-48,-36,96,72,w,5)+loop(6,i=>rods(-34+i%3*34,-30+Math.floor(i/3)*33,2,[g,b,p][i%3],14+i*2)),
    twins:()=>person(-25,0,false,false,1.23)+person(25,0,true,false,1.23),
    tube:()=>shape("M-16 -32V22A16 16 0 0 0 16 22V-32Z",w,b)+shape("M-12 -5V22A12 12 0 0 0 12 22V-5Z","#fbd095")+R(-22,-37,44,10,b,3)+C(-4,18,5,r)+C(5,25,4,p),
    time:()=>C(0,0,31,w,b,3)+loop(12,i=>pos(0,0,P("M0 -28v4",b,2),1,30*i))+P("M0 -18V0L14 7",g,4)+C(0,0,3,r),
    envelope:()=>R(-35,-24,70,48,m)+P("M-35 -24L0 4 35 -24M-35 24l26 -26M35 24L9 -2",g,2.5),
    balance:()=>P("M-22 31h44M0 31V-23M-36 -21h72M-36 -21l-16 30h32ZM36 -21L20 9H52Z",b,2.5)+C(0,-21,5,g)+shape("M-52 9q16 23 32 0M20 9q16 23 32 0",g),
    target:()=>C(0,0,34,s,b)+C(0,0,22,w,b)+C(0,0,10,r)+P("M0 0L39 -36m-12 0h12v12",k,3)
  };
  const glyph=(name,x,y,z=1)=>pos(x,y,typeof name==="function"?name():icons[name](),z);
  // Two, three or four illustrated objects, optionally connected by arrows.
  const row=(items,connect=false)=>items.map(([key,label,sub],i)=>{
    const width=508/items.length,x=6+width*(i+.5),gap=connect?13:5;
    return R(x-width/2+gap,9,width-2*gap,166,w,11)+glyph(key,x,sub?62:71,items.length===4?.82:1)+
      mark(x,sub?130:147,label,k,items.length===4?16:17)+(sub?T(x,155,sub,fill[i],15):"")+
      (connect&&i<items.length-1?arr(x+width/2-9,76,18):"");
  }).join("");
  const route=(...items)=>row(items,true);
  const compare=(...items)=>row(items);
  const caption=(message)=>mark(260,171,message,k,16);
  const split=(a,b1,foot)=>[a,b1].map(([title,draw],i)=>R(10+i*256,9,244,132,w)+mark(132+i*256,35,title,fill[i],17)+pos(132+i*256,88,draw)).join("")+caption(foot);
  const geneBar=(letters,c=g,width=160)=>P(`M${-width/2} 0h${width}`,c,10)+[...letters].map((ch,i)=>{
    const x=width*((i+.5)/letters.length-.5);
    return C(x,0,15,w,c,2)+mark(x,6,ch,c,17);
  }).join("");
  const pair=(a1,a2,dist=148)=>pos(0,-22,geneBar(a1,g,dist))+pos(0,22,geneBar(a2,b,dist));
  const bands=(a,highlight="",z=1)=>pos(0,0,[...a].map((letter,i)=>{
    const x=(i-(a.length-1)/2)*30, index=highlight.includes(letter)?2:("MNOPQRXYZ".includes(letter)?1:0);
    return letter==="•"?C(x,0,7,k):R(x-14,-16,28,32,pale[index],5)+mark(x,6,letter,fill[index],18);
  }).join(""),z);
  const edit=(seq,result,highlight,foot)=>mark(61,49,"Trước",k)+pos(302,43,bands(seq,highlight))+down(302,66,19)+mark(61,117,"Sau",k)+pos(302,111,bands(result,highlight))+caption(foot);
  const counts=(data,z=1,changed=-1)=>pos(0,-17,data.map((n,i)=>rods((i-(data.length-1)/2)*51,0,n,i===changed?r:[g,b,p,"#876026"][i%4],i*4)).join(""),z);
  const fork=(begin,branches,foot)=>card(9,45,145,62,begin)+P("M154 76h20V38h24M174 76v38h24")+
    branches.map(([a,d],i)=>card(200,11+i*76,100,54,a,fill[i],pale[i])+arr(304,38+i*76,20)+card(329,11+i*76,181,54,d,fill[i],w,16)).join("")+caption(foot);
  const square=(top,side,values,labels,selected=[])=>base.grid(top,side,values,labels,selected);
  const blankSquare=(top,side)=>square(top,side,["?","?","?","?"],["","","",""]);
  const scale=(entries,foot)=>entries.map(([label,value,what,color=g],i)=>{
    const y=13+i*(130/entries.length);
    return mark(79,y+19,label,k,16)+R(155,y,216,24,w,6)+R(155,y,216*value,24,color,6)+mark(445,y+19,what,color,16);
  }).join("")+caption(foot);
  const map=(a,middle,end,d1,d2,foot,ratio=.45)=>{
    const mid=55+410*ratio;
    return R(30,65,460,28,"#c7ded4",14)+P(`M55 79H${mid}`,g,8)+P(`M${mid} 79H465`,b,8)+
      [55,mid,465].map((x,i)=>mark(x,48,[a,middle,end][i],k,19)+P(`M${x} 58v42`,k,3)).join("")+
      mark((55+mid)/2,126,d1)+mark((465+mid)/2,126,d2,b)+caption(foot);
  };
  const cross=(label,left,right,foot)=>split([label,left],["Giao tử hoặc đời con",right],foot);
  const entries=Object.create(null), points=Object.create(null), quick=Object.create(null);
  const art=(title,draw)=>({title,draw});
  function add(id,front,...backs){
    if(entries[id])throw Error("Trùng câu "+id);
    entries[id]={front,backs};
  }
  // The artwork can also accompany the exact theory point that explains a question.
  const back=(id,i=0)=>entries[id].backs[i];
  const teach=(key,...figs)=>{points[key]=figs;};
  const esc=t=>String(t).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const zoomIcon='<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>';
  function panel(figure,kind="front"){
    const body=figure.draw();
    const title=esc(figure.title);
    const summary=Array.from(body.matchAll(/<text [^>]*>(.*?)<\/text>/g),x=>x[1]).filter(Boolean).join(" · ");
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" class="atlas-plate" role="img" aria-label="${title}" viewBox="0 0 520 185" font-family="Arial, sans-serif"><title>${title}</title><desc>${summary}</desc>${R(0,0,520,185,"#f0f7f3",0)}${body}</svg>`;
    return `<figure class="atlas atlas-${kind}"><button type="button" class="atlas-open" data-plate aria-label="Phóng to · ${title}">
      ${svg}<span class="atlas-line"><span>${title}</span><span class="atlas-zoom">${zoomIcon}<span>Phóng to</span></span></span>
      </button></figure>`;
  }
  const prompt=q=>entries[q.id]?.front?panel(entries[q.id].front):"";
  const answer=(q,i=0)=>panel(back(q.id,i),"answer");
  const point=(sec,i)=>panel(points[sec.id][i],"theory");
  window.BIO12_ART={...base,g,b,p,r,k,m,s,h,l,w,R,P,T,arr,loop,pos,E,C,shape,mark,card,fill,pale,leaf,sprout,chrom,roundCell,cluster,person,family,eye,human,spindle,glyph,
    route,compare,caption,split,geneBar,pair,bands,edit,counts,fork,square,blankSquare,scale,map,cross,F,add,art,back,teach,entries,points,quick,panel,prompt,answer,point};
})();
