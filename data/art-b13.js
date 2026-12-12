(() => {
  "use strict";
  const {g,b,p,r,k,m,s,h,w,R,P,T,arr,loop,pos,C,mark,rods,down,chrom,glyph,
    roundCell,cluster,person,family,eye,route,compare,caption,split,bands,fork,square,blankSquare,F,add,art:A,teach}=window.BIO12_ART;
  const section=prefix=>(n,a,z)=>add(prefix+String(n).padStart(2,"0"),a,z);
  const Q=section("b13-mcq-"),S=section("b13-sa-"),I=section("b13-extra-i-ii-mcq-"),III=section("b13-extra-iii-iv-mcq-");
  const unfilled=()=>blankSquare(["A","a"],["A","a"]);
  const recessive=(selected=[3])=>square(["A","a"],["A","a"],["AA","Aa","Aa","aa"],["Không mang a","Mang allele a","Mang allele a","Mắc bệnh"],selected);
  const carrier=()=>square(["A","a"],["A","a"],["AA","Aa","Aa","—"],["1 phần","1 phần","1 phần","Loại ô aa"],[3]);
  const chromX=(paternal=true,selected=[2,3])=>square([paternal?"Xᵃ • bố":"Xᴬ • bố","Y • bố"],["Xᴬ • mẹ","Xᵃ • mẹ"],
    [paternal?"XᴬXᵃ":"XᴬXᴬ","XᴬY",paternal?"XᵃXᵃ":"XᴬXᵃ","XᵃY"],
    ["Gái không bệnh","Trai không bệnh",paternal?"Gái mắc bệnh":"Gái không bệnh","Trai mắc bệnh"],selected);
  const targetChild=(txt1,txt2,txt3,foot)=>loop(3,i=>{
    const x=88+i*172,[a,sex,affected]=[txt1,txt2,txt3][i];
    return R(x-75,13,150,124,w)+person(x,62,sex,affected,1.63)+mark(x,118,a,k,17);
  })+caption(foot);
  const familyGene=()=>split(["Bố mẹ và con",family(0,0,0,1)],["Với tính trạng khác",family(0,1,1,0)],"So sánh điểm giống và khác giữa các thế hệ");
  const key=()=>compare([()=>person(0,0,false,false,1.55),"Nam","Không mắc"],[()=>person(0,0,true,false,1.55),"Nữ","Không mắc"],[()=>person(0,0,false,true,1.55),"Nam","Mắc bệnh"],[()=>person(0,0,true,true,1.55),"Nữ","Mắc bệnh"]);
  const xToChild=()=>fork("Bố • XY",[["X","Con gái • XX"],["Y","Con trai • XY"]],"Mẹ truyền một NST X cho mỗi người con");
  const xPairs=()=>compare([()=>chrom(0,1,g),"45,X","Turner"],[()=>chrom(-35,0,b,.8)+chrom(0,0,b,.8)+chrom(35,0,r,.53),"47,XXY","Klinefelter"],
    [()=>chrom(-35,0,b,.8)+chrom(0,0,b,.8)+chrom(35,0,b,.8),"47,XXX","Ba X"]);
  const karyo=(plus=-1)=>loop(23,i=>{
    const row=i<12?0:1, idx=i+1,x=28+(i%12)*42+(row?21:0),y=6+row*89;
    const n=idx===plus?3:2;
    const o=idx===23?-3:idx===21?16:Math.floor(i*.68);
    return R(x-19,y,38,84,n===3?h:w,5)+pos(x,y+11,rods(0,0,n,n===3?r:b,o-8),.84)+mark(x,y+73,idx===23?"XX":idx,idx===plus?r:k,15);
  });
  const transloc=(marked)=>split(["Cặp 14",rods(-30,-30,1,g,-10)+rods(30,-30,1,g,-10)+R(25,18,10,18,marked?r:p,4)],
    ["Cặp 21",rods(-13,-11,1,r,14)+rods(13,-11,1,r,14)],marked?"Hai NST 21 tự do và một phần 21 gắn với NST 14":"46 NST • đoạn dài thêm trên NST 14 từ đâu?");
  const levels=()=>compare(["cell","Tế bào"],["single","NST"],["dna","DNA"],["protein","Protein"]);
  const molecule=()=>route(["variant","Gene","Có biến thể"],["mutant","Protein","Đổi chức năng"],["cell","Tế bào","Đổi hoạt động"]);
  const consult=()=>route(["pedigree","Dòng họ","Tiền sử"],["report","Đánh giá","Nguy cơ"],["chat","Tư vấn","Các lựa chọn"]);
  const synthesis=()=>split(["Kiểu gene",glyph("dna",0,0)],["Môi trường",glyph("food",0,0)],"Hai yếu tố cùng góp phần hình thành kiểu hình");
  const care=()=>route(["lens","Hiểu cơ chế"],["report","Đánh giá"],["health","Ứng dụng y học"]);
  const compareTest=()=>split(["NST đồ",glyph("chart",0,0)],["Phân tử",glyph("variant",0,0)],"Đếm và quan sát NST • tìm thay đổi nhỏ trong DNA");
  const pku=()=>route(["variant","Gene PAH","Biến thể"],["mutant","Enzyme","Hoạt tính giảm"],["report","Hệ quả","Phe tích luỹ"]);
  const mat=()=>P("M141 35H355M248 35V83H140V117M248 83H356V117",k)+person(141,35,false,false,1.22)+person(355,35,true,false,1.22)+
    person(140,124,false,false,1.2)+person(356,124,true,false,1.2)+glyph("mito",355,35,.25)+glyph("mito",140,124,.22)+glyph("mito",356,124,.22)+
    P("M331 47q-74 2 -126 55M379 48q21 22 0 57",r,2.5)+mark(84,41,"Bố")+mark(414,41,"Mẹ")+caption("DNA ti thể ở con thường có nguồn gốc từ mẹ");
  function cousins(){
    return P("M68 38H245M245 38H413M68 38V73M245 38V73M413 38V73M245 73H157M201 73V111H132V135M201 111H269V135M201 111V135M413 73H479M446 73V135",k,2)+
      T(245,23,"Ba anh chị em bên ngoại",k,16)+person(68,73,0,1,.93)+mark(68,108,"Cậu",k,15)+
      person(245,73,1,0)+person(157,73)+mark(119,78,"Bố",k,15)+mark(282,78,"Mẹ",k,15)+
      person(413,73,1,0)+person(479,73)+mark(479,78,"?",k,14)+mark(378,78,"Dì",k,15)+person(132,135,1,0,.84)+person(201,135,0,0,.84)+person(269,135,0,1,.84)+
      person(446,135,0,1,.84)+mark(132,172,"Chị",k,15)+mark(201,172,"Anh",k,15)+mark(269,172,"Bé",k,15)+mark(446,172,"Anh họ",k,15);
  }
  const dose=(target)=>loop(3,i=>{
    const x=88+172*i;
    return R(x-78,11,156,130,w)+rods(x,35,i===target?3:2,i===target?r:b,(i+1)*4)+mark(x,110,"NST "+[13,18,21][i],k,17);
  })+caption(target===2?"Ba NST ở nhóm 21 • Down thể ba điển hình":"So sánh ba nhóm ở bộ NST đối chiếu");
  Q(1,A("Từ cá thể đến dòng họ",()=>compare(["patient","Cá thể"],["kin","Dòng họ"],["dna","Vật chất di truyền"])),
    A("Di truyền học người nghiên cứu di truyền và biến dị",familyGene));
  Q(2,A("Xác định phạm vi của di truyền y học",()=>compare(["health","Y học"],["dna","Di truyền"],["question","Ứng dụng nào?"])),
    A("Từ cơ chế bệnh đến chẩn đoán và điều trị",care));
  Q(3,A("Một số kí hiệu dùng trong phả hệ",key),
    A("Đọc từ thế hệ I xuống thế hệ II trong cùng gia đình",F.pedigree));
  Q(4,A("Phân biệt các cấp độ quan sát",levels),
    A("NST đồ minh họa 22 cặp NST thường và XX",()=>karyo()));
  Q(5,A("Cân nhắc mục đích sử dụng thông tin di truyền",()=>compare(["dna","Dữ liệu gene"],["health","Sức khoẻ"],["balance","Đạo đức"])),
    A("Ứng dụng vào đánh giá nguy cơ và tư vấn",consult));
  Q(6,A("Giới hạn của việc quan sát NST",()=>split(["Một tế bào",glyph("cell",0,0)],["Bộ NST nhìn được",glyph("chart",0,0)],"Đặc điểm nào thể hiện trên NST đồ?")),
    A("NST đồ phát hiện biến đổi NST, không xác định nhiễm HIV",()=>compare(["triple","Thể ba 21","Down"],[()=>chrom(0,0,g),"Một NST X","Turner"],[()=>chrom(-34,0,b,.85)+chrom(0,0,b,.85)+chrom(34,0,b,.55),"Hai X và Y","Klinefelter"])));
  Q(7,A("Bộ đối chiếu có hai chiếc ở mỗi cặp",()=>dose(-1)),
    A("Nhận diện cặp mang thêm một chiếc",()=>dose(2)));
  Q(8,A("Trích hai cặp NST ở người có 46 chiếc",()=>transloc(false)),
    A("Ba bản sao vật chất ở nhánh dài NST 21",()=>transloc(true)));
  Q(9,A("Trích nhóm NST giới tính theo đề",()=>split(["Số NST thường",mark(0,9,"44",k,31)],["Ba chiếc giống nhau",chrom(-47,0,b)+chrom(0,0,b)+chrom(47,0,b)],"Tổng số NST trong tế bào là 47")),
    A("Đối chiếu 47,XXX với các kiểu NST giới tính khác",xPairs));
  Q(10,A("Xác định cấp độ phát sinh và cấp độ biểu hiện",()=>compare(["variant","DNA"],["chart","NST đồ"],["protein","Protein"])),
    A("Bệnh di truyền phân tử có thể xuất phát từ biến thể gene",molecule));
  Q(11,A("Hai amino acid trong câu hỏi PKU",()=>split(["Phenylalanine",C(0,0,32,m,g)+mark(0,6,"Phe",g,20)],["Tyrosine",C(0,0,32,s,b)+mark(0,6,"Tyr",b,20)],"So sánh hai chất trong chuyển hoá ở người")),
    A("Khi PAH hoạt động kém, phenylalanine có thể tích luỹ",F.pku));
  Q(12,A("So sánh hai dạng hồng cầu trong đề",()=>split(["Đĩa lõm hai mặt",glyph("blood",0,0)],["Dạng lưỡi liềm",glyph("sickle",0,0)],"Đề cho biết một amino acid của chuỗi β đã thay đổi")),
    A("Từ biến thể của HBB đến hình dạng hồng cầu",F.sickle));
  Q(13,A("Tế bào có tín hiệu tăng sinh quá mức",()=>route(["cell","Một tế bào"],["few","Phân bào"],["many","Tăng sinh"])),
    A("Một bản sao hoạt hoá có thể làm thay đổi tế bào soma",()=>route(["variant","Một allele","Tăng hoạt tính"],["many","Tăng sinh","Trong mô"],["kin","Thế hệ con","Không qua giao tử"])));
  Q(14,A("So sánh tế bào ban đầu với dòng tế bào tăng sinh",()=>split(["Ban đầu",roundCell()],["Về sau",cluster()],"Đánh giá từng nhận định về nguồn gốc và diễn biến")),
    A("Đột biến có thể xuất hiện trong quá trình phân chia tế bào soma",()=>route(["cell","Tế bào soma"],["variant","Biến đổi DNA"],["many","Một dòng tế bào"])));
  Q(15,A("Vị trí của DNA ti thể trong tế bào",()=>split(["Ti thể",glyph("mito",0,0)],["Ví dụ ở mắt",glyph("eye",0,0)],"Bệnh thần kinh thị giác Leber trong câu hỏi")),
    A("Con có thể nhận biến thể từ mẹ mà không biểu hiện bệnh",mat));
  Q(16,A("Xét đồng thời hai locus thuộc hai nhóm khác nhau",()=>split(["Bạch tạng",chrom(-30,0,b)+chrom(30,0,b)],["Mù màu",chrom(-28,0,g)+chrom(28,0,p,.62)],"A/a ở NST thường • B/b trên X")),
    A("Đời con từ mẹ aa XᴮXᴮ và bố AA XᵇY",()=>fork("100% Aa",[["Gái","XᴮXᵇ"],["Trai","XᴮY"]],"Mọi người con đều có A và ít nhất một Xᴮ")));
  Q(17,A("Đặt giao tử bố ở cột và giao tử mẹ ở hàng",()=>blankSquare(["Xᵃ • bố","Y • bố"],["Xᴬ • mẹ","Xᵃ • mẹ"])),
    A("Bốn tổ hợp có xác suất bằng nhau",()=>chromX()));
  Q(18,A("Đối chiếu biểu hiện của hai người con trai",()=>split(["Con thứ nhất",person(0,-9,false,true,1.2)+mark(0,37,"Chỉ mù màu",k)],["Con thứ hai",person(0,-9,false,true,1.2)+mark(0,37,"Chỉ máu khó đông",k)],"Cả hai bố mẹ đều không biểu hiện bệnh")),
    A("Giả sử không có hoán vị giữa hai locus",()=>fork("X từ mẹ",[["Xᵐᴴ","Con trai XᵐᴴY"],["Xᴹʰ","Con trai XᴹʰY"]],"Bố cho Y • mẹ có hai tổ hợp mH và Mh")));
  Q(19,A("Các trường hợp mắc bệnh trong gia đình hai bên",()=>split(["Bên vợ",person(-44,-14,0,1)+person(44,-14,1,1)+mark(-44,23,"Ông ngoại",k,15)+mark(44,23,"Mẹ",k,15)],
    ["Bên chồng",person(-44,-14,0,1)+person(44,-14,1,1)+mark(-44,23,"Ông nội",k,15)+mark(44,23,"Mẹ",k,15)],"Ông ngoại vợ mù màu • ba người còn lại bạch tạng")),
    A("Giữ nguyên kiểu gene người vợ qua hai lần sinh",()=>fork("Kiểu gene vợ",[["½ XᴰXᴰ","½ × (¾)² = 9/32"],["½ XᴰXᵈ","½ × (9/16)² = 81/512"]],"Cộng hai nhánh được 225/512")));
  Q(20,A("Tách phép lai trên ba cặp NST thường",()=>compare([()=>chrom(-25,0,g)+chrom(25,0,b),"Aa × Aa","Con A–"],[()=>chrom(-25,0,g)+chrom(25,0,b),"Bb × Bb","Con B–"],[()=>chrom(-25,0,g)+chrom(25,0,b),"dd × Dd","Con D–"])),
    A("Riêng locus D đã loại khả năng đồng hợp cả ba cặp",()=>fork("dd × Dd",[["D từ Dd","Dd • biểu hiện trội"],["d từ Dd","dd • biểu hiện lặn"]],"Con trội về D bắt buộc có kiểu gene Dd")));
  add("b13-tf-01",A("Cơ chế chuyển hoá trong dữ kiện PKU",F.pku),
    A("Nguyên nhân ở cấp độ gene",pku),
    A("Tách kiểu gene khỏi biểu hiện của bệnh",()=>split(["Trước điều trị",glyph("variant",0,0)],["Sau dùng kháng sinh",glyph("variant",0,0)],"Biến thể ở PAH vẫn còn")),
    A("Kiểm soát biểu hiện PKU theo hướng dẫn chuyên môn",()=>route(["report","Sàng lọc","Xác nhận bệnh"],["food","Dinh dưỡng","Kiểm soát Phe"],["health","Mục tiêu","Giảm tích luỹ"])),
    A("NST đồ không phân giải được một thay đổi nhỏ của gene",compareTest));
  add("b13-tf-02",A("Họ ngoại của cậu bé, tô đậm ba người biểu hiện bệnh",cousins),
    A("Hai bố mẹ không biểu hiện và con mắc bệnh gợi ý tính lặn",()=>split(["Bố mẹ",glyph("twins",0,0)],["Người con mắc bệnh",person(0,0,false,true,1.5)],"Xét mô hình một gene, không phát sinh đột biến mới")),
    A("Giả thuyết di truyền lặn liên kết X phù hợp với nhánh ngoại",()=>fork("Mẹ XᴬXᵃ",[["Xᴬ","Trai XᴬY"],["Xᵃ","Trai XᵃY"]],"Phả hệ ít người chưa chứng minh duy nhất một quy luật")),
    A("Bố truyền Y cho con trai trong mô hình này",xToChild),
    A("Một trong bốn ô là con trai mắc bệnh nếu gene lặn trên X",()=>chromX(false,[3])));
  S(1,A("Xét lần lượt năm trường hợp đánh số trong đề",()=>split(["Nam",person(0,0,false,false,1.48)],["Nữ",person(0,0,true,false,1.48)],"Những bệnh nào có xác suất tương đương ở hai giới?")),
    A("Phân loại theo vị trí gene trong mô hình của đề",()=>split(["NST thường",chrom(-24,-10,g,.82)+chrom(24,-10,g,.82)+mark(0,39,"(2)   (3)   (4)")],["Liên kết X",chrom(-24,-10,b,.82)+chrom(24,-10,p,.5)+mark(0,39,"(1)   (5)",b)],"Có ba trường hợp do gene trên NST thường")));
  S(2,A("Xác định kiểu gene con của cặp Aa × Aa",unfilled),
    A("Ghép điều kiện giới tính và kiểu hình",()=>fork("Con gái • ½",[["¾ A–","½ × ¾ = ⅜"],["¼ aa","½ × ¼ = ⅛"]],"Nhánh A– cho kết quả 37,5%")));
  S(3,A("Ba người đã biết kiểu hình trong gia đình",()=>targetChild(["Bố",0,1],["Mẹ",1,0],["Con trai",0,1],"Tô đậm người mù màu • lần sinh thứ hai chưa biết giới tính")),
    A("Tìm ô vừa là con gái vừa có hai Xᵃ",()=>chromX(true,[2])));
  S(4,A("Mẹ mang allele lặn và bố không mắc bệnh",()=>blankSquare(["Xᴴ • bố","Y • bố"],["Xᴴ • mẹ","Xʰ • mẹ"])),
    A("Con trai mắc bệnh phải nhận Xʰ từ mẹ và Y từ bố",F.linkedX));
  S(5,A("Đối chiếu các phát biểu ở ba cấp độ",()=>compare(["dna","Gene PAH"],["protein","Enzyme"],["food","Dinh dưỡng"])),
    A("Giảm biểu hiện bệnh không làm đổi kiểu gene",()=>split(["Các ý (1), (3), (4)",glyph("report",0,0)],["Điểm sai của ý (2)",glyph("variant",0,0)],"Điều chỉnh chế độ ăn không loại bỏ biến thể PAH")));
  S(6,A("Ba lần sinh thêm, không tính người con đầu lòng",()=>targetChild(["Trai",0,0],["Trai",0,0],["Gái",1,1],"Một thứ tự ví dụ • tô đậm người mắc bệnh")),
    A("Ba vị trí có thể có của người con gái mắc bệnh",()=>loop(3,j=>{
      const x=j*170+90;
      return R(x-77,14,154,122,w)+mark(x,43,"Thứ tự "+(j+1),k)+loop(3,i=>person(x+(i-1)*42,87,i===j,i===j));
    })+caption("3 × (3/8)² × 1/8 = 27/512 ≈ 0,05")));

  // Hai bộ bài tập bổ sung. Ba đề đã có SVG gốc, giữ chúng làm dữ kiện.
  const who=()=>split(["Kí hiệu 1",person(0,0,true,true,1.72,"#121b1d")],["Kí hiệu 2",person(0,0,false,false,1.72,"#121b1d")],"Đọc riêng hình dạng và phần tô màu");
  const generations=()=>P("M207 26H309M258 26V51H119V85M258 51H389V85M389 85H457M423 85V118H338V151M423 118H465V151",k,2)+
    person(207,26)+person(309,26,true)+person(119,85,false,true)+person(389,85,true)+person(457,85)+person(338,151,false,true)+person(465,151,true)+
    mark(28,32,"I")+mark(28,90,"II")+mark(28,157,"III")+mark(137,154,"Người chỉ điểm",r)+arr(215,149,95,r);
  const limited=()=>split(["Gia đình thứ nhất",family(0,0,1,0)],["Gia đình thứ hai",family(0,0,0,1)],"Đối chiếu thêm gia đình để kiểm tra giả thuyết");
  const observation=()=>route(["cell","Tế bào","Có nhân"],["spindle","Kì giữa","NST co xoắn"],["chart","NST đồ","Ghép cặp"]);
  const LDL=(abnormal=false)=>P("M-89 16H89M-89 24H89",g,3)+loop(3,i=>{
    const x=i*54-54;
    return (!abnormal||i===0?P(`M${x-12} -6v15h24V-6M${x} 10v25`,b,4):"")+C(x,abnormal&&i>0?-25:-3,8,"#dc833b",r);
  });
  const diagnostic=()=>split(["Thay đổi số lượng",rods(0,-29,3,r)+mark(0,35,"Ba NST 21",k,16)],["Thay đổi cấu trúc",pos(0,-26,bands("ABXYZ","XYZ"))+pos(0,9,bands("MNCDE","CDE"))+mark(0,40,"Chuyển đoạn",k,16)],"Có thể quan sát nếu biến đổi đủ lớn");
  const retinal=()=>route(["gene","RPE65","Bản sao hoạt động"],["eye","Võng mạc","Tế bào đích"],["health","Chức năng","Có thể cải thiện"]);
  const therapy=()=>split(["Ex vivo",glyph("cell",-49,0,.8)+arr(-11,0,22)+glyph("patient",53,0,.86)],["In vivo",glyph("patient",0,0,.93)+C(0,13,7,r)],"Ngoài cơ thể rồi đưa trở lại • trực tiếp trong cơ thể");
  const shared=()=>P("M260 42V68H102V92M260 68H418V92",k)+mark(260,26,"Tổ tiên chung",k,18)+
    C(260,44,9,h,r)+glyph("kin",102,118,.68)+glyph("kin",418,118,.68)+mark(260,111,"Hai nhánh",k)+mark(260,133,"trong dòng họ",k);
  const prenatal=()=>route(["tube","Dịch ối","Có tế bào thai"],["cell","Tế bào","Chứa bộ NST"],["chart","NST đồ","Đếm và đối chiếu"]);
  const early=()=>P("M54 92H468",b,4)+loop(7,i=>P(`M${65+65*i} 85v14`,k,2)+mark(65+65*i,121,10+i,k,16))+
    R(128,58,134,17,g,8)+mark(195,38,"Gai nhau • tuần 11–13")+C(455,67,9,r)+mark(405,38,"Ối • tuần 16",r)+caption("Mốc tuổi thai minh họa trong đề");
  const limit=()=>compare(["target","Đúng đích"],["time","Đúng lúc"],["report","Đủ sản phẩm"]);
  const mature=()=>split(["Hồng cầu trưởng thành",glyph("blood",0,0,.78)],["Bạch cầu có nhân",glyph("white",0,0,.88)],"Hồng cầu trưởng thành ở người không còn nhân");
  I(1,A("Nhận biết ngành học từ mục tiêu nghiên cứu",()=>compare(["variant","Cơ chế"],["pedigree","Di truyền"],["health","Điều trị"])),
    A("Ứng dụng kiến thức di truyền trong y học",care));
  I(2,A("Hai phạm vi kiến thức cần phân biệt",()=>split(["Di truyền học người",glyph("kin",0,0)],["Di truyền y học",glyph("health",0,0)],"Nghiên cứu và ứng dụng có quan hệ như thế nào?")),
    A("Nghiên cứu cơ bản có thể dẫn tới ứng dụng",()=>route(["pedigree","Gia đình","Dữ liệu"],["dna","Di truyền","Quy luật"],["chat","Tư vấn","Ứng dụng"])));
  I(3,A("So sánh các đối tượng nghiên cứu di truyền",()=>compare(["fly","Ruồi giấm"],["plant","Thực vật"],["kin","Gia đình"])),
    A("Ba giới hạn khi nghiên cứu di truyền người",()=>compare(["time","Thế hệ dài"],["kin","Ít con"],["balance","Đạo đức"])));
  I(4,A("Hai kí hiệu đúng như câu hỏi",who),A("Hình dạng chỉ giới tính, tô đậm chỉ người mắc bệnh",key));
  I(5,A("Tìm điểm bắt đầu khi thu thập dữ kiện",()=>split(["Dòng họ",glyph("pedigree",0,0)],["Từ ai?",glyph("question",0,0)],"Xác định đối tượng được chú ý đầu tiên")),
    A("Mũi tên chỉ người đầu tiên khiến gia đình được khảo sát",generations));
  I(6,A("LDL và màng tế bào trong ví dụ của đề",()=>split(["Hạt LDL",loop(3,i=>C(-46+46*i,0,15,"#dc833b",r))],["Thụ thể trên màng",LDL()],"Xét dạng tăng cholesterol máu có tính gia đình")),
    A("Ví dụ biến thể LDLR trội trên NST thường",()=>split(["Thu nhận LDL",LDL()],["Giảm thu nhận",LDL(true)],"Các hạt màu cam biểu thị LDL, nét xanh là thụ thể")));
  I(7,A("Dữ liệu của một gia đình đang khảo sát",F.pedigree),
    A("Ít con làm giảm khả năng phân biệt các quy luật",limited));
  I(8,A("Xét thời điểm quan sát NST trong phân bào",()=>compare(["cell","Trước phân bào"],["spindle","Kì giữa"],["few","Tế bào con"])),
    A("NST co xoắn rõ ở kì giữa",()=>split(["Có thoi phân bào",glyph("spindle",0,0)],["Vi ống bị cản trở",glyph("noSpindle",0,0)],"Colchicine khiến nhiều tế bào dừng ở kì giữa")));
  I(9,A("Các NST trước khi ghép cặp",()=>loop(10,i=>pos(60+(i%5)*100,44+Math.floor(i/5)*71,chrom(0,0,b,[.7,1.1,.53,.92,.82,.82,.53,1.1,.7,.92][i]),1,(i*73)%105-52))+caption("Mẫu rút gọn • các NST được đặt lẫn nhau")),
    A("NST thường đánh số 1–22, NST giới tính xếp cuối",()=>karyo()));
  I(10,A("Từ tế bào đến ảnh nhiễm sắc thể",observation),
    A("Phân biệt lệch bội với biến đổi cấu trúc",diagnostic));
  add("b13-extra-i-ii-tf-01",A("Các khía cạnh được nhắc đến trong bốn nhận định",()=>compare(["kin","Di truyền"],["variant","Biến dị"],["health","Y học"],["food","Dinh dưỡng"])),
    A("Di truyền và biến dị giữa các thế hệ",familyGene),
    A("Từ cơ chế bệnh đến lựa chọn của gia đình",consult),
    A("Ví dụ ứng dụng từ hiểu biết về biến thể của HBB",F.sickle),
    A("Kiểu hình do kiểu gene và môi trường cùng tác động",synthesis));
  add("b13-extra-i-ii-tf-02",null,
    A("Tìm hai người mang kí hiệu tô đậm trên phả hệ gốc",()=>split(["II-2 • Nữ",person(0,0,true,true,1.64)],["III-2 • Nam",person(0,0,false,true,1.64)],"Hai thế hệ có người biểu hiện bệnh")),
    A("I-1 và I-2 không mắc bệnh nhưng sinh con gái mắc bệnh",()=>split(["Bố mẹ",glyph("twins",0,0)],["II-2",person(0,0,true,true,1.44)],"Theo giả thiết, tính trạng do allele lặn quy định")),
    A("Cả hai cặp đều có con mắc bệnh aa",()=>split(["I-1 và I-2",mark(0,7,"Aa × Aa",g,23)],["II-3 và II-4",mark(0,7,"Aa × Aa",b,23)],"Mỗi bố mẹ đều đã truyền một allele a")),
    A("III-1 không mắc bệnh nên chỉ giữ ba ô phù hợp",carrier));
  add("b13-extra-i-ii-tf-03",A("Ba đối tượng trong nội dung di truyền tế bào",()=>compare(["blood","Hồng cầu"],["white","Bạch cầu"],["chart","NST đồ"])),
    A("Đếm và so sánh hình thái từng nhóm trên NST đồ",()=>karyo(21)),
    A("Xét sự hiện diện của nhân ở hai loại tế bào máu",mature),
    A("Kì giữa thuận lợi cho quan sát hình thái NST",observation),
    A("Hình ảnh có thể cho thấy lệch bội và chuyển đoạn đủ lớn",diagnostic));
  III(1,A("Xác định hoạt động được mô tả trong đề",()=>compare(["patient","Người bệnh"],["chat","Trao đổi"],["kin","Gia đình"])),
    A("Tư vấn di truyền giúp gia đình hiểu và lựa chọn",consult));
  III(2,A("Đối chiếu các loại thông tin trong đáp án",()=>compare(["pedigree","Phả hệ"],["report","Xét nghiệm"],["food","Lối sống"])),
    A("Điều kiện sống có thể tác động đến kiểu hình",()=>split(["Trước tập luyện",glyph("dna",0,0)],["Sau tập luyện",glyph("dna",0,0)],"Tập luyện không biến allele lặn thành allele trội")));
  III(3,A("Hai nhánh có chung tổ tiên",shared),
    A("Chỉ với giả thiết cả hai đều Aa mới suy ra ¼ aa ở đây",()=>recessive()));
  III(4,A("Điều cần tìm là thông tin về bộ NST",()=>compare(["tube","Dịch ối"],["question","Thành phần nào?"],["chart","NST đồ"])),
    A("Tế bào trong mẫu mang thông tin về bộ NST của thai",prenatal));
  III(5,A("Hai phương pháp chẩn đoán trước sinh được so sánh",()=>split(["Sinh thiết gai nhau",glyph("cell",0,0)],["Chọc ối",glyph("tube",0,0)],"Có thể so sánh dựa trên thời điểm lấy mẫu")),
    A("Mốc lấy mẫu gai nhau trong sơ đồ của đề sớm hơn",early));
  III(6,A("Phân biệt mục đích của ba hướng tiếp cận",()=>compare(["lens","Phát hiện"],["chat","Tư vấn"],["gene","Tác động DNA"])),
    A("Liệu pháp gene có thể bổ sung chức năng còn thiếu",()=>route(["variant","Gene","Giảm chức năng"],["gene","Bản sao","Có chức năng"],["protein","Sản phẩm","Được tạo ra"])));
  III(7,A("Xác định vị trí diễn ra tác động trong mô hình ex vivo",()=>split(["Cơ thể người bệnh",glyph("patient",0,0)],["Tế bào bên ngoài",glyph("cell",0,0)],"So sánh điểm xuất phát và điểm trở về")),
    A("Phân biệt vị trí tác động của hai cách tiếp cận",therapy));
  III(8,A("Một số tế bào thuộc hệ tạo máu",()=>compare(["cell","Tế bào gốc"],["white","Bạch cầu"],["blood","Hồng cầu"])),
    A("Tế bào gốc tạo máu có thể tự đổi mới và biệt hoá",()=>glyph("cell",78,80)+P("M118 80H169V43H253M169 80V126H253")+
      glyph("cell",285,43,.76)+glyph("blood",285,126,.6)+mark(78,147,"Tế bào gốc",k)+mark(415,49,"Tự đổi mới")+mark(415,130,"Dòng tế bào máu",b)));
  III(9,A("Vị trí liên quan đến bệnh võng mạc trong câu hỏi",()=>split(["Thị giác",eye()],["Tế bào võng mạc",loop(5,i=>R(-78+i*32,-33,27,60,i%2?m:s,12)+C(-64+i*32,8,8,i%2?g:b))],"Mục tiêu là cải thiện chức năng thị giác")),
    A("Ví dụ bổ sung bản sao hoạt động của RPE65",retinal));
  III(10,A("Phân biệt quan sát, phân tích và chỉnh sửa",()=>compare(["chart","Quan sát NST"],["report","Phân tích"],["variant","Thay đổi DNA"])),
    A("CRISPR–Cas9 có thể làm thay đổi DNA tại vị trí đích",()=>split(["Quan sát NST",glyph("chart",0,0)],["Chỉnh sửa gene",glyph("variant",0,0)],"Phương pháp quan sát chỉ cung cấp thông tin")));
  add("b13-extra-iii-iv-tf-01",null,
    A("Tế bào thai và thông tin NST trong sơ đồ của đề",prenatal),
    A("Mốc nêu trên sơ đồ là số liệu của tài liệu học tập",()=>route(["tube","Phần dịch"],["report","Chỉ số sinh hoá"],["health","Rối loạn","Chuyển hoá"])),
    A("Bộ NST có thể cho thấy thể ba NST 21",()=>dose(2)),
    A("Phân biệt kiểm soát triệu chứng và xử lí nguyên nhân",()=>split(["Hạn chế triệu chứng",glyph("food",0,0)],["Biến thể còn tồn tại",glyph("variant",0,0)],"Can thiệp sớm không bảo đảm hết mọi biến chứng")));
  add("b13-extra-iii-iv-tf-02",null,
    A("Một số chỉ định cụ thể đã có liệu pháp được phê duyệt",retinal),
    A("Cả hai hình trong đề đều minh họa tác động ở tế bào đích",therapy),
    A("Phân biệt tế bào soma và dòng sinh dục",()=>split(["Soma",glyph("cell",0,0)],["Dòng sinh dục",glyph("kin",0,0)],"Thay đổi dòng sinh dục có thể truyền sang thế hệ sau")),
    A("Một số tiêu chí cần xem xét về hiệu quả và an toàn",limit));
  add("b13-extra-iii-iv-tf-03",A("Cả hai bố mẹ mang kiểu gene Aa",unfilled),
    A("Kiểu gene dị hợp trong mô hình trội hoàn toàn của đề",()=>split(["Bố • Aa",person(0,0,0,0,1.55)],["Mẹ • Aa",person(0,0,1,0,1.55)],"Cả hai không biểu hiện bệnh nhưng có thể truyền a")),
    A("Có một ô aa trong bốn ô đồng khả năng",()=>recessive()),
    A("Tính trên tất cả các con có hai ô Aa trong bốn ô",()=>recessive([1,2])),
    A("Gia đình được giải thích nguy cơ và các lựa chọn",consult));

  teach("b13-s1",A("Kiểu gene tương tác với môi trường",synthesis),A("Nghiên cứu cơ bản và ứng dụng trong y học",care),A("Hai dạng hồng cầu trong ví dụ HBB",F.sickle));
  teach("b13-s2",A("Bố mẹ và con biểu hiện khác nhau giúp suy ra kiểu di truyền",()=>split(["Gợi ý lặn",family(0,0,1,0)],["Gợi ý trội",family(1,1,0,1)],"Kí hiệu tô đậm biểu thị người mắc bệnh")),
    A("Theo dõi X và Y được truyền từ bố",xToChild),A("Nếu biết con không bệnh, xác suất mang a là 2/3",carrier),A("Cần đối chiếu nhiều phả hệ",limited));
  teach("b13-s3",A("Ví dụ 47,XX,+21 với ba chiếc ở nhóm 21",()=>karyo(21)),A("Tư vấn dựa trên chứng cứ và tôn trọng lựa chọn",consult),
    A("NIPT là sàng lọc, cần phân biệt với chẩn đoán",F.screen),A("Phân biệt biến thể PAH và biểu hiện bệnh",pku));
  teach("b13-s4",A("Bốn hướng tác động ở mức khái niệm",F.therapy),A("Phân biệt nơi tác động lên tế bào",therapy),A("Ví dụ bổ sung bản sao RPE65 có chức năng",retinal),
    A("Mục tiêu tăng HbF ở bệnh hồng cầu hình liềm",()=>route(["sickle","Hồng cầu","Dạng liềm"],["protein","Tăng HbF","Hemoglobin thai"],["blood","Mục tiêu","Giảm biến dạng"])),
    A("Hiệu quả cần đi kèm an toàn và công bằng",()=>compare(["target","Đúng đích"],["time","Lâu dài"],["balance","Đạo đức"])));

  // Hình giải cho câu tự kiểm tra theo video.
  Object.assign(window.BIO12_ART.quick, {
    sickle:A("Thông tin về trình tự gene HBB ở cấp phân tử",compareTest),
    pedigree:A("II-2 là người con gái có kí hiệu tô đậm",F.pedigree),
    punnett:A("Loại ô aa, chỉ một trong ba ô còn lại là AA",carrier),
    karyo:A("Kì giữa có NST co ngắn, dễ quan sát hình thái",observation),
    down:A("Cùng 47 NST nhưng có thể thừa ở các nhóm khác nhau",()=>split(["Thể ba 18",rods(-39,-26,3,r)+rods(43,-24,2,g,10)+mark(-39,37,"18",r)+mark(43,37,"21")],
      ["Thể ba 21",rods(-39,-26,2,g)+rods(43,-24,3,r,10)+mark(-39,37,"18")+mark(43,37,"21",r)],"Cần xác định nhóm có thêm một NST")),
    screen:A("Sau sàng lọc cần đánh giá thêm trước khi kết luận",F.screen),
    pku:A("Khi hoạt tính PAH giảm, phenylalanine có thể tích lũy",F.pku),
    therapy:A("Bổ sung một bản sao hoạt động",()=>split(["Trước",glyph("variant",0,0)],["Sau",glyph("variant",0,-21,.7)+glyph("gene",0,21,.7)],"Bản cũ vẫn còn, thêm một bản có chức năng")),
    examples:A("RPE65 liên quan chức năng võng mạc",retinal),
    limits:A("Cùng nhu cầu điều trị, khác khả năng chi trả",()=>compare(["patient","Người bệnh","Cần điều trị"],["balance","Công bằng","Chi phí"],["health","Cơ hội","Tiếp cận"])),
    linkedX:A("Chỉ xét hai khả năng của con trai",()=>fork("Bố cho Y",[["Mẹ cho Xᴴ","XᴴY • không bệnh"],["Mẹ cho Xʰ","XʰY • mắc bệnh"]],"Trong số con trai, xác suất không mắc bệnh là ½"))
  });
})();
