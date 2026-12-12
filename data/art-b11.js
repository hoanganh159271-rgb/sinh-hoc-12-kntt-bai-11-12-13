(() => {
  "use strict";
  const {g,b,p,r,k,m,s,h,w,R,P,T,arr,loop,pos,E,C,mark,card,rods,fly,
    chrom,glyph,compare,caption,split,geneBar,pair,fork,square,scale,map,F,add,art:A,back,teach}=window.BIO12_ART;
  const Q=(n,a,z)=>add("b11-mcq-"+String(n).padStart(2,"0"),a,z);
  const S=(n,a,z)=>add("b11-sa-0"+n,a,z);
  const tag=(a,b1)=>pos(0,-23,card(-96,-16,192,32,a,g,m,17))+pos(0,22,card(-96,-16,192,32,b1,b,s,17));
  const parent=(a1,a2,c1,c2,foot)=>split(["Cá thể thứ nhất",pair(a1,a2)],["Cá thể thứ hai",pair(c1,c2)],foot);
  const raw=(n,foot)=>loop(n,i=>{
    const x=260+(i-(n-1)/2)*Math.min(55,440/n);
    return pos(x,74,rods(0,-25,1,[g,p,b,k][i%4],(i%4)*5-13),n>10?.96:1.28,(i%2?15:-15));
  })+caption(foot);
  const rearrange=(a,b1,foot)=>split(["Hai locus",pair(a,b1)],["Đọc mỗi hàng",tag(a,b1)],foot);
  const track=(tags,foot,joined=true)=>loop(tags.length,i=>{
    const width=510/tags.length,x=5+width*(i+.5);
    return R(x-width/2+12,14,width-24,126,w)+mark(x,43,tags[i][0],k,16)+mark(x,83,tags[i][1],[g,b,r][i],20)+mark(x,116,tags[i][2],k,tags[i][2].length>16?14:16)+
      (i<tags.length-1?joined?arr(x+width/2-8,78,16):T(x+width/2,85,"×",k,20):"");
  })+caption(foot);
  const both=(values,labels,foot)=>loop(4,i=>{
    const x=65+i*130;
    return C(x,62,43,i>1?h:m)+mark(x,69,values[i],i>1?r:g,22)+mark(x,132,labels[i],k,17);
  })+caption(foot);
  const sperms=(d,foot)=>loop(4,i=>{
    const x=65+i*130;
    return P(`M${x} 81q-30 15 0 31t-4 31`,i<2?g:b,3)+E(x,51,36,34,i<2?m:s,i<2?g:b)+mark(x,58,d[i],k,19);
  })+caption(foot);
  const egg=()=>C(132,74,56,m,g)+C(132,74,23,w,g)+C(125,69,8,g)+
    loop(3,i=>C(299+i*69,74,21,s,b)+C(299+i*69,74,7,b))+mark(132,160,"1 trứng chức năng",g,17)+mark(367,160,"3 thể cực",b,17);
  const self=(red=false)=>square(["AB","ab"],["AB","ab"],["AB/AB","AB/ab","AB/ab","ab/ab"],
    red?["Cao đỏ","Cao đỏ","Cao đỏ","Thấp trắng"]:["Trội cả hai","Trội cả hai","Trội cả hai","Lặn cả hai"],[3]);
  const where=()=>split(["Sơ đồ I",pair("AB","ab")],["Sơ đồ II",pos(-52,0,pair("A","a",62))+pos(52,0,pair("B","b",62))],"So sánh vị trí của hai locus A và B");
  const sep=(name,foot)=>split(["Cơ thể",pair("AB","ab")],[name,tag("½ AB","½ ab")],foot);
  const countPairs=(n,foot)=>loop(n,i=>{const x=260+(i-(n-1)/2)*51;return R(x-23,22,46,111,w,8)+rods(x,39+i%3*3,2,[g,b,p][i%3],i%3*5-6)+mark(x,116,String(i+1),k);})+caption(foot);
  Q(1,A("Các đối tượng trong bốn phương án",()=>compare(["fly","Ruồi giấm"],["pea","Đậu Hà Lan"],["pumpkin","Bí ngô"],["lily","Hoa loa kèn"])),
    A("Morgan theo dõi màu thân và dạng cánh của ruồi giấm",F.flies));
  Q(2,A("So sánh cách phân bố hai gene",where),
    A("Một cặp NST tương đồng mang cả hai locus",()=>rearrange("AB","ab","Liên kết hoàn toàn giữ nguyên hai tổ hợp này")));
  Q(3,A("Morgan quan sát đời con từ một phép lai",()=>split(["Ruồi đực F₁",fly(0,-2,.72,false,false)],["Ruồi cái",fly(0,-2,.72,true,true)],"Xám, cánh dài   ×   Đen, cánh cụt")),
    A("Lai phân tích với cá thể đồng hợp lặn",F.male));
  Q(4,A("Mỗi hàng là một nhiễm sắc thể",()=>split(["Hai locus trên một cặp",pair("??","??")],["Các allele đã cho",tag("A và a","B và b")],"Kiểm tra hai vị trí thẳng cột ở mỗi phương án")),
    A("Aa/bb xếp sai vị trí của hai allele cùng gene",()=>split(["Đặt sai • Aa/bb",pair("Aa","bb")],["Đặt đúng • Ab/aB",pair("Ab","aB")],"Một cột chỉ thuộc về một locus")));
  Q(5,A("Thử điền hai allele lên mỗi hàng",()=>split(["Cây đang xét",glyph("plant",0,0)],["Cặp NST tương đồng",pair("??","??")],"Hai locus có các cặp allele A, a và B, b")),
    A("Đọc ngang được AB và ab, đọc dọc được A/a và B/b",()=>rearrange("AB","ab","Cách viết gọn của cặp này là AB/ab")));
  Q(6,A("Kiểm tra một trường hợp liên kết hoàn toàn",()=>parent("AB","ab","AB","ab","Hai bố mẹ đều mang hai tính trạng trội")),
    A("Đời con vẫn có thể xuất hiện kiểu hình khác bố mẹ",()=>self()));
  Q(7,A("Quan sát nhiều locus trong một tế bào",()=>split(["Cặp NST thứ nhất",pair("ABC","abc",181)],["Cặp NST thứ hai",pair("DE","de")],"Mỗi chữ trên một hàng đánh dấu một locus")),
    A("Mỗi loại NST tạo một nhóm liên kết",()=>split(["Nhóm 1",geneBar("ABC")],["Nhóm 2",geneBar("DE",b)],"Số nhóm thường bằng số NST trong bộ đơn bội")));
  Q(8,A("Tám NST chưa xếp thành cặp",()=>raw(8,"Ruồi giấm có 2n = 8")),
    A("Ghép 8 NST thành 4 cặp tương đồng",F.groups));
  Q(9,A("Phân biệt hai chiếc tương đồng và bốn chromatid",()=>split(["Trước trao đổi",chrom(-33,0,g,1.2)+chrom(33,0,b,1.2)],["Sau một lần trao đổi",loop(4,i=>P(`M-76 ${-32+i*21}h76`,i<2?g:b,8)+P(`M0 ${-32+i*21}h76`,[g,b,g,b][i],8))],"Màu biểu thị nguồn gốc của mỗi đoạn")),
    A("Trao đổi chéo giữa hai chromatid không chị em ở kì đầu I",F.cross));
  Q(10,A("Ba dấu mốc trong một đoạn đang xét",()=>map("A","B","C","?","?","Khoảng cách trên bản đồ được biểu diễn ra sao?")),
    A("Bản đồ cho biết thứ tự các locus và khoảng cách tương đối",F.map));
  Q(11,A("Chọn nhóm cần đưa vào tử số để tính f",()=>both(["AB","ab","Ab","aB"],["40%","40%","10%","10%"],"Ví dụ một cơ thể AB/ab")),
    A("Cộng cả hai nhóm tái tổ hợp",()=>scale([["Gốc AB",.8,"40%"],["Gốc ab",.8,"40%"],["Mới Ab",.2,"10%",r],["Mới aB",.2,"10%",r]],"f = 10% + 10% = 20% • giới hạn 50%")));
  Q(12,A("Tìm đường tạo giao tử aB",()=>split(["Cơ thể đang xét",pair("AB","ab")],["Giao tử đang xét",geneBar("aB",p)],"So hai chữ của giao tử với từng hàng bên trái")),
    A("Không trao đổi giữa A và B thì không có aB",()=>sep("Hai loại giao tử gốc","aB cần kết hợp hai đoạn khác nguồn")));
  Q(13,A("Theo dõi một tế bào sinh tinh",()=>sperms(["?","?","?","?"],"Một lần trao đổi giữa hai locus trên AB/ab")),
    A("Mỗi loại có một trong bốn tinh trùng",()=>sperms(["AB","ab","Ab","aB"],"AB, ab, Ab, aB có tỉ lệ 1 ∶ 1 ∶ 1 ∶ 1")));
  Q(14,A("Ba nhóm phân li độc lập trong kiểu gene đã cho",()=>compare([()=>pair("A","a",78),"Aa"],[()=>pair("B","B",78),"BB"],[()=>pair("DE","de",108),"DE/de"])),
    A("Ghép một lựa chọn từ mỗi nhóm",()=>track([["Aa","2","A hoặc a"],["BB","1","Chỉ B"],["DE/de","2","DE hoặc de"]],"2 × 1 × 2 = 4 loại giao tử",false)));
  Q(15,A("Cây dị hợp chéo lai phân tích",()=>parent("Ab","aB","ab","ab","A • cao      a • thấp      B • tròn      b • dài")),
    A("Cây lặn chỉ cho giao tử ab",()=>fork("Ab/aB",[["½ Ab","Cao, quả dài"],["½ aB","Thấp, quả tròn"]],"Hai kiểu hình đời con theo tỉ lệ 1 ∶ 1")));
  Q(16,A("Đọc kĩ giới tính của ruồi đem lai phân tích",()=>split(["Ruồi đực F₁",fly(0,-4,.71,false,false)],["Cặp NST mang A, B",pair("AB","ab")],"Khoảng cách bản đồ giữa A và B là 16,5 cM")),
    A("Ruồi đực chỉ cho hai giao tử gốc",()=>fork("Đực AB/ab",[["½ AB","AB/ab"],["½ ab","ab/ab"]],"Râu dài, mắt đỏ cần ab/ab nên chiếm 50%")));
  Q(17,A("Phân biệt cặp Aa với cặp mang hai locus liên kết",()=>split(["Nhóm 1",pair("A","a",82)],["Nhóm 2",pair("Bd","bD")],"Tần số hoán vị giữa B và D là 25%")),
    A("Chia đôi 25%, sau đó kết hợp với A hoặc a",()=>both(["ABD","Abd","aBD","abd"],Array(4).fill("6,25%"),"Mỗi loại chiếm ½ × 12,5% = 6,25%")));
  Q(18,A("Hai dữ kiện khác nhau của cùng một phép lai",()=>split(["Khoảng cách 100 cM",pair("Lm","lM")],["Lai với cây lặn",pair("lm","lm")],"Đề cho tần số quan sát f = 50%")),
    A("Ghép từng giao tử với lm",()=>both(["Lm","lM","LM","lm"],["Lm/lm","lM/lm","LM/lm","lm/lm"],"Bốn nhóm bằng nhau nên Lm/lm chiếm 25%")));
  Q(19,A("Truy ngược từ con đồng hợp lặn",()=>track([["Bố","ab","P = ?"],["Mẹ","ab","P = ?"],["Con","ab/ab","4%"]],"Tích xác suất hai giao tử ab phải bằng 0,04")),
    A("Thử ba cách ghép khi cả hai bên có f = 16%",()=>scale([["0,08 × 0,08",.0064/.18,"0,64%",p],["0,08 × 0,42",.0336/.18,"3,36%",b],["0,42 × 0,42",.1764/.18,"17,64%",g]],"Không có trường hợp nào đạt 4%")));
  Q(20,A("Tách hai nhóm gene của phép lai",()=>split(["Mẹ • Dd",pair("AB","ab")],["Bố • Dd",pair("aB","ab")],"Cần tìm f khi A–B–dd chiếm 11,25%")),
    A("Loại xác suất dd rồi tìm giao tử AB của mẹ",()=>track([["A–B–","45%","11,25% ÷ ¼"],["AB của mẹ","40%","2 × (45% − 25%)"],["Tần số f","20%","1 − 2 × 0,4"]],"Theo quy ước bài tập, khoảng cách là 20 cM")));
  add("b11-tf-01",A("Theo dõi hai phép lai liên tiếp",()=>track([["Lai 1","A × B","Cao đỏ × thấp trắng"],["Lai 2","F₁ × C","C dị hợp kép"],["Đời F₂","1 ∶ 2 ∶ 1","Tỉ lệ kiểu gene"]],"Hai gene liên kết hoàn toàn")),
    A("Cây B chỉ cho ab nên cây F₁ dị hợp phải nhận thêm AB",()=>parent("AB","AB","ab","ab","Mọi cây F₁ của phép lai này đều là AB/ab")),
    A("Hai bên cùng pha mới cho ba nhóm kiểu gene",()=>self(true)),
    A("Phép lai phân tích của F₁",()=>fork("AB/ab",[["½ AB","Cao, đỏ"],["½ ab","Thấp, trắng"]],"Ghép với ab cho tỉ lệ 1 ∶ 1")),
    A("Đồng hợp trội cần cả hai giao tử AB",()=>track([["F₂","½ AB","1/4 + 1/2 × 1/2"],["Nhóm kia","⅜ AB","3/4 × 1/2"],["Con","3/16","AB/AB"]],"P(AB/AB) = ½ × ⅜ = 3/16")));
  const fliesXY=()=>loop(4,i=>{const x=65+i*130;return fly(x,66,.67,i===1||i===3,i===1||i===2)+mark(x,135,["Xám dài","Đen cụt","Xám cụt","Đen dài"][i],k,16)+mark(x,166,i<2?"x":"y",i<2?g:r,20);});
  add("b11-tf-02",A("Bốn nhóm con trong phép lai phân tích ruồi cái F₁",fliesXY),
    A("Tổng diện tích hai nửa bằng 100%",()=>loop(2,i=>R(12+i*250,43,161,58,m,4)+R(173+i*250,43,80,58,h,4)+mark(93+i*250,78,"x")+mark(213+i*250,78,"y",r)+mark(130+i*250,131,"x + y = 50%",k)) +caption("Từ 2x + 2y = 100% suy ra y = 50% − x")),
    A("Cả bốn kiểu gene đều có thể cho bv",()=>both(["BV/bv","bv/bv","Bv/bv","bV/bv"],Array(4).fill("↓ bv"),"Hai giao tử bv tạo ruồi thân đen, cánh cụt")),
    A("Ruồi đực F₁ chỉ truyền BV hoặc bv",F.male),
    A("Sản phẩm của một tế bào sinh trứng",egg));
  S(1,A("Cải bắp có bộ lưỡng bội 2n = 18",()=>split(["Cải bắp",glyph("cabbage",0,0)],["Số nhóm liên kết",glyph("question",0,0)],"Từ bộ lưỡng bội suy ra số loại NST")),
    A("Mỗi cặp NST tương đồng tính một nhóm",()=>countPairs(9,"18 ÷ 2 = 9 nhóm liên kết")));
  S(2,A("Hai pha liên kết cần phân biệt",()=>split(["Dị hợp đều",pair("AB","ab")],["Dị hợp chéo",pair("Ab","aB")],"So sánh tỉ lệ giao tử với tỉ lệ kiểu hình đời con")),
    A("Chỉ phép lai với cơ thể đồng hợp lặn thỏa mãn",()=>both(["AB","ab","Ab","aB"],["AB/ab","ab/ab","Ab/ab","aB/ab"],"Cơ thể đồng hợp lặn luôn cho giao tử ab")));
  S(3,A("Gà mái có hệ giới tính ZW",()=>split(["Gà mái • 2n = 78",glyph("hen",0,0)],["Hai NST giới tính",chrom(-37,-3,g,.94)+chrom(37,-2,b,.63)+mark(-37,43,"Z")+mark(37,43,"W",b)],"Tách phần NST thường và giới tính")),
    A("Đếm riêng vùng không tương đồng trên Z và W",()=>track([["NST thường","38 nhóm","76 ÷ 2"],["Z và W","2 nhóm","1 Z và 1 W"],["Tổng","40 nhóm","38 + 2"]],"Quy ước tính riêng hai NST giới tính của đề")));
  S(4,A("Hai mốc xa nhau trên bản đồ liên kết",()=>map("L","K","M","60 cM","42 cM","L và M cách nhau 102 cM",60/102)),
    A("Tần số quan sát trong phép lai hai điểm có giới hạn",()=>scale([["Tái tổ hợp",.5,"≤ 50%",r],["Cả quần thể",1,"100%",b]],"Khoảng cách 102 cM không cho f = 102%")));
  function combination(f1,f2,a1,a2){
    const body=()=>split(["f = "+f1+"%",pair("AB","ab")],["f = "+f2+"%",pair("DE","de")],"Tìm giao tử "+a1+" "+a2+" từ hai nhóm liên kết");
    const result=a1==="AB"?["40%","20%","0,08"]:["20%","35%","7%"];
    return [A("Ghép đúng hai phần của một giao tử",body),A("Nhân xác suất của hai nhóm phân li độc lập",()=>track([[a1,result[0],a1==="AB"?"Liên kết":"Hoán vị"],[a2,result[1],a2==="DE"?"Liên kết":"Hoán vị"],[a1+" "+a2,result[2],"Tích hai tỉ lệ"]],a1==="AB"?"0,40 × 0,20 = 0,08":"0,20 × 0,35 = 0,07 = 7%"))];
  }
  S(5,...combination(20,40,"AB","De"));
  S(6,...combination(40,30,"Ab","DE"));

  teach("b11-s1",A("Hai dòng thuần tạo F₁ xám, cánh dài",F.flies),A("Giao tử của ruồi cái lặn chỉ là bv",F.male),
    A("Hai nhóm con có số lượng kì vọng ngang nhau",()=>split(["½ xám, cánh dài",fly(0,-2,.7,false,false)],["½ đen, cánh cụt",fly(0,-2,.7,true,true)],"BV/bv và bv/bv theo tỉ lệ 1 ∶ 1")),
    A("Chỉ thị M ở gần gene A thường đi cùng A",()=>map("M","A","B","Gần","Xa hơn","Liên kết giúp theo dõi một đoạn NST",.18)));
  teach("b11-s2",A("Hai nhóm y có tổ hợp tính trạng mới",fliesXY),A("Tìm hai nhóm nhỏ rồi cộng số con",F.morgan),
    A("Tỉ lệ giao tử của ruồi cái F₁",()=>scale([["BV",.83,"41,5%"],["bv",.83,"41,5%"],["Bv",.17,"8,5%",r],["bV",.17,"8,5%",r]],"Hai giao tử hoán vị chiếm tổng cộng 17%")),
    A("Đổi pha sẽ đổi hai loại giao tử gốc",()=>split(["Dị hợp đều",pair("AB","ab")],["Dị hợp chéo",pair("Ab","aB")],"Mỗi hàng mang một tổ hợp gốc")));
  teach("b11-s3",A("Bản đồ liên kết đọc từ trái sang phải",F.map),
    A("Cùng độ dài DNA có thể cho khoảng cách di truyền khác nhau",()=>map("A","B","C","1 Mb","1 Mb","Ví dụ AB = 1 cM nhưng BC = 3 cM",.5)),
    A("Định vị gene trong vùng có chỉ thị liên kết",()=>map("M₁","G","M₂","2 cM","3 cM","G nằm giữa hai chỉ thị M₁ và M₂",.4)),
    A("Tỉ lệ giao tử của cơ thể dị hợp đều",F.compare));
  teach("b11-s4",A("Đặt B vào giữa A và C vì 6 + 11 = 17",F.map),back("b11-mcq-13"),back("b11-tf-02",3),
    A("Tự thụ khi hai gene liên kết hoàn toàn",F.tomato));

  // Hình giải cho câu tự kiểm tra theo video.
  Object.assign(window.BIO12_ART.quick, {
    flies:A("Mỗi cặp NST đóng góp một chiếc vào giao tử",()=>split(["Tế bào • 2n = 8",loop(4,i=>rods(-78+i*52,-24,2,[g,b,p,r][i],i*4-7))],
      ["Giao tử • n = 4",loop(4,i=>rods(-78+i*52,-24,1,[g,b,p,r][i],i*4-7))],"Bốn màu đại diện cho bốn cặp NST")),
    male:A("Cơ thể đồng hợp lặn chỉ cho một loại giao tử",()=>split(["Kiểu gene",pair("bv","bv")],["Giao tử",geneBar("bv",b)],"Nhờ bv, có thể nhận biết giao tử của ruồi F₁")),
    morgan:A("Tái tổ hợp gồm cả hai nhóm nhỏ",()=>track([["Số con","206 + 185","391 con"],["Tổng số","2 300","Bốn nhóm"],["Tần số","17%","391 ÷ 2 300"]],"Tính trên tất cả cá thể của phép lai phân tích")),
    cross:A("34 trong 100 tế bào có trao đổi chéo một lần",()=>track([["Tái tổ hợp","34 × 2","68 tinh trùng"],["Tổng số","100 × 4","400 tinh trùng"],["Tần số","17%","68 ÷ 400"]],"Mỗi tế bào trao đổi một lần tạo hai giao tử tái tổ hợp")),
    map:A("B là đầu mút chung của hai đoạn ngắn",F.map),
    compare:A("Hai cột màu cam cộng lại bằng 20%",()=>scale([["Gốc 1",.8,"40%",g],["Gốc 2",.8,"40%",g],["Tái tổ hợp 1",.2,"10%",r],["Tái tổ hợp 2",.2,"10%",r]],"f = 10% + 10% = 20%")),
    groups:A("Cà chua có 12 cặp NST, tương ứng 12 nhóm liên kết",()=>loop(12,i=>{const x=29+42*i;
      return R(x-20,13,40,121,w,4)+rods(x,38,2,i%2?g:b,i%3*5-8)+mark(x,118,i+1,k,15);
    })+caption("Mỗi cặp tính một nhóm • 24 ÷ 2 = 12")),
    tomato:A("Ô ab/ab chiếm ¼, ứng với 100 trong số 400 cây",F.tomato),
    gametes:A("Ở pha Ab/aB, AB và ab là hai giao tử tái tổ hợp",()=>F.gametes(1))
  });
})();
