(() => {
  "use strict";
  const {g,b,p,r,k,m,s,h,w,R,P,T,arr,loop,pos,E,C,mark,card,rods,fly,
    chrom,glyph,compare,caption,split,geneBar,pair,fork,square,scale,map,F,add,art:A,back,teach}=window.BIO12_ART;
  const Q=(n,a,z)=>add("b11-mcq-"+String(n).padStart(2,"0"),a,z);
  const S=(n,a,z)=>add("b11-sa-"+String(n).padStart(2,"0"),a,z);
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
  const fliesXY=(labels=["x","x","y","y"])=>loop(4,i=>{const x=65+i*130;return fly(x,66,.67,i===1||i===3,i===1||i===2)+mark(x,135,["Xám dài","Đen cụt","Xám cụt","Đen dài"][i],k,16)+mark(x,166,labels[i],i<2?g:r,20);});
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
  // Hai lớp hình tách biệt. Mặt đề chỉ chứa dữ kiện được phép xem khi làm bài.
  const phases=A("Hai cách xếp allele trên một cặp NST",()=>split(["Dị hợp đều",pair("AB","ab")],["Dị hợp chéo",pair("Ab","aB")],"Đọc ngang theo NST, đọc dọc theo locus"));
  const limits=A("Hai trường hợp cho bốn loại giao tử ngang nhau",()=>split(
    ["Khác cặp NST",pos(-50,0,pair("A","a",66))+pos(50,0,pair("B","b",66))],
    ["Cùng NST, f = 50%",pair("AB","ab",202)],"Cần thêm thông tin để biết vị trí vật lí"));
  const cells=A("Hai nhánh giảm phân trong mô hình Hình 11.3",()=>
    loop(2,i=>{
      const y=8+i*75;
      return R(8,y,504,68,w)+mark(74,y+27,i?"66% tế bào":"34% tế bào",i?b:g)+
        T(74,y+51,i?"Không đổi":"Đổi một lần",k,14)+
        loop(4,j=>{
          const x=166+j*90,rec=!i&&j>1;
          return C(x,y+24,20,rec?h:m)+mark(x,y+30,(i?["BV","BV","bv","bv"]:["BV","bv","Bv","bV"])[j],rec?r:g)+
          T(x,y+60,i?"16,5%":"8,5%",k,15);
        });
    })+caption("Bv và bV chiếm 8,5% + 8,5% = 17%"));
  const ratioPlot=(title,labels,nums,foot,spots=[])=>A(title,()=>scale(labels.map((name,i)=>[name,nums[i]/Math.max(...nums),String(nums[i]).replace(".",","),spots.includes(i)?r:g]),foot));
  const trio=(title,tags,foot)=>A(title,()=>track(tags,foot));
  const branch=(title,first,top,bottom,foot)=>A(title,()=>fork(first,[top,bottom],foot));
  const fourAlleles=(title,txt,vals,foot)=>A(title,()=>both(txt,vals,foot));
  const place=A("Thử đặt B trên một trong hai hàng",()=>split(["Cột thứ nhất",pair("A?","a?")],["Cột thứ hai",tag("B","b")],"Mỗi hàng là một NST tương đồng"));
  const near=A("Hai vị trí M và K",()=>split(["Cặp NST",pair("MK","mk")],["Theo dõi M",tag("M đi cùng K?","M đi cùng k?")],"Đọc cả hai vị trí của một giao tử"));
  const independent=A("Mỗi locus phân li, các tổ hợp có thể khác nhau",F.compare);
  const germ=A("Theo dõi bốn chromatid",F.cross);
  const peas=A("Mendel kiểm tra dự đoán bằng tỉ lệ quan sát",()=>window.BIO12_ART.route(["pea","Đậu Hà Lan"],["chart","Đếm đời con"],["balance","So tỉ lệ"]));
  const sumA=A("Gộp các giao tử có cùng allele",()=>split(["Mang A",tag("AB  40%","Ab  10%")],["Mang a",tag("ab  40%","aB  10%")],"Mỗi bên đều chiếm 50%"));
  const equal=A("Bốn loại giao tử trong lai phân tích",()=>loop(4,i=>{
    const x=65+i*130;
    return R(x-46,27,92,82,m)+mark(x,76,"25%",g,21)+mark(x,139,["AB","ab","Ab","aB"][i],k);
  })+caption("Tổng bốn nhóm bằng 100%"));
  const measured=A("Đối chiếu khoảng cách vật lí và di truyền",()=>map("A","B","C","1 Mb","1 Mb","AB ứng với 1 cM và BC ứng với 3 cM",.5));
  const newComb=A("Hai allele cũ đi cùng nhau trong giao tử mới",()=>split(["Hai NST",pair("BV","bv")],["Tổ hợp mới",geneBar("Bv",p)],"B từ một NST, v từ NST kia"));
  
  const twoMK=branch("Khi M đi cùng K hoặc k","500 có M",["490 MK","98% có K"],["10 Mk","2% có k"],"Chỉ xét nhóm mang M");
  Q(21,A("Hai dòng đậu ngọt thuần chủng",()=>parent("AB","AB","ab","ab","Cho F₁ tự thụ rồi quan sát F₂")),A("Liên kết có hoán vị cho hai tổ hợp mới",()=>fork("AB/ab",[["AB, ab","Nhiều hơn"],["Ab, aB","Ít hơn"]],"Cả bốn loại giao tử có thể tham gia thụ tinh")));
  Q(22,near,A("Chỉ thị giúp dự đoán allele đi kèm",()=>fork("MK/mk",[["MK","Gốc"],["Mk","Tái tổ hợp"]],"M và K có thể bị tách bởi trao đổi chéo")));
  Q(23,place,phases);
  Q(24,branch("Hai nhánh tế bào","100 tế bào",["34","Đổi một lần"],["66","Không đổi"],"Xét giữa hai locus"),cells);
  Q(25,A("Đối chiếu Bv với hai tổ hợp ở P",()=>parent("BV","BV","bv","bv","F₁ tạo giao tử Bv")),newComb);
  Q(26,A("Ba khoảng cách trên bản đồ",()=>compare([()=>tag("P – Q","4 cM"),"Đoạn 1"],[()=>tag("Q – R","9 cM"),"Đoạn 2"],[()=>tag("P – R","13 cM"),"Đoạn 3"])),A("Q nằm giữa P và R",()=>map("P","Q","R","4 cM","9 cM","PR = 4 + 9 = 13 cM",4/13)));
  Q(27,measured,A("Hai độ dài di truyền khác nhau",()=>map("A","B","C","1 cM","3 cM","Mỗi đoạn có cùng độ dài vật lí là 1 Mb",.25)));
  Q(28,A("Quan sát tính trạng qua các thế hệ",()=>compare(["pea","Thế hệ P"],["pea","Thế hệ F₁"],["pea","Thế hệ F₂"])),peas);
  Q(29,ratioPlot("Tỉ lệ giao tử (%)",["AB","ab","Ab","aB"],[40,40,10,10],"Lần lượt xét từng locus"),sumA);
  Q(30,equal,limits);
  const group=(n,front,...ans)=>add("b11-tf-"+String(n).padStart(2,"0"),front,...ans);
  const types=["AB","ab","Ab","aB"],flyLabels=["Xám dài","Đen cụt","Xám cụt","Đen dài"];
  const male=A("Hai loại giao tử của ruồi đực F₁",F.male);
  const flyPct=ratioPlot("Phần trăm kì vọng ở ruồi cái F₁",flyLabels,[41.5,41.5,8.5,8.5],"Mỗi nhóm mới chiếm 8,5%",[2,3]);
  const observed=A("Tổng hai nhóm tái tổ hợp trong mẫu",F.morgan);
  const c400=trio("Tính số sản phẩm của hai nhánh",[["Có đổi","28 × 4","112"],["Không đổi","72 × 4","288"],["Tổng","400","Tinh trùng"]],"Mỗi tế bào cho bốn tinh trùng");
  const c14=trio("Tìm tần số của cả hai nhóm mới",[["Có đổi","28 × 2","56 tái tổ hợp"],["Tổng","100 × 4","400"],["Tần số","56 / 400","14%"]],"28% tế bào trao đổi chéo đúng một lần");
  const trans=ratioPlot("Giao tử của Ab/aB (%)",["Ab","aB","AB","ab"],[44,44,6,6],"Tái tổ hợp gồm AB và ab",[2,3]);
  const mn=A("Bản đồ liên kết của M, N và P",()=>map("M","N","P","3 cM","7 cM","Trên DNA, MN và NP đều dài 2 Mb",.3));
  const rel=A("Khoảng cách liên kết MP",()=>map("M","N","P","3 cM","7 cM","3 cM + 7 cM = 10 cM",.3));
  const phys=A("Khoảng cách vật lí MP",()=>map("M","N","P","2 Mb","2 Mb","2 Mb + 2 Mb = 4 Mb",.5));
  const twoHundred=ratioPlot("Cộng hai nhóm ít gặp",types,[400,400,100,100],"200 trên 1 000 là 20%",[2,3]);
  group(3,ratioPlot("Số con của hai kiểu hình",flyLabels.slice(0,2),[247,253],"Phép lai phân tích ruồi đực F₁"),
    A("Cơ thể lặn chỉ truyền bv",()=>split(["Mẹ",pair("bv","bv")],["Giao tử",geneBar("bv")],"Hai hàng giống nhau")),
    ratioPlot("Cả hai nhóm đều mang tổ hợp gốc",["BV","bv"],[247,253],"Chênh lệch 6 con trong mẫu 500 con"),male,flyPct);
  group(4,ratioPlot("Số con sau lai phân tích",flyLabels,[965,944,206,185],"Ruồi cái F₁ có kiểu gene BV/bv"),
    A("Đen, cánh cụt là kiểu hình bố mẹ",()=>split(["Ruồi cái F₁",pair("BV","bv")],["Con bv/bv",fly(0,-2,.7,true,true)],"Giao tử bv giữ nguyên tổ hợp trên một NST")),observed,
    trio("Chia số con tái tổ hợp cho tổng số con",[["Mới","206 + 185","391"],["Tất cả","2 300","Cá thể"],["Tần số","391 / 2 300","17%"]],"Cộng cả hai nhóm trước khi chia"),
    A("Phân biệt dự đoán và số đếm",()=>split(["Kì vọng",tag("Xám cụt","8,5%")],["Quan sát",tag("206 / 2 300","≈ 8,96%")],"Tỉ lệ mẫu có thể lệch so với kì vọng")));
  group(5,branch("Hai nhánh của 100 tế bào sinh tinh","100 tế bào",["28","Đổi một lần"],["72","Không đổi"],"Giảm phân bình thường"),c400,
    A("Một lần trao đổi chéo",()=>sperms(["AB","ab","Ab","aB"],"Hai tổ hợp gốc và hai tổ hợp mới")),c14,
    trio("Gộp số tinh trùng AB ở hai nhánh",[["Không đổi","72 × 2","144 AB"],["Có đổi","28 × 1","28 AB"],["Tổng","144 + 28","172 AB"]],"Đếm cùng một loại giao tử"));
  group(6,A("Cây dị hợp lai phân tích",()=>parent("Ab","aB","ab","ab","Tần số hoán vị gene f = 12%")),phases,trans,
    branch("Muốn được ab/ab, cả hai bên phải cho ab","ab/ab",["Cây F₁","6% ab"],["Cây lặn","100% ab"],"6% × 100% = 6%"),
    A("Tỉ lệ AB thay đổi khi chuyển pha",()=>split(["Ab/aB",tag("AB tái tổ hợp","6%")],["AB/ab",tag("AB gốc","44%")],"Cùng f = 12%")));
  group(7,mn,rel,phys,mn,A("Đọc theo chiều ngược",()=>map("P","N","M","7 cM","3 cM","N vẫn nằm giữa P và M",.7)));
  group(8,ratioPlot("Theo dõi chỉ thị và gene mục tiêu",["MK","mk","Mk","mK"],[490,490,10,10],"Giao tử trong phép lai phân tích"),
    twoMK,ratioPlot("Cả hai tổ hợp mới cần được cộng lại",["MK","mk","Mk","mK"],[490,490,10,10],"10 + 10 = 20 trên 1 000, tức 2%",[2,3]),twoMK,back("b11-mcq-22"));
  group(9,A("Hai mẫu, mỗi mẫu 1 000 con",()=>split(["Mẫu I",tag("AB 250 · ab 250","Ab 250 · aB 250")],["Mẫu II",tag("AB 400 · ab 400","Ab 100 · aB 100")],"So sánh từng allele và từng tổ hợp")),sumA,limits,twoHundred,
    A("Gộp từng locus ở mẫu II",()=>split(["Locus A",tag("A = 400 + 100","a = 400 + 100")],["Locus B",tag("B = 400 + 100","b = 400 + 100")],"Mỗi cặp allele phân li 1 ∶ 1")));
  group(10,A("Cây dị hợp tự thụ phấn",()=>parent("AB","ab","AB","ab","Liên kết hoàn toàn, 400 cây con")),
    A("Hai giao tử gốc",()=>sep("Giao tử","Có hai loại ngang nhau")),A("Hai ô dị hợp đối xứng qua đường chéo",()=>self()),
    A("Một trong bốn ô là ab/ab",()=>self()),branch("Lai phân tích với ab/ab","AB/ab",["½ AB","AB/ab"],["½ ab","ab/ab"],"Hai nhóm theo tỉ lệ 1 ∶ 1"));
  const eyeCounts=ratioPlot("Màu thân và màu mắt",["Xám đỏ","Đen tím","Xám tím","Đen đỏ"],[721,751,49,45],"Bốn nhóm của phép lai phân tích");
  S(7,eyeCounts,trio("Tổng hai nhóm ít gặp trên toàn bộ mẫu",[["Tái tổ hợp","49 + 45","94"],["Tổng","1 566","Cá thể"],["Tần số","94 / 1 566","≈ 6%"]],"Làm tròn đến phần trăm nguyên"));
  S(8,place,phases);
  S(9,A("Tìm số con có kiểu gene Ab/ab",()=>parent("AB","ab","ab","ab","1 500 con, f = 8%")),branch("Mỗi loại tái tổ hợp chiếm 4%","120 con mới",["Ab","60 con"],["aB","60 con"],"Chỉ nhóm đầu tiên có kiểu gene cần tìm"));
  S(10,branch("Xét 500 tế bào sinh tinh","500 tế bào",["80","Đổi một lần"],["Còn lại","Không đổi"],"Đếm sản phẩm mang tổ hợp mới"),
    trio("Tính tỉ lệ tinh trùng tái tổ hợp",[["Tái tổ hợp","80 × 2","160"],["Tất cả","500 × 4","2 000"],["Tần số","160 / 2 000","8%"]],"Đơn vị cần nhập là phần trăm"));

  window.BIO12_ART.more = {phase:phases,cells,tomato:A("Bốn ô của phép lai ở cà chua",F.tomato)};
  teach("b11-s2",A("Giao tử của ruồi cái F₁ ứng với từng kiểu hình con",()=>fliesXY(["BV","bv","Bv","bV"])),germ,flyPct,newComb);
  teach("b11-s3",A("Khoảng cách bản đồ qua các mốc",F.map),measured,A("Định vị gene giữa hai chỉ thị",()=>map("M₁","G","M₂","2 cM","3 cM","G nằm giữa M₁ và M₂",.4)));
  teach("b11-s4",peas,A("Trên một cặp NST, B và V có thể được truyền cùng nhau",F.male),independent);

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
