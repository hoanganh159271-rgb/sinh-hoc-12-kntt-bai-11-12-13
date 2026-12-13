// Sơ đồ theo dữ kiện đề. Chỉ phần lời giải mới mở các bước và kết quả.
(() => {
  "use strict";
  const {art:A,add,points,compare,route,split,pair,fly,edit,card,bands,counts,person,scale,
    fork,map,blankSquare,square,b,r,glyph}=window.BIO12_ART;
  const reg=(lesson,type="mcq")=>(num,...figures)=>add(`b${lesson}-core-${type}-${String(num).padStart(2,"0")}`,...figures);
  const topic=(section,i)=>points["b"+section][i];
  const row=(title,...parts)=>A(title,()=>compare(...parts));
  const flow=(title,...parts)=>A(title,()=>route(...parts));
  const tag=name=>()=>card(-63,-24,126,48,name);
  const strand=(seq,em="")=>()=>bands(seq,em,.91);
  const ch=(x,y)=>()=>pair(x,y,136);
  const rods=(data,i=-1)=>()=>counts(data,1,i);
  const puzzle=["question","Kết quả nào?"];
  const species=(num,type)=>[tag(num),type];
  const M=reg(11), H=reg(11,"tf"), S=reg(11,"short");
  const F1=[ch("BV","bv"),"F₁ dị hợp"];
  const tester=[ch("bv","bv"),"Cá thể lặn"];
  const test=row("Đọc từng cặp allele trên hai NST tương đồng",F1,tester);
  const trait=row("Mỗi gene quy định một tính trạng trong phép lai",["fly","Màu thân","B hoặc b"],["fly","Độ dài cánh","V hoặc v"]);
  const recombined=A("Hai kiểu hình khác bố mẹ",()=>split(["Bv/bv · Xám, cụt",fly(0,-4,.69,false,true)],["bV/bv · Đen, dài",fly(0,-4,.69,true,false)],"Giao tử mới từ ruồi cái là Bv và bV"));
  M(1,row("Phân biệt các quan sát trong lịch sử di truyền học",["eye","Màu mắt"],["fly","Ruồi giấm"],["pea","Cây đậu"]),trait);
  M(2,row("Tìm tổ hợp allele con nhận từ hai dòng thuần",[ch("BV","BV"),"Dòng 1"],[ch("bv","bv"),"Dòng 2"]),topic("11-s1",0));
  M(3,flow("Đọc các allele có mặt ở ruồi cái",[ch("mn","mn"),"Ruồi cái"],["question","Loại trứng?"]),
    flow("Cả hai NST mang cùng tổ hợp",[ch("mn","mn"),"Hai NST"],[strand("mn"),"Một loại trứng"]));
  M(4,row("Hai kiểu hình quan sát thấy",["fly","Thân xám","Cánh dài"],[()=>fly(0,0,.68,true,true),"Thân đen","Cánh cụt"]),topic("11-s4",1));
  M(5,test,topic("11-s1",2));
  M(6,row("Xác định vị trí của hai gene chi phối tính trạng",["fly","Ruồi giấm"],["chart","Bộ NST"],["question","Vị trí?"]),
    row("B và V cùng nằm trên một NST thường",F1,["pair","Một cặp NST thường"]));
  M(7,flow("Theo dấu tính trạng trong chọn giống",["question","Chỉ thị"],["gene","Gene đích"],["plant","Cây cần chọn"]),topic("11-s1",3));
  M(8,row("Hai gene có lợi đang ở hai NST khác nhau",[strand("AMB","M"),"NST thứ nhất"],[strand("XNY","N"),"NST thứ hai"]),
    row("Sau chuyển đoạn, M và N có thể cùng được truyền",[strand("AMNY","MN"),"M và N cùng NST"],["plant","Tổ hợp mong muốn"]));
  M(9,flow("Theo dõi hai locus trong giảm phân",F1,["question","Các tổ hợp mới?"]),topic("11-s2",1));
  M(10,flow("Dùng kết quả quan sát ở đời con",["fly","Các kiểu hình"],[tag("f (%)"),"Tần số"],["question","Ứng dụng?"]),topic("11-s3",0));
  M(11,row("Theo dõi vị trí B và V trước trao đổi chéo",F1,["question","Vị trí sau trao đổi?"]),
    row("Các locus giữ vị trí dù tổ hợp allele thay đổi",[ch("BV","bv"),"Tổ hợp gốc"],[ch("Bv","bV"),"Hai chromatid mới"]));
  M(12,test,recombined);
  M(13,row("Cùng xét ba mốc trên một NST",["report","Bản đồ liên kết"],["lens","Bản đồ vật lí"]),topic("11-s3",1));
  M(14,row("Hai hệ thí nghiệm",["pea","Mendel","Đậu Hà Lan"],["fly","Morgan","Ruồi giấm"]),topic("11-s4",2));
  H(1,row("Đọc riêng từng thí nghiệm",["flower","Đậu ngọt","F₂"],["fly","Ruồi giấm đực","Lai phân tích"]),
    row("Hai nhóm giống bố mẹ nhiều hơn dự đoán",[tag("9 ∶ 3 ∶ 3 ∶ 1"),"Độc lập"],["flower","Đậu ngọt","Lệch dự đoán"]),
    trait,flow("Ở ruồi giấm đực, hai tổ hợp ban đầu được giữ lại",F1,[tag("BV • bv"),"Hai loại tinh trùng"]),topic("11-s1",2));
  const distances=A("So sánh hai tần số cùng lấy A làm mốc",()=>scale([["A–B",.32,"8%"],["A–C",.8,"20%",b]],"Hai thanh biểu diễn tần số, chưa cho thứ tự gene"));
  H(2,distances,A("Hai nhóm tái tổ hợp chiếm tối đa một nửa",()=>scale([["Tái tổ hợp",.5,"≤ 50%",r],["Toàn bộ",1,"100%"]],"Ở giới hạn 50%, hai nhóm gốc cũng chiếm 50%")),
    topic("11-s3",2),distances,recombined);
  S(1,flow("Từ bộ lưỡng bội tìm số nhóm liên kết",species("2n = 20","Tế bào"),["question","Số nhóm?"]),
    flow("Mỗi loại NST trong bộ đơn bội ứng với một nhóm",species("20 : 2","Ghép cặp"),species("n = 10","10 nhóm")));
  S(2,row("Một lần trao đổi chéo giữa D và E",[ch("De","dE"),"Trước giảm phân"],["question","Số giao tử mới?"]),
    row("Hai trong số bốn chromatid đổi đoạn",[ch("De","dE"),"Hai tổ hợp cũ"],[ch("DE","de"),"Hai tổ hợp mới"]));
  S(3,A("Tìm khoảng cách hai mốc ngoài",()=>map("G","H","K","10 cM","6 cM","Bỏ qua trao đổi chéo kép và nhiều lần",10/16)),
    A("Cộng hai đoạn kề nhau",()=>map("G","H","K","10 cM","6 cM","GK = 16 cM, tương ứng gần 16% theo giả thiết",10/16)));
  const groups=foot=>A("Số con ở bốn nhóm của phép lai phân tích",()=>scale([["Gốc 1",1,240],["Gốc 2",1,240],["Tái tổ hợp 1",.125,30,r],["Tái tổ hợp 2",.125,30,r]],foot));
  S(4,groups("Lấy những nhóm nào để tính tử số?"),groups("f = (30 + 30) : (240 + 240 + 30 + 30) × 100% ≈ 11,1%"));

  const D=reg(12), J=reg(12,"tf"), U=reg(12,"short");
  const base=[rods([2,2,2]),"Lưỡng bội","2n = 6"];
  const plus=[rods([2,3,2],1),"Thể ba","2n + 1 = 7"];
  const tri=[rods([3,3,3]),"Tam bội","3n = 9"];
  const multi=row("Thêm một chiếc và thêm cả bộ ở loài 2n = 6",plus,tri);
  const seq=[strand("ABCD","B"),"Đoạn B được xét"];
  const cut=row("So sánh từng đoạn với trình tự ban đầu",seq,["question","Thay đổi nào?"]);
  D(1,row("Từ phân tử đến bộ NST",["dna","DNA"],["single","Một NST"],["chart","Bộ NST"]),
    row("Hai nhóm biến đổi ở cấp độ NST",[strand("ABBD","B"),"Cấu trúc","Trật tự các đoạn"],[rods([2,3],1),"Số lượng","Đếm số chiếc"]));
  D(2,cut,row("Đối chiếu với trình tự ABCD",[strand("ACD"),"Mất B"],[strand("ABBCD","B"),"Lặp B"],[strand("ACBD","CB"),"Đảo BC"],[strand("ACDB","B"),"Chuyển B"]));
  D(3,flow("Sau khi lặp đoạn B, trình tự sẽ thay đổi ra sao?",seq,puzzle),
    A("B xuất hiện thêm một lần",()=>edit("ABCD","ABBCD","B","Có thêm một bản sao của B")));
  D(4,row("Theo dấu đoạn B trên NST ban đầu",seq,[strand("XYZ"),"NST khác"]),
    row("Hai vị trí mới có thể có của B",[strand("ACDB","B"),"Trong cùng NST"],[strand("XYBZ","B"),"Sang NST khác"]));
  D(5,row("Xác định biến đổi liên quan đến hội chứng",["chart","Bộ NST"],["lens","Vùng bị biến đổi"]),topic("12-s2",0));
  D(6,flow("Giải thích nguồn gốc các gene có quan hệ họ hàng",["gene","Gene tổ tiên"],puzzle,["many","Nhiều bản sao"]),topic("12-s5",0));
  D(7,row("So sánh số chiếc ở mỗi nhóm",[rods([2,3,2],1),"Trường hợp 1"],[rods([3,3,3]),"Trường hợp 2"]),multi);
  D(8,row("Mỗi màu tương ứng với một loại NST",base,[rods([3,3,3]),"Bao nhiêu bộ n?"]),row("Cả ba nhóm cùng tăng một chiếc",base,tri));
  D(9,flow("Ví dụ ở loài có ba cặp NST",base,species("2n + 1","Thay đổi gì?")),row("Chỉ nhóm ở giữa có thêm một chiếc",base,plus));
  D(10,flow("Cùng giảm hai NST, cần biết giảm ở cặp nào",base,species("2n − 2","Cặp bị tác động?")),
    row("Thể không khác với thể một kép",[rods([2,0,2]),"Thể không","2n − 2"],[rods([1,1,2]),"Thể một kép","2n − 1 − 1"]));
  D(11,row("Tách phần NST thường và giới tính",species("44","NST thường"),species("XO","Đọc chữ O")),
    flow("O biểu thị vị trí thiếu một NST",species("44 + X","Chỉ một X"),species("45,X","Turner")));
  D(12,flow("Liên hệ khả năng sinh sản với sự hình thành hạt",["plant","Cây ăn quả"],["question","Bộ NST?"],["flower","Khả năng tạo hạt"]),
    flow("Ba chiếc mỗi nhóm khó phân li đều",[rods([3,3]),"Tam bội"],["spindle","Giảm phân"],["few","Ít giao tử","cân bằng"]));
  const problemI=flow("Theo dõi lần phân bào xảy ra sự cố",["cell","Tế bào mẹ"],["pair","Lần I","Không phân li"],["spindle","Lần II","Bình thường"]);
  D(13,flow("Chỉ xét cặp NST giới tính",species("XY","Tế bào mẹ"),["question","Tinh trùng?"]),
    A("X và Y cùng về một cực ở lần I",()=>fork("Tế bào XY",[["XY","XY  •  XY"],["O","O  •  O"]],"Mỗi nhánh cho hai tinh trùng")));
  D(14,row("Đếm số chiếc trước và sau đột biến",species("2n = 48","Bình thường"),species("47","Quan sát")),
    flow("Thiếu một NST so với 2n",species("48 − 1","Còn 47"),species("2n − 1","Thể một")));
  J(1,row("Đọc số bản sao và trật tự của các đoạn",seq,["lens","Vị trí biến đổi"]),
    topic("12-s2",0),topic("12-s1",1),
    row("Phân biệt hai tiêu chí",["cell","Sức sống","Có thể vẫn sống"],["few","Khả năng sinh sản","Có thể giảm"]),topic("12-s1",2));
  J(2,row("So sánh hai dạng của cùng một loài cây",["plant","Dạng lưỡng bội"],["plant","Dạng đa bội"]),
    row("Ví dụ dâu tằm đa bội",["plant","Cây lưỡng bội"],[()=>glyph("plant",0,0,1.27),"Cây đa bội","Thường lớn hơn"]),
    flow("Biến đổi có lợi có thể được giữ lại",["plant","Biến dị"],["lens","Chọn lọc"],["cabbage","Đặc điểm tốt"]),
    flow("Sự truyền biến đổi qua sinh sản",["variant","Biến đổi"],["cell","Giao tử"],["pair","Hợp tử"]),
    row("Phạm vi gặp đa bội",["plant","Thực vật","Phổ biến"],["cell","Một số động vật","Cũng có thể gặp"]));
  U(1,problemI,topic("12-s3",0));
  U(2,flow("Chỉ một nhánh xảy ra sự cố",["cell","Tế bào mẹ"],["spindle","Lần I","Bình thường"],["question","Lần II","Một nhánh lỗi"]),topic("12-s3",1));
  U(3,flow("Sau phân li, các NST ở cùng một nhân",species("2n = 12","Phôi"),["question","Số NST đơn?"]),
    flow("Cả hai nhóm NST cùng nằm trong một nhân",species("12 + 12","Sau phân li"),species("4n = 24","Tứ bội")));
  U(4,flow("Mỗi lần mất trọn một cặp",species("2n = 24","Lưỡng bội"),["question","Số cách chọn?"]),
    row("Phân biệt số dạng và số chiếc",species("24 : 2 = 12","Số cặp có thể mất"),species("24 − 2 = 22","Số NST còn lại")));

  const P=reg(13), K=reg(13,"tf"), V=reg(13,"short");
  const symbol=(female,shaded)=>()=>person(0,0,female,shaded,1.85);
  const filled=symbol(false,true), plain=symbol(true,false);
  const ask=["chat","Tư vấn"];
  const lab=["tube","Mẫu dịch ối"];
  const report=["report","Kết quả"];
  const decisions=topic("13-s3",1);
  const changes=topic("13-s4",0);
  const testResult=flow("Mẫu chỉ được xét theo phạm vi xác định",lab,["lens","Phân tích"],["report","Một số bất thường"]);
  const needs=row("Ba khía cạnh của biểu hiện gene",["target","Đúng nơi"],["time","Đúng lúc"],["balance","Đủ lượng"]);
  const hormone=flow("Tác động ở cấp độ nào?",["protein","Insulin","Protein"],["patient","Người nhận"]);
  P(1,row("Các nguồn thông tin khi tìm hiểu một tính trạng",["kin","Gia đình"],["cell","Tế bào"]),row("Chọn phương pháp theo dữ kiện",["pedigree","Phân tích phả hệ"],["chart","Di truyền tế bào"]));
  P(2,row("Đọc hình dạng và màu tô",[filled,"Kí hiệu trong đề"],["question","Ý nghĩa?"]),
    row("Hình vuông chỉ nam",[symbol(false,false),"Không biểu hiện"],[filled,"Có biểu hiện"]));
  P(3,row("Đọc hình dạng và màu tô",[plain,"Kí hiệu trong đề"],["question","Ý nghĩa?"]),
    row("Hình tròn chỉ nữ",[plain,"Không biểu hiện"],[symbol(true,true),"Có biểu hiện"]));
  P(4,row("Hai nhóm trên NST đồ",species("22 cặp","NST thường"),["question","NST giới tính?"]),
    row("NST đồ 46,XY",species("22 × 2","44 NST thường"),species("X + Y","2 NST giới tính")));
  P(5,flow("Chọn cách tìm một bất thường số lượng",["patient","Người được xét"],["question","Phương pháp?"],["report","Kết quả"]),topic("13-s3",0));
  P(6,row("Hai yếu tố cùng tác động đến sự phát triển",["gene","Kiểu gene"],["food","Môi trường"]),topic("13-s1",0));
  P(7,flow("Ai có thể cần thông tin về nguy cơ?",["question","Đối tượng?"],ask),
    row("Các đối tượng của tư vấn di truyền",["patient","Người bệnh"],["health","Nguy cơ","của bản thân"],["kin","Nguy cơ","ở đời con"]));
  P(8,row("Ai cung cấp thông tin và ai quyết định?",ask,["two","Cặp vợ chồng"]),decisions);
  P(9,flow("Xác định mục đích của xét nghiệm",lab,["lens","Phân tích"],puzzle),testResult);
  P(10,flow("Đi ngược từ con về bố mẹ",species("ss","Kiểu gene con"),species("1/4","Xác suất"),["question","Bố mẹ?"]),
    A("Ss × Ss có một ô ss trong bốn ô đồng khả năng",()=>square(["S","s"],["S","s"],["SS","Ss","Ss","ss"],["Không bệnh","Mang s","Mang s","Mắc bệnh"],[3])));
  P(11,flow("Đọc phạm vi của một kết quả âm tính",lab,["report","Âm tính"],["question","Kết luận?"]),testResult);
  P(12,flow("Tìm hướng can thiệp được nhắc đến trong bài",["variant","Gene liên quan"],puzzle),changes);
  P(13,hormone,flow("Phân biệt khâu tạo sản phẩm với khâu sử dụng",["dna","Công nghệ","DNA tái tổ hợp"],["protein","Sản phẩm","Insulin"],["patient","Nhận protein"]));
  P(14,flow("Gene có mặt và gene biểu hiện là hai vấn đề khác nhau",["gene","Có gene"],["protein","Sản phẩm"],["question","Phù hợp?"]),needs);
  K(1,row("So sánh bộ ba trên mạch mã hoá",[strand("GAG","A"),"Trước"],[strand("GTG","T"),"Sau"]),
    A("Chỉ nucleotide ở giữa thay đổi",()=>edit("GAG","GTG","AT","Mạch mã hoá đổi A thành T, độ dài không đổi")),
    row("Đọc bộ ba tương ứng trên mRNA",[strand("GAG","A"),"GAG","Glutamic acid"],[strand("GUG","U"),"GUG","Valine"]),
    row("Phân biệt dị hợp và đồng hợp",[tag("HbA/HbS"),"Còn tạo HbA"],[tag("HbS/HbS"),"Hai allele HbS"]),
    topic("13-s1",2));
  K(2,row("So sánh mục tiêu của từng ứng dụng",["gene","Gene"],["protein","Protein"],["food","Dinh dưỡng"]),
    flow("Một số bệnh có nguyên nhân ở một gene",["variant","Một gene"],["target","Đích can thiệp"]),
    row("Phân biệt đối tượng của ứng dụng",["plant","Cây trồng"],["patient","Người bệnh"]),
    flow("Vai trò của thông tin trong chọn thuốc",report,["health","Chọn thuốc"],["protein","Đích là protein"]),
    row("Điều chỉnh môi trường dinh dưỡng",["food","Chế độ ăn thay đổi"],["gene","Gene giữ nguyên"]));
  V(1,row("Chú ý riêng nhóm 21",["triple","Nhóm 21"],["question","Tổng số NST?"]),topic("13-s3",0));
  V(2,row("Thông tin nào trả lời đúng câu hỏi?",species("47","Tổng số NST"),species("XXY","Nhóm giới tính")),
    flow("Chỉ đếm các NST giới tính",species("X + X + Y","Đọc kí hiệu"),species("2 + 1 = 3","Số chiếc")));
  V(3,flow("Đếm số chiếc sau khi mất một phần cánh ngắn",["pair","Cặp số 5"],["question","Tổng số NST?"]),topic("12-s2",0));
  V(4,A("Lập bảng cho một lần sinh trước",()=>blankSquare(["A","a"],["A","a"])),
    flow("Nhân xác suất hai lần sinh độc lập",species("1/4","Con đầu aa"),species("1/4","Con sau aa"),species("1/16","Cả hai aa")));
})();
