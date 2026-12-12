(() => {
  "use strict";
  const {g,b,p,r,k,h,w,R,P,arr,loop,pos,E,C,mark,rods,fly,down,chrom,glyph,roundCell,
    sprout,compare,caption,split,bands,edit,fork,counts,scale,F,add,art:A,back,teach}=window.BIO12_ART;
  const Q=(n,a,z)=>add("b12-mcq-"+String(n).padStart(2,"0"),a,z);
  const S=(n,a,z)=>add("b12-sa-0"+n,a,z);
  const sequence=(seq,tip)=>pos(260,72,bands(seq,"",1.26))+mark(260,130,tip,k,17);
  const example=(count,change=-1)=>counts(count,1,change);
  const several=(a,b1,c1,foot)=>loop(3,i=>{const [title,drawing,sub]=[a,b1,c1][i],x=90+i*170;
    return R(x-79,10,158,132,w,10)+mark(x,37,title,k,16)+pos(x,78,drawing)+mark(x,125,sub,[g,b,r][i],16);
  })+caption(foot);
  const rowOf=(val,other,memo)=>split(["Ban đầu",bands(val,"CD")],["Sau biến đổi",bands(other,"CD",.9)],memo);
  const karyotype=(data,focus=-1)=>loop(data.length,i=>{
    const [label,num]=data[i],x=260+(i-(data.length-1)/2)*Math.min(90,470/data.length);
    return R(x-38,12,76,120,focus===i?h:w)+rods(x,31,num,focus===i?r:b,i*3-7)+mark(x,113,label,k);
  });
  const aberration=(subject,formula)=>A(subject+" có 2n = 24",()=>split([subject,glyph(subject==="Cà chua"?"tomato":"plant",0,1)],[formula,glyph("question",0,0)],"Tìm số NST trong một tế bào sinh dưỡng"));
  function sets(type,foot){
    const number=type==="tri"?3:2;
    return loop(12,i=>{
      const x=29+42*i,change=type==="plus"&&i===5||type==="minus"&&i===5;
      const n=change?(type==="plus"?3:1):number;
      return R(x-20,13,40,121,change?h:w,4)+pos(x,42,rods(0,0,n,change?r:i%2?g:b,i%3*4-20),.78)+mark(x,118,i+1,k,15);
    })+caption(foot);
  }
  const twoRods=(a,b1,from="",to="")=>pos(0,-22,bands(a,from,.76))+pos(0,23,bands(b1,to,.76));
  const inversion=()=>edit("ABCDEFG•HI","ADCBEFG•HI","BCD","BCD thành DCB • vị trí tâm động giữ nguyên");
  const groupExchange=(worked=false)=>split(["Hai NST ban đầu",twoRods("ABCDE•FGH","MNOPQ•R",worked?"AB":"",worked?"MNO":"")],
    ["Hai NST sau biến đổi",twoRods("MNOCDE•FGH","ABPQ•R",worked?"MNO":"",worked?"AB":"")],
    worked?"AB và MNO đổi chỗ giữa hai NST không tương đồng":"Dấu chấm tròn biểu thị tâm động");
  const phy=(after)=>{
    const bar=(y,word,z,parts)=>mark(62,y+6,word,k,16)+parts.map(([color,length],i)=>R(106+parts.slice(0,i).reduce((a,v)=>a+v[1],0),y-11,length,22,color,5)).join("")+C(181,y,5,w);
    return bar(46,"NST 9",1,after?[[g,190],[b,160]]:[[g,190],[g,85]])+bar(103,"NST 22",1,after?[[b,114],[g,85]]:[[b,114],[b,160]])+
      (after?mark(398,109,"Philadelphia",r,17):"")+
      caption(after?"NST 22 biến đổi mang BCR::ABL1 • liên quan CML":"Hai màu phân biệt NST 9 và NST 22 • sơ đồ quy ước");
  };
  const oddEven=()=>split(["Bộ lẻ • 3n",pos(0,0,example([3,3,3]))],["Bộ chẵn • 4n",example([4,4,4])],"Ở 3n, mỗi nhóm có một chiếc lẻ khi ghép đôi");
  const mono=()=>split(["Trước khi tách",chrom(-43,0,g)+chrom(0,0,b)+chrom(43,0,p)],["Khi đã tách",loop(3,i=>rods(-80+i*15,-21,1,[g,b,p][i])+rods(50+i*15,-21,1,[g,b,p][i]))+arr(15,0,21)+pos(-15,0,arr(0,0,21),1,180)],"Kì sau có 23 NST đơn ở mỗi cực • cả tế bào có 46");
  const mural=()=>split(["Những tế bào khác",[-48,0,48].map(x=>roundCell(x,-10,.64)).join("")+mark(0,38,"2n")],["Nhánh phân bào lỗi",roundCell(-51,-10,.74,r)+roundCell(51,-10,.74,b)+mark(-51,38,"2n + 1",r)+mark(51,38,"2n − 1",b)],"Thể khảm có các dòng tế bào khác nhau trong cơ thể");
  const eyeBar=()=>split(["Mắt kiểu dại",E(0,0,40,36,"#ca4536",r)+loop(5,i=>loop(5,j=>C(-20+i*10,-20+j*10,3.6,"#fe9a77")))],
    ["Mắt Bar",E(0,0,17,36,"#ca4536",r)+loop(2,i=>loop(5,j=>C(-5+i*10,-20+j*10,3.6,"#fe9a77")))],"Minh họa mắt hẹp hơn, số mắt đơn giảm");
  const fourChanges=()=>loop(4,i=>{
    const x=130+i%2*260,y=45+Math.floor(i/2)*92;
    return R(x-121,y-38,242,80,w)+mark(x,y-10,["Mất","Lặp","Đảo","Chuyển"][i],k,16)+pos(x,y+16,bands(["ABEF","ABCDCDEF","ABDCEF","ABXYZ"][i],"CD",.87));
  });
  const flowering=()=>split(["Cùng loài • dạng 2n",sprout(.74)],["Ví dụ ở dạng 4n",sprout(1.08)],"Một số cơ quan sinh dưỡng có thể lớn hơn");
  const stems=()=>split(["NST ban đầu",bands("ABCDEF","C")],["Sau khi mất C",bands("ABDEF")],"Đoạn bị mất có thể mang gene chi phối tính trạng");
  Q(1,A("So sánh thứ tự các đoạn và số lượng NST",()=>split(["Trật tự các đoạn",bands("ABCDEF")],["Các nhóm NST",example([2,2,2,2])],"Đề hỏi dạng nào thuộc đột biến số lượng")),
    A("Lệch bội làm thay đổi số chiếc ở một hay một số cặp",F.mutation));
  Q(2,A("Kiểm tra số lần xuất hiện của từng chữ",()=>sequence("ABCDEF","Mỗi chữ biểu thị một gene trên NST ban đầu")),
    A("Đảo đoạn đơn giản giữ đủ các gene",()=>rowOf("ABCDEF","ABDCEF","CD quay ngược thành DC • vẫn có sáu gene")));
  Q(3,A("Theo dõi hai chromatid mang cùng thứ tự gene",()=>split(["Chromatid 1",bands("ABCDEF")],["Chromatid 2",bands("ABCDEF")],"Cơ chế nào có thể làm thay đổi cấu trúc NST?")),
    A("Trao đổi chéo không đều có thể tạo một mất và một lặp",()=>split(["Hai chromatid lệch nhau",pos(-20,-20,bands("ABCDEF","CD",.92))+pos(20,20,bands("ABCDEF","CD",.92))],
      ["Hai sản phẩm",twoRods("ABEF","ABCDCDEF","","CD")],"Một bên thiếu CD, bên kia có hai bản sao CD")));
  Q(4,A("Hai nhóm liên kết có thành phần gene khác nhau",()=>split(["NST thứ nhất",bands("ABCDEF")],["NST thứ hai",bands("MNXYZ")],"Xét trường hợp một nhóm nhận gene từ nhóm kia")),
    A("Chuyển đoạn đưa gene từ NST khác vào nhóm",()=>F.structure(3)));
  Q(5,A("Đối chiếu hai trật tự gene của đề",()=>edit("ABCDEFG•HI","ADCBEFG•HI","","Dấu chấm biểu thị tâm động")),
    A("Tô riêng ba gene có trật tự bị đảo ngược",inversion));
  Q(6,A("Lặp đoạn Bar ở ruồi giấm",()=>split(["Đối tượng",fly(0,0,.7,false,false)],["Một đoạn trên X",twoRods("ABCDEF","ABCDCDEF","CD","CD")],"Đoạn CD được vẽ tượng trưng cho vùng lặp")),
    A("So sánh diện tích mắt kép ở hai kiểu hình",eyeBar));
  Q(7,A("Hai NST trong chuyển đoạn tạo Philadelphia",()=>phy(false)),
    A("Hai đoạn đầu mút đã trao đổi cho nhau",()=>phy(true)));
  Q(8,A("Đọc cả hai NST trước và sau đột biến",()=>groupExchange()),
    A("Theo hai đoạn được tô màu cam",()=>groupExchange(true)));
  Q(9,A("Đối chiếu số NST với lượng DNA",()=>scale([["Trước",1,"20 NST"],["Sau",.95,"19 NST",b]],"Tổng lượng DNA của tế bào vẫn giữ nguyên")),
    A("Dung hợp bảo toàn vật chất trong mô hình của đề",()=>split(["Hai NST riêng biệt",pos(-63,0,bands("ABC"))+pos(63,0,bands("DEF","DEF"))],["Một NST sau dung hợp",bands("ABCDEF","DEF")],"Số chiếc giảm một, cả sáu đoạn vẫn còn")));
  Q(10,A("Gene C được xét trong chọn giống cây trồng",()=>split(["Cây trồng",glyph("plant",0,0)],["Vị trí đang xét",bands("ABCDEF","C")],"Mục tiêu là loại C và giữ các gene còn lại")),
    A("Mất đoạn nhỏ chứa gene không mong muốn",stems));
  Q(11,A("Ba đối tượng trong các phương án",()=>compare(["plant","Cây trồng"],["fly","Côn trùng"],["hen","Vật nuôi"])),
    A("Phân biệt hai ví dụ theo phạm vi kiến thức của bài",()=>split(["Ở cây trồng",twoRods("ABCDEF","ABDEF","C")],["Lặp và phân hoá",twoRods("ABCDEF","ABCDCDEF","CD","CD")],"Mất đoạn nhỏ và lặp đoạn có vai trò khác nhau")));
  Q(12,A("Đếm số chiếc trong từng nhóm NST",()=>several(["Mẫu I",counts([2,1,2],.9),"2 • 1 • 2"],["Mẫu II",counts([2,3,2],.9),"2 • 3 • 2"],["Mẫu III",counts([3,3,3],.9),"3 • 3 • 3"],"Loài ví dụ có 2n = 6")),
    A("Thể ba thay đổi một nhóm, tam bội tăng cả bộ",F.aneu));
  Q(13,A("Vị trí của cặp 21 trên NST đồ đối chiếu",()=>karyotype([["18",2],["19",2],["20",2],["21",2],["22",2]])+caption("Trích bộ NST thường của người không lệch bội")),
    A("Thể ba 21 tự do hình thành khi thụ tinh",F.down));
  Q(14,A("Các kiểu NST giới tính được nhắc đến trong bài",()=>several(["X",rods(0,-23,1,g),"45,X"],["XX",rods(0,-23,2,b),"46,XX"],["XXY",rods(-10,-23,2,b)+rods(19,-23,1,r,15),"47,XXY"],"Xét các thể điển hình theo đề")),
    A("Turner điển hình có một NST X",()=>split(["Turner • 45,X",chrom(0,-3,g)],["Klinefelter • 47,XXY",chrom(-40,0,b)+chrom(0,0,b)+chrom(40,0,r,.64)],"Hai kiểu điển hình tương ứng với nữ và nam")));
  Q(15,A("Nguyên phân một lần ở tế bào 2n = 14",()=>fork("14 NST kép",[["Cực 1","? NST"],["Cực 2","? NST"]],"Một cặp chromatid chị em không tách nhau")),
    A("Một bên nhận thừa đúng chiếc mà bên kia thiếu",()=>fork("28 NST đơn",[["14 − 1","13 NST"],["14 + 1","15 NST"]],"13 + 15 = 28 NST đơn sau khi tách")));
  Q(16,A("Sự cố chỉ xảy ra ở một nhóm tế bào soma",()=>split(["Nhánh I",roundCell(-31,0,.78)+roundCell(31,0,.78)],["Nhánh II",glyph("spindle",0,0)],"Chỉ nhánh II gặp lỗi khi nguyên phân")),
    A("Cùng một cơ thể có thể có cả tế bào 2n và tế bào lệch bội",mural));
  Q(17,A("Xét riêng hai trường hợp bố hoặc mẹ gặp sự cố",()=>split(["Mẹ • XX",chrom(-24,0,g)+chrom(24,0,g)],["Bố • XY",chrom(-25,0,b)+chrom(25,0,b,.65)],"Chỉ ghép một giao tử bất thường với một giao tử thường")),
    A("O chỉ giao tử không mang NST giới tính",()=>fork("Lỗi lần I",[["Mẹ XX, O","XXX, XXY, XO, YO"],["Bố XY, O","XXY, XO"]],"Không tạo XX • YO không phát triển được")));
  Q(18,A("Quan sát bộ máy phân bào bình thường",()=>split(["Tế bào đang phân chia",glyph("spindle",0,0)],["NST đã nhân đôi",glyph("pair",0,0)],"Bộ phận nào giúp NST di chuyển về hai cực?")),
    A("Thoi phân bào bị cản trở làm rối loạn sự phân li",()=>split(["Có thoi phân bào",glyph("spindle",0,0)],["Vi ống bị ảnh hưởng",glyph("noSpindle",0,0)],"Bộ NST có thể tăng gấp đôi sau phân bào lỗi")));
  Q(19,A("So sánh ba bộ NST ở thực vật",()=>several(["Lưỡng bội",counts([2,2,2],.9),"2n"],["Tam bội",counts([3,3,3],.9),"3n"],["Tứ bội",counts([4,4,4],.9),"4n"],"Xét khả năng phân li đều khi giảm phân")),
    A("Đa bội chẵn có thể tạo giao tử cân bằng",oddEven));
  Q(20,A("Mỗi chữ chỉ một bộ đơn bội của một loài",()=>split(["Loài A • AA",rods(0,-23,2,g)],["Loài B • BB",rods(0,-23,2,b)],"Theo dõi con lai sau khi nhân đôi bộ NST")),
    A("Dị đa bội có các bộ NST của cả hai loài",F.allo));
  add("b12-tf-01",A("Quan sát đoạn CD trên hai trình tự",()=>rowOf("ABCDEF","ABDCEF","Xét một đảo đoạn đơn giản")),
    A("Một điểm đứt bên trong gene có thể làm gene mất chức năng",()=>pos(260,60,bands("ABCDEF","C",1.3))+P("M241 12v75",r,3)+down(241,91,19)+mark(241,136,"Điểm đứt trong C",r)+caption("Vị trí điểm đứt ảnh hưởng đến hậu quả")),
    A("So chiều dài trước và sau khi đảo",()=>F.structure(2)),
    A("Đảo đoạn có thể gặp ở thực vật và động vật",()=>compare(["plant","Thực vật"],[()=>twoRods("ABCD","ACBD","BC","BC"),"Đảo BC"],["fly","Động vật"])),
    A("Các nhóm khác trật tự gene có thể dần phân hoá",()=>split(["Quần thể 1",bands("ABCDEF","BC")],["Quần thể 2",bands("ACBDEF","BC")],"Giảm tái tổ hợp trong vùng đảo có thể góp phần phân hoá")));
  add("b12-tf-02",A("Mỗi vạch tượng trưng một bộ NST cơ bản",()=>several(["AAA",rods(0,-20,3,g),"3n"],["AAAA",rods(0,-20,4,g),"4n"],["AAAAAA",rods(0,-20,6,g),"6n"],"Ba thể đa bội có cùng nguồn gốc bộ NST")),
    A("Bộ lẻ thường khó phân li cân bằng",oddEven),
    A("So sánh kích thước cơ quan sinh dưỡng ở một số cây",flowering),
    A("Tự đa bội và dị đa bội có nguồn bộ NST khác nhau",()=>split(["Tự đa bội • AAAA",rods(0,-24,4,g)],["Dị đa bội • AABB",rods(-19,-24,2,g)+rods(19,-24,2,b)],"Mỗi vạch là một bộ cơ bản, mỗi màu là một nguồn")),
    A("Giao tử cân bằng thường nhận một nửa số bộ",()=>fork("Giảm phân",[["4n","Giao tử 2n"],["6n","Giao tử 3n"]],"Không phải mọi giao tử đều có 2n")));
  S(1,A("So sánh thành phần gene với dãy ban đầu",()=>sequence("ABCDEF","Mỗi chữ chỉ xuất hiện một lần trong dãy gốc")),
    A("Hai cách đổi vị trí mà vẫn giữ đủ sáu gene",()=>split(["Đảo CD",twoRods("ABCDEF","ABDCEF","CD","CD")],["Chuyển CD nội NST",twoRods("ABCDEF","ABEFCD","CD","CD")],"Cả hai dãy mới đều có đúng một bản sao mỗi gene")));
  S(2,A("Một nhiễm sắc thể trước khi biến đổi",()=>sequence("ABCDEFG•H","Tập trung vào các biến đổi ở cấp độ đoạn NST")),
    A("Bốn dạng cấu trúc với dãy ban đầu ABCDEF",fourChanges));
  S(3,aberration("Cà chua","Thể ba"),A("Chỉ cặp số 6 trong ví dụ có thêm một chiếc",()=>sets("plus","2n + 1 = 24 + 1 = 25 NST")));
  S(4,aberration("Thực vật","Thể tam bội"),A("Cả 12 nhóm đều có ba chiếc",()=>sets("tri","3n = 3 × 12 = 36 NST")));
  S(5,A("Mười hai cặp NST ở cà độc dược",()=>sets("normal","Chỉ một cặp bị mất một NST trong mỗi trường hợp")),
    A("Ví dụ mất một NST ở cặp số 6",()=>sets("minus","Có 12 cách chọn cặp bị thiếu một chiếc")));
  S(6,A("Đếm trong cả tế bào trước khi chia tế bào chất",()=>split(["Loài gốc • 2n = 24",glyph("cell",0,0)],["Thể một • kì sau",E(0,0,76,36,w,b)+mark(-44,7,"?",g,25)+mark(44,7,"?",g,25)],"Cộng số NST đang đi về cả hai cực")),
    A("Minh họa sự tách chromatid ở một số NST",mono));
  teach("b12-s1",...["Mất đoạn CD","Lặp thêm một bản CD","Đảo CD thành DC","Chuyển đoạn tương hỗ"].map((a,i)=>A(a,()=>F.structure(i))));
  teach("b12-s2",A("Mất một phần cánh ngắn trên một NST số 5",F.dosage),back("b12-mcq-07"),back("b12-mcq-08"));
  teach("b12-s3",A("Lỗi lần I tạo bốn sản phẩm bất thường",()=>F.nondisjunction(0)),
    A("Lỗi lần II ở một tế bào con để lại hai sản phẩm bình thường",()=>F.nondisjunction(1)),
    A("Hai kết quả khi thụ tinh với giao tử bình thường",()=>fork("Giao tử n",[["＋ (n + 1)","Thể ba • 2n + 1"],["＋ (n − 1)","Thể một • 2n − 1"]],"Sai lệch trong nguyên phân sau đó có thể gây thể khảm")),
    A("Trích hai nhóm NST minh hoạ cho các thể ba",()=>split(["Edwards • 47 NST",rods(-39,-26,3,r)+rods(43,-24,2,g,10)+mark(-39,37,"18",r)+mark(43,37,"21")],
      ["Down • 47 NST",rods(-39,-26,2,g)+rods(43,-24,3,r,10)+mark(-39,37,"18")+mark(43,37,"21",r)],"Cùng số lượng, khác nhóm thừa một chiếc")));
  teach("b12-s4",A("Hai giao tử cùng loài kết hợp tạo 3n",F.auto),back("b12-mcq-20"),back("b12-mcq-19"),A("Thể ba và tam bội ở củ cải",F.radish));
  teach("b12-s5",A("Bản sao gene có thể tích luỹ biến đổi mới",()=>edit("ABCDEF","ABCCDEF","C","Một bản sao có thể duy trì chức năng ban đầu")),
    A("So sánh các cá thể có và không mất đoạn C",stems),A("Các bộ cơ bản ở lúa mì",F.wheat),A("Tổ hợp mới từ các allele bố mẹ",F.variation));

  // Hình giải cho câu tự kiểm tra theo video.
  Object.assign(window.BIO12_ART.quick, {
    mutation:A("BCD đảo ngược thành DCB",()=>edit("ABCDE","ADCBE","BCD","Số đoạn vẫn bằng năm, chỉ thay đổi thứ tự")),
    structure:A("Hai NST không tương đồng trao đổi đoạn",()=>F.structure(3)),
    aneu:A("Nhóm thứ ba thừa một NST, tổng bằng 2n + 1 = 9",()=>karyotype([["1",2],["2",2],["3",3],["4",2]],2)),
    nondisjunction:A("Hai giao tử n xuất phát từ nhánh phân chia bình thường",()=>F.nondisjunction(1)),
    auto:A("Giảm phân bình thường giảm số bộ NST đi một nửa",()=>split(["Tế bào 4n",example([4,4,4])],["Giao tử 2n",example([2,2,2])],"Ví dụ minh họa với ba loại NST • mỗi loại có một màu")),
    allo:A("Mỗi bộ của con lai được nhân đôi",F.allo),
    dosage:A("Kí hiệu 5p− chỉ mất một phần cánh ngắn NST 5",F.dosage),
    wheat:A("So hai đoạn mất để tìm phần chung",()=>split(["Mất BC",bands("ABCDE","BC")],["Mất CD",bands("ABCDE","CD")],"Phần màu cam bị mất • vị trí C chung cho cả hai")),
    variation:A("Các allele của bố mẹ tạo nên những tổ hợp khác nhau",F.variation),
    radish:A("Mỗi NST kép có hai chromatid chị em",()=>several(["Loài gốc",rods(0,-20,2,b),"2n = 18"],["Thể một",rods(0,-20,1,g),"18 − 1 = 17"],["Kì giữa",chrom(0,0,p,.62),"17 × 2 = 34"],"Minh họa một cặp NST và chiếc còn lại ở thể một"))
  });
})();
