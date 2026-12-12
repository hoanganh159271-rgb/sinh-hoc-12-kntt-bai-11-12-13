(function diagrams(){
  "use strict";
  // Sơ đồ dùng chung hệ tọa độ để phóng to mà không vỡ chữ. Màu luôn đi kèm nhãn.
  const green = "#126d57", blue = "#325e9e", plum = "#804e85", rust = "#ab472c", ink = "#143c34";
  const mint = "#d6eee1", sky = "#dce9fb", peach = "#ffe3cd", lilac = "#f0e2f4", white = "#fff";
  const rect = (x,y,w,h,c=white,r=10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const path = (d,c=green,w=2.5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const text = (x,y,s,c=ink,size=17,bold=600) => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${bold}" text-anchor="middle">${s}</text>`;
  const lines = (x,y,rows,c=ink,size=17) => rows.map((s,i)=>text(x,y+i*24,s,c,size)).join("");
  const arrow = (x,y,dx,c=green) => path(`M${x} ${y}h${dx}m-7 -6l7 6-7 6`,c);
  const down = (x,y,dy=20) => path(`M${x} ${y}v${dy}m-6 -7l6 7 6-7`);
  const box = (x,y,w,h,rows,bg=mint,c=ink,size=17) => rect(x,y,w,h,bg)+lines(x+w/2,y+h/2-(rows.length-1)*12+6,rows,c,size);
  const palette = [[mint,green],[sky,blue],[peach,rust],[lilac,plum]];
  const trio = (items,labels) => items.map((rows,i)=>{
    const x=12+173*i;
    return box(x,53,150,78,rows,...palette[i],18)+text(x+75,33,labels[i],ink,15)
      +(i<2?arrow(x+153,92,16):"");
  }).join("");
  const flow = (items,labels,end)=>trio(items,labels)+text(260,165,end,ink,16);
  const paired = (left,right,foot) => [left,right].map(([label,...rows],i)=>
    box(12+i*256,14,240,117,rows,...palette[i])+text(132+i*256,38,label,palette[i][1],16)
  ).join("")+text(260,164,foot,ink,16);
  const four = items=>items.map(([title,tip],i)=>{
    const x=12+(i%2)*253, y=12+Math.floor(i/2)*84;
    return rect(x,y,243,76,palette[i][0])+text(x+121,y+31,title,palette[i][1],19)+text(x+121,y+57,tip,ink,15,500);
  }).join("");
  function fly(x,y,s,dark,short){
    const body=dark?"#414853":"#8d9694", head=dark?"#29333f":"#626d6d", leg="#514533";
    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse rx="65" ry="57" fill="${dark?sky:mint}"/>
      ${[1,-1].map(m=>`<g transform="scale(${m},1)">
        ${path("M6 -6L25 -17 34 -39M9 1L32 -3 47 -13M6 6L29 21 35 38M3 -25L9 -39 16 -43",leg,2.1)}
        ${path("M34 -39l-2 -6M47 -13l6 -1M35 38l6 5",leg,1.4)}</g>`).join("")}
      <path d="M-13 7C-22 26-12 50 0 51C12 50 22 26 13 7Z" fill="${body}" stroke="${head}" stroke-width="2"/>
      ${[18,26,34,42].map((v,i)=>path(`M${-14+i*1.5} ${v}q${14-i*1.5} 6 ${28-i*3} 0`,dark?"#202833":"#4d5755",3.5)).join("")}
      <ellipse cy="-2" rx="17" ry="22" fill="${body}" stroke="${head}" stroke-width="2"/>
      ${path("M-5 -15Q-8 0-5 9M5 -15Q8 0 5 9",head,2)}
      <ellipse cy="-27" rx="17" ry="12" fill="${head}"/>
      ${[1,-1].map(m=>`<g transform="scale(${m},1)">
        <ellipse cx="13" cy="-27" rx="8" ry="10" fill="#c0422a" stroke="#83311d" stroke-width="1.4"/>
        <ellipse cx="14" cy="-31" rx="3.7" ry="2.5" fill="#ffb08e"/>
        <g transform="translate(10,-5) scale(${short?".5,.38":"1,1"})">
          <path d="M0 0 Q22 -3 42 33 C61 69 25 72 14 46 Q3 26 0 0Z" fill="#fbfffe" fill-opacity=".85" stroke="#5a837f" stroke-width="2"/>
          ${path("M1 2Q22 22 39 58M1 1Q15 27 20 53M12 5Q38 32 45 43M9 23L28 18M13 38L33 32", "#8aa9a6",1.3)}
        </g></g>`).join("")}
    </g>`;
  }
  const flies=()=>fly(91,77,.91,false,false)+fly(429,77,.91,true,true)+text(91,157,"Xám, cánh dài")+text(91,178,"BV/BV",green,16)+
    text(429,157,"Đen, cánh cụt")+text(429,178,"bv/bv",blue,16)+text(260,41,"Lai hai dòng thuần",ink,16)+text(260,76,"×",green,32)+down(260,86,16)+box(177,111,166,62,["F₁ • BV/bv","100% xám dài"],white);
  function rods(x,y,n,color=green,offset=0){
    return Array.from({length:n},(_,i)=>{
      const a=x+(i-(n-1)/2)*15;
      return rect(a-5,y,10,41-offset,color,5)+rect(a-5,y+13,10,3,"#ffffff",1);
    }).join("");
  }
  const pairs=(counts,y,x=222,changed=-1)=>counts.map((n,i)=>rods(x+76*i,y,n,i===changed?rust:[green,blue,plum,"#947234"][i],i*4)).join("");
  function strip(seq,x,y,marked="",swapped=false){
    return [...seq].map((a,i)=>{
      const foreign="XYZ".includes(a);
      const [bg,c]=marked.includes(a)?palette[2]:palette[foreign||swapped?1:0];
      return rect(x+i*32,y,30,28,bg,5)+text(x+15+i*32,y+20,a,c,16);
    }).join("");
  }
  function grid(top,side,values,labels,marked){
    return rect(22,7,476,170,white)+top.map((s,i)=>text(226+i*170,33,s,blue,19)).join("")+
      side.map((s,i)=>text(85,83+i*65,s,green,19)).join("")+
      values.map((s,i)=>{
        const x=145+i%2*170,y=45+Math.floor(i/2)*65;
        return box(x,y,162,59,[s,labels[i]],...(marked.includes(i)?palette[2]:palette[0]),16);
      }).join("");
  }
  const bars=(names,vals,total,desc,flip=false)=>names.map((name,i)=>{
    const c=(i>1)!==flip?rust:green;
    const y=13+35*i;
    return text(94,y+18,name,c,16)+rect(186,y,240,23,white,6)+rect(186,y,240*vals[i]/total,23,c,6)+text(466,y+18,vals[i]+(total===50?"%":""),c,17);
  }).join("")+text(260,174,desc,ink,16);
  const bloodCell=(x,y,sickle)=>`<g transform="translate(${x},${y}) rotate(-22)">
    ${sickle?`<path d="M-50 -28C-38 51 38 51 50 -28Q0 17 -50 -28Z" fill="#bd422c" stroke="#9e2519" stroke-width="2"/>
      ${path("M-35 -8Q0 44 35 -8","#ed896a",5)}`:`<ellipse rx="52" ry="36" fill="#b53427"/><ellipse rx="49" ry="31" cy="-4" fill="#e2634c"/>
      <ellipse rx="28" ry="16" cy="-4" fill="#f9ae91"/><ellipse rx="22" ry="10" cy="-7" fill="#ee8a73"/>`}
    </g>`;
  const figures={
    flies,
    male:()=>fly(85,69,.74,false,false)+text(85,139,"Đực F₁",ink,16)+text(85,162,"BV/bv",green)+
      path("M144 72H159V37H184M159 72V111H184")+box(184,15,65,45,["BV"])+box(184,89,65,45,["bv"],sky)+
      [0,1].map(i=>text(286,44+i*74,"× bv",ink,16)+arrow(311,37+i*74,20)+box(340,14+i*74,164,48,[i?"50% đen cụt":"50% xám dài"],i?sky:mint)).join("")+
      text(350,166,"Giao tử của mẹ luôn là bv",ink,15),
    morgan:()=>bars(["Xám dài · BV","Đen cụt · bv","Xám cụt · Bv","Đen dài · bV"],[965,944,206,185],1000,"Hai nhóm tái tổ hợp có 206 + 185 = 391 con"),
    cross:()=>text(103,25,"Trước trao đổi")+text(408,25,"Sau trao đổi")+[0,1,2,3].map(i=>{
      const color=i<2?green:blue;
      const swap=i===1||i===2;
      const y=50+i*32;
      return text(24,y+6,i<2?"B":"b",color)+path(`M42 ${y}H158`,color,10)+text(177,y+6,i<2?"V":"v",color)+
        path(`M315 ${y}h63`,color,10)+path(`M378 ${y}h60`,swap?(i===1?blue:green):color,10)+text(476,y+6,["BV","Bv","bV","bv"][i],swap?rust:ink,17);
    }).join("")+path("M201 82C246 82 252 114 295 114",green,6)+path("M201 114C246 114 252 82 295 82",blue,6)+
      text(250,174,"Một lần trao đổi giữa hai locus",ink,15),
    map:()=>rect(26,72,468,26,"#bddace",13)+path("M56 85H200",green,9)+path("M200 85H464",blue,9)+
      [56,200,464].map((x,i)=>text(x,53,"ABC"[i],ink,21)+path(`M${x} 65v42`,ink,3)).join("")+
      text(128,130,"6 cM",green)+text(332,130,"11 cM",blue)+path("M56 142v6h408v-6")+text(260,173,"AC = 17 cM"),
    compare:()=>[["Độc lập",[25,25,25,25]],["Liên kết hoàn toàn",[50,50,0,0]],["Hoán vị 20%",[40,40,10,10]]].map(([name,counts],i)=>{
      const x=16+i*167;
      return rect(x,10,156,164,white)+text(x+78,35,name,ink,15)+counts.map((v,j)=>{
        const a=x+12+35*j;
        return rect(a,131-v*1.36,27,v*1.36,j<2?green:rust,3)+text(a+14,124-v*1.36,v+"%",ink,13)+text(a+14,155,["AB","ab","Ab","aB"][j],ink,14);
      }).join("");
    }).join(""),
    groups:()=>text(260,23,"Ruồi giấm • 2n = 8",ink,18)+[0,1,2,3].map(i=>{
      const x=65+130*i;
      return rect(x-50,36,100,80,white)+rods(x,49+i*3,2,palette[i][1],i*5)+text(x,139,"Nhóm "+(i+1),palette[i][1],16);
    }).join("")+text(260,174,"4 cặp NST → 4 nhóm liên kết"),
    tomato:()=>grid(["AB","ab"],["AB","ab"],["AB/AB","AB/ab","AB/ab","ab/ab"],["Cao tròn","Cao tròn","Cao tròn","Thấp bầu dục"],[3]),
    gametes:i=>bars(["AB","ab","Ab","aB"],[[40,40,10,10],[10,10,40,40],[50,50,0,0]][i],50,"Xanh • giao tử gốc   |   Cam • giao tử hoán vị",i===1),
    mutation:()=>rect(12,12,241,160,white)+rect(267,12,241,160,white)+text(132,38,"Cấu trúc",green,19)+text(387,38,"Số lượng",blue,19)+
      strip("ABCDE",52,52,"C")+strip("ABDE",68,103)+down(131,84,13)+rods(387,47,2,blue,12)+down(387,81,12)+rods(387,100,3,rust,12)+
      text(132,158,"Thiếu đoạn C",ink,16)+text(387,158,"Thừa một chiếc",ink,16),
    structure:i=>{
      const after=["ABEF","ABCDCDEF","ABDCEF","ABXYZ"][i];
      return text(260,22,["Mất CD","Lặp CD","Đảo CD","Đổi đoạn giữa hai NST không tương đồng"][i],green,17)+
        text(66,61,"Trước")+strip("ABCDEF",137,41,i===3?"CDEF":"CD")+(i===3?strip("MNXYZ",345,41,"XYZ",true):"")+down(230,79,19)+
        text(66,129,"Sau")+strip(after,137,109,i===3?"XYZ":"CD")+(i===3?strip("MNCDEF",322,109,"CDEF",true):"")+
        text(260,169,["6 đoạn → 4 đoạn","6 đoạn → 8 đoạn","Đủ 6 đoạn, CD thành DC","CDEF và XYZ đổi chỗ"][i],ink,16);
    },
    aneu:()=>["2n = 8","2n + 1 = 9","3n = 12"].map((t,i)=>{
      const y=9+i*57;
      return rect(13,y,494,52,white)+text(97,y+22,["Lưỡng bội","Thể ba","Tam bội"][i],ink,16)+text(97,y+43,t,green,15)+pairs([[2,2,2,2],[2,2,3,2],[3,3,3,3]][i],y+6,227,i===1?2:-1);
    }).join(""),
    nondisjunction:i=>text(260,27,i?"Lỗi ở một tế bào khi giảm phân II":"Lỗi ở giảm phân I")+
      path("M260 36V47H131V62M260 47H389V62M131 62H67V76M131 62H195V76M389 62H325V76M389 62H453V76")+
      (i?[2,0,1,1]:[2,2,0,0]).map((n,j)=>{
        const x=[67,195,325,453][j];
        return rect(x-53,78,106,86,n===1?mint:peach)+rods(x,87,n,n===1?green:rust,6)+
          text(x,149,["n − 1","n","n + 1"][n],n===1?green:rust);
      }).join(""),
    auto:()=>[2,1,3].map((v,i)=>{
      const x=79+181*i;
      return rect(x-66,14,132,150,white)+text(x,40,["Giao tử 2n","Giao tử n","Hợp tử 3n"][i],ink,16)+
        rods(x,53,v,green)+rods(x,108,v,blue,6);
    }).join("")+text(170,99,"+",green,27)+arrow(335,90,31),
    allo:()=>flow([["AA × BB","14 và 18 NST"],["AB","7 + 9 = 16"],["AABB","2 × 16 = 32"]],["Hai loài","Con lai","Nhân đôi"],"Mỗi chữ A hoặc B biểu thị một bộ NST đơn bội"),
    dosage:()=>[0,1].map(i=>{
      const x=129+i*262;
      return rect(x-113,12,226,158,white)+text(x,38,i?"Mất đoạn 5p":"Cặp số 5",ink,17)+
        [0,1].map(j=>{const a=x-20+j*40;return rect(a-10,84,20,47,blue)+rect(a-10,i&&j?69:49,20,i&&j?14:34,i&&j?rust:blue)+
          (i&&j?`<rect x="${a-10}" y="48" width="20" height="17" rx="5" stroke="${rust}" stroke-dasharray="3 3" fill="${peach}"/>`:"");}).join("")+
        text(x,155,i?"Một chiếc ngắn hơn":"Hai chiếc nguyên vẹn",i?rust:green,15);
    }).join(""),
    wheat:()=>[["AA","14"],["AABB","28"],["AABBDD","42"]].map(([seq,v],i)=>{
      const x=88+i*172;
      return rect(x-73,6,146,145,white)+text(x,33,seq,ink,18)+[...seq].map((l,j)=>rect(x-(seq.length-1)*10+j*20-7,49,14,51,palette["ABD".indexOf(l)][1],7)).join("")+
        text(x,132,v+" NST",ink,17)+(i<2?arrow(x+76,78,20):"");
    }).join("")+text(260,175,"Mỗi vạch là một bộ 7 NST ở lúa mì",ink,16),
    variation:()=>flow([["Aa × Aa"],["A hoặc a","từ mỗi bên"],["AA, Aa, aa"]],["Bố mẹ","Giao tử","Đời con"],"Allele được truyền lại, tổ hợp allele có thể thay đổi"),
    radish:()=>flow([["2n = 18"],["18 ÷ 2 = 9"],["3 × 9 = 27"]],["Lưỡng bội","Một bộ n","Tam bội 3n"],"Thể ba có 18 + 1 = 19 NST"),
    sickle:()=>rect(12,12,496,160,white)+bloodCell(99,82,false)+bloodCell(420,82,true)+text(99,150,"Dạng đĩa lõm",ink,16)+text(420,150,"Dạng liềm",ink,16)+
      text(260,50,"Biến thể HBB",green,16)+down(260,62,22)+text(260,109,"HbS kết tập",rust,17)+text(260,130,"khi thiếu oxy",rust,15),
    pedigree:()=>text(34,48,"I")+text(34,132,"II")+path("M143 41H285M214 41V82H102V111M214 82H326V111",ink,2.5)+
      `<g stroke="${ink}" stroke-width="3" fill="white"><rect x="123" y="21" width="40" height="40"/><circle cx="285" cy="41" r="21"/><rect x="82" y="111" width="40" height="40"/><circle cx="326" cy="131" r="21" fill="${ink}"/></g>`+
      text(143,80,"1",ink,15)+text(285,80,"2",ink,15)+text(102,174,"1",ink,15)+text(326,174,"2",ink,15)+
      box(367,22,144,138,["Vuông • nam","Tròn • nữ","Tô đậm","có biểu hiện"],mint,green,15),
    punnett:i=>grid(["A","a"],["A","a"],["AA","Aa","Aa",i?"—":"aa"],["Không bệnh","Mang allele a","Mang allele a",i?"Đã loại":"Mắc bệnh"],[3]),
    karyo:()=>text(260,28,"Trích NST đồ 47,XX,+18",ink,18)+["17","18","19","20","21","22","XX"].map((l,i)=>{
      const x=43+i*72;
      return rect(x-32,45,64,112,i===1?peach:white)+rods(x,64,i===1?3:2,i===1?rust:blue,i<6?i*3:-8)+text(x,141,l,i===1?rust:ink);
    }).join(""),
    down:()=>[2,1,3].map((v,i)=>{
      const x=79+181*i;
      return rect(x-66,14,132,150,white)+text(x,40,["24 NST","23 NST","47 NST"][i],ink,16)+
        text(x,64,i===2?"Hợp tử":"Giao tử",ink,15)+rods(x,74,v,i===1?blue:rust)+text(x,143,v+" NST 21",ink,16);
    }).join("")+text(170,99,"+",green,27)+arrow(335,90,31),
    screen:()=>flow([["Ước tính","nguy cơ"],["Giải thích","kết quả"],["Kiểm tra","bất thường"]],["Sàng lọc","Tư vấn","Chẩn đoán"],"Xét nghiệm chẩn đoán tuỳ chỉ định và lựa chọn"),
    pku:()=>box(12,59,177,65,["Phenylalanine"],peach,rust,18)+arrow(198,92,124)+text(260,59,"Enzyme PAH",ink,16)+
      path("M250 79l20 26m0 -26l-20 26",rust,5)+box(333,59,174,65,["Tyrosine"],sky,blue,18)+text(260,160,"PAH giảm hoạt tính → phenylalanine tích luỹ",ink,16),
    therapy:()=>four([["Bổ sung","Tạo sản phẩm còn thiếu"],["Ức chế","Giảm sản phẩm có hại"],["Chỉnh sửa","Thay đổi DNA đích"],["Loại tế bào bệnh","Hỗ trợ hệ miễn dịch"]]),
    examples:()=>paired(["Võng mạc","Bổ sung RPE65","Hỗ trợ thị giác"],["Tế bào tạo máu","Tăng HbF","Giảm tạo hình liềm"],"Cùng là liệu pháp gene, khác đích tác động"),
    limits:()=>four([["Đúng đích","Tế bào nào nhận tác động?"],["An toàn","Có tác động ngoài ý muốn?"],["Lâu dài","Lợi ích duy trì bao lâu?"],["Đạo đức","Đồng thuận và công bằng"]]),
    linkedX:()=>grid(["Xᴴ từ bố","Y từ bố"],["Xᴴ từ mẹ","Xʰ từ mẹ"],["XᴴXᴴ","XᴴY","XᴴXʰ","XʰY"],["Con gái","Con trai","Con gái","Con trai mắc bệnh"],[3])
  };
  const variants={
    gametes:["AB/ab","Ab/aB","Ruồi đực AB/ab"], structure:["Mất","Lặp","Đảo","Chuyển"],
    nondisjunction:["Lần I","Lần II"], punnett:["Tất cả con","Chỉ con không bệnh"]
  };
  // Shared vector primitives for the illustrated revision bank.
  window.BIO12_INK = {green,blue,plum,rust,ink,mint,sky,peach,lilac,white,rect,path,text,arrow,down,box,palette,fly,rods,grid,bloodCell,figures};
  window.BIO12_DRAW = (topic,i=0)=>{
    const names=variants[topic.figure]||[];
    const title=topic.label+(names.length?" · "+names[i]:"");
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" viewBox="0 0 520 185" font-family="Arial, sans-serif">
      <title>${title}</title><desc>${topic.note.replace(/<[^>]*>/g,"")}</desc>
      ${rect(0,0,520,185,"#f0f7f3",0)}${figures[topic.figure](i)}</svg>`;
    return {svg,names,title};
  };
})();
