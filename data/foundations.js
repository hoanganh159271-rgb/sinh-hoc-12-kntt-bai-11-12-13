// Ôn nền tảng. Nguồn và vị trí của từng câu được lưu cùng dữ liệu để đối chiếu.
// Nội dung được diễn đạt lại. Mã câu ổn định, độc lập với vị trí trong bộ ôn.
(() => {
  "use strict";
  const sources = {
    lk: ["Tự Học 365 · Liên kết gene", "https://tuhoc365.vn/sinh-12-kn/bai-tap-lien-ket-gene/"],
    hv: ["Tự Học 365 · Hoán vị và bản đồ", "https://tuhoc365.vn/sinh-12-kn/bai-tap-hoan-vi-gene/"],
    v11: ["VietJack · Bài 11, phần 1", "https://khoahoc.vietjack.com/thi-online/201-cau-trac-nghiem-sinh-hoc-12-ket-noi-tri-thuc-bai-11-dung-sai-tra-loi-ngan-co-dap-an/215548"],
    ts: ["Tuyensinh247 · Bài 958523", "https://tuyensinh247.com/bai-tap-958523.html"],
    ct: ["Tự Học 365 · Cấu trúc NST", "https://tuhoc365.vn/sinh-12-kn/bai-tap-dot-bien-nhiem-sac-the/"],
    sl: ["Tự Học 365 · Số lượng NST", "https://tuhoc365.vn/sinh-12-kn/bai-tap-dot-bien-so-luong-nst/"],
    v12: ["VietJack · Bài 12, phần I", "https://www.vietjack.com/sinh-hoc-12-kn/trac-nghiem-bai-12-dot-bien-nhiem-sac-the.jsp"],
    kh: ["Kênh Học Tập · Bài 12", "https://kenhhoctap.edu.vn/node/218604"],
    ph: ["Tự Học 365 · Phả hệ", "https://tuhoc365.vn/sinh-12-kn/bai-tap-di-truyen-hoc-nguoi/"],
    tv: ["Tự Học 365 · Y học tư vấn", "https://tuhoc365.vn/sinh-12-kn/bai-tap-y-hoc-tu-van/"],
    lp: ["Tự Học 365 · Liệu pháp gene", "https://tuhoc365.vn/sinh-12-kn/bai-tap-lieu-phap-gene/"],
    v13: ["VietJack · Bài 13, phần I", "https://www.vietjack.com/sinh-hoc-12-kn/trac-nghiem-bai-13-di-truyen-hoc-nguoi-va-di-truyen-y-hoc.jsp"],
    de: ["Thư viện Nhà trường · Đề 2", "https://thdongladonghung.thuviennhatruong.edu.vn/thuviendientu_moi/sach-367736-de-on-tap-sinh-hoc-lop-12-chuyen-de-di-truyen-hoc-nguoi-va-di-truyen-y-hoc-de"],
    dn: ["VietJack · Câu 726706", "https://vietjack.me/cau-hoi/dang-dot-bien-so-luong-nst-gay-ra-hoi-chung-dao-la-a-the-mot-o-cap-nst-23-co-45-nst-726706.html"],
    al: ["VietJack · Câu 2663194", "https://khoahoc.vietjack.com/question/2663194/o-nguoi-tinh-trang-benh-bach-tang-do-gene-lan-tren-nst-thuong-quy-dinh"]
  };
  const levels = {N:"Nhận biết", T:"Thông hiểu", V:"Vận dụng"};
  function source(ref) {
    const [key, num] = ref.split("/");
    const [name, sourceUrl] = sources[key];
    return { sourceUrl, sourceLabel: name + (num ? " · Câu " + num : "") };
  }
  function item(id, level, section, ref, prompt, hint) {
    const [lesson, type, index] = id.split("/");
    return { id: `${lesson}-core-${type}-${index}`, lesson, type, level:levels[level],
      target:lesson+"-s"+section, set:"core", prompt, hint, ...source(ref) };
  }
  // Các cặp [phương án, lí do] theo thứ tự A–D của nguồn. order điều chỉnh thứ tự trên web.
  function mc(id, level, section, ref, key, order, prompt, hint, ...rows) {
    const ordered = [...order].map(c=>rows["ABCD".indexOf(c)]);
    window.BIO12_QUIZ.push({...item(id,level,section,ref,prompt,hint),
      answer:order.indexOf(key), options:ordered.map(r=>r[0]), reasons:ordered.map(r=>r[1]),
      originNote:order.indexOf(key)==="ABCD".indexOf(key) ?
        `Đã rút gọn đề. Đáp án ${key} giữ nguyên vị trí so với nguồn.` :
        `Đã rút gọn và đổi thứ tự. Phương án ${"ABCD"[order.indexOf(key)]} ở đây tương ứng với ${key} trong đề gốc.` });
  }
  // Một cụm gồm bốn ý từ đề gốc hoặc bốn phương án có chỉ rõ câu và vị trí.
  function tf(id, section, ref, sourceNote, prompt, hint, ...rows) {
    const q=item(id,"T",section,ref,prompt,hint);
    q.originNote=sourceNote;
    q.statements=rows.map(([text, answer, explain, sub, original],i)=>({
      label:"abcd"[i], text, answer, explain, target:q.lesson+"-s"+sub, original
    }));
    window.BIO12_QUIZ.push(q);
  }
  function sa(id, level, section, ref, prompt, hint, unitHint, answer, explanation, originNote) {
    const acceptedAnswers = [answer];
    if(unitHint.includes("%")) acceptedAnswers.push(answer+"%");
    window.BIO12_QUIZ.push({...item(id,level,section,ref,prompt,hint),
      displayAnswer:answer, acceptedAnswers, explanation, unitHint, originNote});
  }

  // Bài 11. Tách màu mắt (liên kết giới tính) khỏi thí nghiệm về thân và cánh.
  mc("b11/mcq/01","N","1-parent","lk/3","A","CBAD",
    "Trong thí nghiệm về liên kết gene (SGK, Hình 11.1), Morgan theo dõi hai đặc điểm nào?",
    "Xác định đối tượng thí nghiệm trước, rồi phân biệt hai thí nghiệm khác nhau trên cùng đối tượng.",
    ["Màu thân và độ dài cánh ở ruồi giấm.","Hai đặc điểm ứng với hai cặp allele B/b và V/v."],
    ["Màu mắt ở hai giới của ruồi giấm.","Thí nghiệm mắt trắng và mắt đỏ giúp nghiên cứu sự di truyền liên kết với giới tính."],
    ["Màu hoa và dạng hạt phấn ở đậu ngọt.","Đó là ví dụ đậu ngọt ở phần mở đầu bài."],
    ["Màu và dạng hạt đậu Hà Lan.","Đây là những tính trạng trong nghiên cứu của Mendel."]);
  mc("b11/mcq/02","N","1-parent","lk/4","A","ACDB",
    "Lai hai dòng ruồi thuần chủng BV/BV và bv/bv. B quy định thân xám, V quy định cánh dài, đều trội hoàn toàn. F₁ biểu hiện thế nào?",
    "Tìm giao tử duy nhất của mỗi dòng rồi ghép lại trước khi đọc kiểu hình.",
    ["Đều xám, cánh dài.","Mọi con đều nhận BV và bv, nên đều biểu hiện hai tính trạng trội."],
    ["Bốn kiểu hình ngang nhau.","Mỗi bố mẹ thuần chủng chỉ tạo một loại giao tử ở hai locus."],
    ["Một nửa xám dài, một nửa đen cụt.","Tỉ lệ này có thể gặp khi lai phân tích ruồi đực F₁."],
    ["Đều đen, cánh cụt.","Mỗi con đều có B và V nên hai tính trạng lặn không biểu hiện."]);
  mc("b11/mcq/03","N","1-test","lk/6","B","ACDB",
    "Ruồi cái dùng để lai phân tích có hai NST cùng mang mn. Xét hai locus này, nó tạo được những loại trứng nào?",
    "Đọc từng hàng trong kí hiệu mn/mn. Kiểm tra có allele nào khác nhau giữa hai hàng.",
    ["MN, Mn, mN và mn.","Kiểu gene của ruồi mẹ không chứa M hay N."],
    ["Chỉ mn.","Mỗi trứng đều nhận m và n dù nhận NST nào trong cặp."],
    ["Không có trứng.","Cá thể đồng hợp vẫn giảm phân tạo giao tử."],
    ["Mn và mN.","Đổi đoạn giữa hai tổ hợp giống nhau không sinh ra M hay N."]);
  mc("b11/mcq/04","N","1-result","v11/2","A","BADC",
    "Ở phép lai của Morgan, thân xám đi cùng cánh dài, thân đen đi cùng cánh cụt. Sự di truyền cùng nhau này được gọi là gì?",
    "Đề hỏi quan hệ di truyền giữa hai tính trạng, không hỏi tính trội của mỗi tính trạng.",
    ["Liên kết gene.","Hai locus cùng trên một NST có thể được truyền cùng nhau."],
    ["Phân li độc lập.","Mô hình này dự đoán cả hai tổ hợp chéo với tỉ lệ ngang hai tổ hợp gốc khi lai phân tích."],
    ["Tương tác gene.","Tương tác nói đến nhiều gene cùng chi phối một tính trạng."],
    ["Di truyền giới tính.","Màu thân và dạng cánh ở đây do các gene trên NST thường quy định."]);
  mc("b11/mcq/05","N","1-result","v11/8","C","CBDA",
    "Trong thí nghiệm liên kết của Morgan, lai ruồi đực F₁ xám dài BV/bv với ruồi cái đen cụt bv/bv. Kết quả lí thuyết là gì?",
    "Chú ý giới tính của ruồi dị hợp và số loại giao tử mà con lặn tạo được.",
    ["Toàn xám dài.","Ruồi đực vẫn có thể truyền bv."],
    ["Ba xám dài, một đen cụt.","Tỉ lệ 3 ∶ 1 có thể xuất hiện khi cả hai bên cùng dị hợp liên kết hoàn toàn."],
    ["Một xám dài, một đen cụt.","Ruồi đực cho BV và bv ngang nhau. Ghép với bv của mẹ cho hai nhóm theo tỉ lệ 1 ∶ 1."],
    ["Toàn đen cụt.","Một nửa số con nhận BV từ bố nên biểu hiện cả hai tính trạng trội."]);
  mc("b11/mcq/06","N","1-parent","lk/12","D","BCDA",
    "Trong thí nghiệm của Morgan trên ruồi giấm, hai gene quy định màu thân và độ dài cánh nằm ở đâu?",
    "Phân biệt gene liên kết với nhau và gene liên kết với giới tính.",
    ["DNA ti thể.","Ví dụ này theo dõi các gene trong nhân được truyền từ cả bố và mẹ."],
    ["Vùng riêng của NST X.","Đó là trường hợp liên kết với X, khác với hai locus trong thí nghiệm này."],
    ["Hai cặp NST khác nhau.","Hai cặp khác nhau sẽ phân li độc lập trong giảm phân bình thường."],
    ["Cùng một NST thường.","B và V cùng nằm trên một NST thường của dòng thuần xám dài."]);
  mc("b11/mcq/07","N","1-marker","lk/11","C","BCAD",
    "Trong chọn giống nhờ liên kết gene, chỉ thị phân tử dùng để theo dõi gene mong muốn thường là gì?",
    "Tìm dấu hiệu di truyền có thể dùng để sàng lọc trước khi thấy tính trạng.",
    ["Gene đích được tách ra để chuyển đi.","Chọn nhờ chỉ thị không đòi hỏi chuyển gene đích."],
    ["Enzyme chỉ quan sát ở cây trưởng thành.","Chỉ thị DNA có thể được theo dõi từ giai đoạn cây con."],
    ["Trình tự DNA liên kết chặt với gene đích.","Ít tái tổ hợp giữa hai vị trí nên dấu hiệu này giúp dự đoán allele đi kèm."],
    ["Sơ đồ khoảng cách tính bằng cM.","Bản đồ mô tả vị trí tương đối của các dấu mốc."]);
  mc("b11/mcq/08","T","1-marker","lk/18","A","DBCA",
    "Trong ví dụ chọn giống bằng chuyển đoạn ở Bài 11, mục đích sắp xếp lại các gene có lợi là gì?",
    "So sánh khả năng truyền chung khi hai gene ở cùng một NST và khi chúng ở khác cặp.",
    ["Đưa nhiều gene có lợi lên cùng NST.","Liên kết giúp các tổ hợp mong muốn có cơ hội được duy trì qua nhiều thế hệ."],
    ["Xoá mọi locus mang allele lặn.","Chuyển đoạn làm đổi vị trí, không tự xoá các allele lặn."],
    ["Biến NST thường thành X.","Mục đích chọn giống ở đây không liên quan đến xác định giới tính."],
    ["Tách chúng sang các cặp khác nhau.","Khi đó chúng có thể phân li độc lập và tổ hợp mong muốn dễ bị tách."]);
  mc("b11/mcq/09","N","2-mechanism","hv/1","D","BACD",
    "Mô tả nào đúng với hoán vị gene giữa hai locus liên kết?",
    "Theo dõi sự thay đổi của tổ hợp allele ở hai bên điểm trao đổi.",
    ["Các tổ hợp trên NST luôn giữ nguyên.","Đó là kết quả của liên kết hoàn toàn."],
    ["Hai cặp NST khác nhau phân li độc lập.","Đây là một cơ chế khác cũng tạo biến dị tổ hợp."],
    ["Một gene chuyển sang NST không tương đồng.","Trao đổi chéo trong bài xảy ra giữa các NST tương đồng."],
    ["Đổi đoạn tương ứng làm xuất hiện tổ hợp allele mới.","Hai chromatid không chị em có thể đổi đoạn giữa hai locus ở kì đầu I."]);
  mc("b11/mcq/10","N","2-effect","hv/5","D","DABC",
    "Hoán vị gene vừa tạo nguồn biến dị cho chọn giống và tiến hoá, vừa giúp làm việc gì?",
    "Xem có thể khai thác sự khác biệt về tần số tái tổ hợp giữa từng cặp locus ra sao.",
    ["Buộc mọi F₂ phân li 9 ∶ 3 ∶ 3 ∶ 1.","Tỉ lệ phụ thuộc phép lai và mức độ liên kết."],
    ["Giữ mọi tổ hợp có lợi luôn nguyên vẹn.","Trao đổi chéo có thể tách cả các allele có lợi."],
    ["Luôn gây mất đoạn hoặc đảo đoạn.","Trao đổi tương ứng có thể giữ nguyên lượng và trật tự DNA."],
    ["Xây dựng bản đồ liên kết.","Tần số tái tổ hợp giữa những locus gần nhau giúp ước tính khoảng cách di truyền."]);
  mc("b11/mcq/11","T","2-mechanism","hv/6","D","CDAB",
    "Sau một lần trao đổi chéo tương ứng giữa hai locus, vị trí của hai gene thay đổi thế nào?",
    "Xét riêng vị trí của gene và tổ hợp allele trên từng chromatid.",
    ["Cả hai gene đều bị mất.","Các đoạn tương ứng được trao đổi, không bị huỷ."],
    ["Hai gene chuyển sang hai cặp NST khác nhau.","Trao đổi diễn ra trong một cặp tương đồng."],
    ["Hai gene trở thành hai allele cùng locus.","Hai vị trí phân biệt vẫn được duy trì."],
    ["Vẫn trên cùng cặp NST, một số chromatid mang tổ hợp mới.","Hai trong bốn chromatid tham gia một lần trao đổi chéo."]);
  mc("b11/mcq/12","T","2-female","hv/10","A","BCAD",
    "Trong phép lai phân tích ruồi cái F₁ BV/bv của Morgan, hai kiểu hình nào cho thấy tái tổ hợp?",
    "Ghép mỗi giao tử mẹ với bv của bố rồi loại các tổ hợp đã có ở hai dòng thuần.",
    ["Xám cụt và đen dài.","Đó là con nhận Bv hoặc bV từ mẹ."],
    ["Cả bốn kiểu hình.","Hai tổ hợp gốc BV và bv vẫn xuất hiện."],
    ["Xám dài và xám cụt.","Xám dài do giao tử gốc BV tạo thành."],
    ["Xám dài và đen cụt.","Đây là hai kiểu hình xuất hiện ở các dòng thuần ban đầu."]);
  mc("b11/mcq/13","T","3-units","hv/11","A","CADB",
    "Đối chiếu bản đồ liên kết và bản đồ vật lí của cùng một đoạn NST. Điều gì được giữ nguyên?",
    "Tách câu hỏi “gene nào ở giữa” khỏi câu hỏi “khoảng cách đo bằng gì”.",
    ["Thứ tự gene, còn thước đo khoảng cách khác nhau.","Bản đồ liên kết dùng cM, bản đồ vật lí dùng số cặp nucleotide."],
    ["Cùng đơn vị, khác thứ tự gene.","Đổi cách đo không làm các locus đổi chỗ."],
    ["Bản đồ liên kết dùng bp, bản đồ vật lí dùng tần số tái tổ hợp.","Hai cách đo đã bị gán ngược."],
    ["Không có yếu tố chung để đối chiếu.","Cả hai đều biểu diễn các vị trí trên cùng đoạn NST."]);
  mc("b11/mcq/14","T","4-morgan","hv/13","A","DBAC",
    "Điều Morgan bổ sung vào cách giải thích di truyền của Mendel là gì?",
    "Tìm phương án giải thích được cả việc hai tính trạng hay đi cùng lẫn sự xuất hiện tổ hợp mới.",
    ["Gene trên NST có thể liên kết và tái tổ hợp.","Vị trí trên NST giải thích sự liên kết. Trao đổi chéo giải thích tổ hợp mới."],
    ["Các nhân tố tồn tại riêng và phân li.","Đây đã là một ý trong quan điểm của Mendel."],
    ["Đặc điểm của bố mẹ hoà lẫn ở con.","Các allele vẫn có thể được truyền riêng rẽ."],
    ["Mọi gene đều tạo thành một nhóm liên kết.","Các gene ở các cặp NST khác nhau có thể phân li độc lập."]);

  tf("b11/tf/01","1-result","lk","Ghép bốn phương án từ các câu 2, 7, 13, 20 của bộ Liên kết gene.",
    "Đối chiếu kết quả trên đậu ngọt với thí nghiệm lai phân tích ruồi đực F₁ BV/bv của Morgan. Ở ruồi, B quy định thân xám và V quy định cánh dài.",
    "Xét riêng kết quả quan sát, nguyên nhân và tỉ lệ từng tính trạng.",
    ["Ở đậu ngọt, hai nhóm có kiểu hình giống bố mẹ xuất hiện nhiều hơn dự đoán theo phân li độc lập.",true,"F₂ lệch khỏi 9 ∶ 3 ∶ 3 ∶ 1 theo hướng tăng các tổ hợp giống bố mẹ.","4-ratios","2A"],
    ["Màu thân và chiều dài cánh là một tính trạng duy nhất.",false,"Hai tính trạng do hai gene ở hai locus riêng chi phối dù chúng thường đi cùng nhau.","1-parent","7B"],
    ["Ruồi đực F₁ tạo bốn loại tinh trùng với tỉ lệ bằng nhau.",false,"Không có hoán vị ở ruồi giấm đực trong mô hình này. Chỉ có BV và bv.","1-result","13C"],
    ["Nếu chỉ xét màu thân của con lai phân tích thì xám và đen có tỉ lệ 1 ∶ 1.",true,"Một nửa nhận B từ bố và một nửa nhận b. Mẹ chỉ cho b.","1-test","20B"]);
  tf("b11/tf/02","3-map","hv","Ghép bốn phương án từ các câu 9, 12, 21, 22 của bộ Hoán vị gene và bản đồ.",
    "Khi đọc kết quả lai phân tích, một nhóm xét các tần số tái tổ hợp A–B bằng 8% và A–C bằng 20% trên cùng NST. Đánh giá các nhận định về cách dùng tần số hoán vị.",
    "Tách giới hạn của f, thông tin trên bản đồ và đối tượng của từng phép lai.",
    ["Trong mô hình lí thuyết thông thường, f không vượt 50%.",true,"Ở giới hạn 50%, hai nhóm tái tổ hợp cộng lại chiếm một nửa số giao tử.","3-long","9D"],
    ["Lập bản đồ làm bộ NST của giống nhân đôi sau mỗi phép lai.",false,"Bản đồ cung cấp thông tin dự đoán tổ hợp mới. Việc lập bản đồ không làm tăng số NST.","3-predict","12C"],
    ["Từ hai số liệu trên, A gần C hơn gần B trên bản đồ liên kết.",false,"Với các đoạn đang xét, 8% nhỏ hơn 20%, nên A gần B hơn.","3-map","21C"],
    ["Trong thí nghiệm Morgan, khi đổi sang lai phân tích ruồi cái F₁, xuất hiện thêm hai nhóm con có tỉ lệ nhỏ.",true,"Ở ruồi cái, tái tổ hợp tạo Bv và bV, mỗi loại có tỉ lệ kì vọng 8,5%.","2-female","22D"]);

  sa("b11/short/01","T","1-groups","ts","Một loài lưỡng bội có 2n = 20. Theo cách đếm thông thường, có bao nhiêu nhóm gene liên kết?",
    "Hai NST tương đồng mang cùng hệ locus. Hãy đếm số cặp.","Số nhóm","10",
    "Số nhóm tương ứng với n. Lấy 20 chia 2 được 10 nhóm.","Đổi câu lựa chọn sang điền số. Nguồn chọn C.");
  sa("b11/short/02","T","2-cells","hv/14","Một tế bào sinh tinh De/dE có đúng một trao đổi chéo giữa D và E. Trong bốn tinh trùng có bao nhiêu tinh trùng tái tổ hợp?",
    "Vẽ bốn chromatid rồi khoanh các chiếc trực tiếp đổi đoạn.","Số tinh trùng","2",
    "Hai chromatid tham gia tạo DE và de. Hai chiếc còn lại giữ De và dE.","Đổi sang điền số từ phương án B.");
  sa("b11/short/03","T","3-map","hv/19","Các gene theo thứ tự G–H–K, GH dài 10 cM và HK dài 6 cM. Theo cách tính gần đúng của đề, bỏ qua trao đổi chéo kép và nhiều lần, f giữa G và K bằng bao nhiêu phần trăm?",
    "Xác định mốc nằm giữa rồi cộng độ dài hai đoạn liên tiếp.","Nhập số %","16",
    "GK dài 10 + 6 = 16 cM. Khi bỏ qua trao đổi chéo nhiều lần, f xấp xỉ 16%. Với hai mốc xa, không thể luôn đổi trực tiếp như vậy.","Đổi sang điền số từ phương án C. Làm rõ giả thiết gần đúng của đề.");
  sa("b11/short/04","V","2-rate","hv/18","Lai phân tích cho 240, 240, 30 và 30 con thuộc bốn nhóm. Hai nhóm cuối là tái tổ hợp. Tính f theo phần trăm, làm tròn đến một chữ số thập phân.",
    "Tử số gồm các nhóm tái tổ hợp, mẫu số gồm tất cả các nhóm.","Nhập số % đến hàng phần mười","11,1",
    "Có 60 con tái tổ hợp trong 540 con. Tính 60/540 × 100% ≈ 11,1%.","Đổi sang điền số từ phương án A.");

  // Bài 12. Đọc dấu hiệu, phân loại rồi mới tính số NST.
  mc("b12/mcq/01","N","1","ct/1","B","CBDA",
    "Biến đổi ở cấp độ nào được gọi là đột biến nhiễm sắc thể (NST)?",
    "Xét cả cách sắp xếp các đoạn và số chiếc trong tế bào.",
    ["Chỉ số lượng NST.","Một đoạn bị mất vẫn là đột biến dù số chiếc giữ nguyên."],
    ["Cấu trúc hoặc số lượng NST.","Một nhóm làm thay đổi các đoạn, nhóm còn lại làm thay đổi số chiếc hoặc số bộ."],
    ["Mọi biến đổi kiểu hình.","Kiểu hình còn chịu tác động của môi trường khi vật chất di truyền không đổi."],
    ["Trình tự nucleotide trong một gene.","Đây là cách mô tả đột biến gene."]);
  mc("b12/mcq/02","N","1","ct/2","D","ACBD",
    "Dãy nào gồm đủ bốn dạng đột biến cấu trúc NST?",
    "Hình dung mỗi NST là một dãy đoạn có thứ tự.",
    ["Thay, thêm hoặc mất một cặp nucleotide.","Đó là các dạng đột biến điểm."],
    ["Hoán vị gene, liên kết gene, phân li độc lập.","Các hiện tượng này giải thích cách allele được truyền hoặc tổ hợp khi tạo giao tử."],
    ["Lệch bội, đa bội, thể ba, thể một.","Các thuật ngữ này đề cập đến số lượng NST."],
    ["Mất, lặp, đảo và chuyển đoạn.","Các dạng này lần lượt làm mất, tăng bản sao, đổi chiều hay đổi vị trí đoạn."]);
  mc("b12/mcq/03","N","1","ct/3","D","DABC",
    "Khi một đoạn chứa gene được lặp thêm trên một NST, điều gì xảy ra?",
    "So sánh số lần xuất hiện của đoạn đó trước và sau biến đổi.",
    ["Chỉ đảo thứ tự gene.","Đảo thứ tự trong một đoạn là dấu hiệu của đảo đoạn."],
    ["NST ngắn đi và mất gene.","Đó là hậu quả của mất đoạn chứa gene."],
    ["Các gene có lợi luôn được gom lại và cùng di truyền.","Lặp đoạn sao thêm một vùng sẵn có, không chọn lọc các gene theo lợi ích."],
    ["NST dài thêm, gene trong đoạn có thêm bản sao.","Vật chất di truyền của đoạn lặp được tính thêm một lần hoặc nhiều lần."]);
  mc("b12/mcq/04","T","1","ct/8","D","CADB",
    "Trong chuyển đoạn, đoạn NST có thể thay đổi vị trí như thế nào?",
    "Phân biệt việc dời một đoạn với việc sao thêm đoạn đó.",
    ["Xuất hiện thêm ở ngay cạnh bản cũ.","Có thêm bản sao là dấu hiệu lặp đoạn."],
    ["Đứt ra rồi bị mất hẳn.","Nếu không gắn trở lại thì đó là mất đoạn."],
    ["Chỉ chuyển sang một NST khác.","Cách hiểu này bỏ sót chuyển đoạn trên cùng một NST."],
    ["Dời trong một NST hoặc sang NST khác không tương đồng.","Tiêu chí là đoạn được gắn ở vị trí mới."]);
  mc("b12/mcq/05","T","2","ct/16","B","BDCA",
    "Hội chứng tiếng mèo kêu ở người thường liên quan đến biến đổi nào?",
    "Nhớ cách đọc kí hiệu 5p−. Chữ p chỉ cánh ngắn.",
    ["Đảo một đoạn của NST 5.","Đảo đoạn đơn thuần không làm mất vùng 5p."],
    ["Mất một phần cánh ngắn NST 5.","Dấu trừ trong 5p− chỉ phần vật chất di truyền bị thiếu."],
    ["Chuyển đoạn giữa NST 21 và 14.","Biến đổi này không mô tả việc thiếu một phần cánh ngắn NST 5."],
    ["Lặp đoạn làm giảm số mắt đơn.","Ví dụ về biến đổi số mắt đơn ở ruồi giấm không giải thích hội chứng ở người."]);
  mc("b12/mcq/06","T","5","ct/19","A","CBDA",
    "Họ gene globin ở người gồm nhiều gene có quan hệ họ hàng, hoạt động ở các giai đoạn khác nhau. Biến đổi nào tạo thêm bản sao ban đầu?",
    "Tìm cơ chế sao thêm một vùng mà vẫn giữ được bản gốc.",
    ["Lặp đoạn.","Các bản sao có thể tích lũy biến đổi khác nhau qua tiến hoá và dần phân hoá chức năng."],
    ["Mất đoạn.","Số bản sao của vùng bị mất giảm."],
    ["Đảo đoạn.","Đảo chiều một vùng không tự tạo thêm bản sao."],
    ["Đa bội.","Đa bội làm tăng số bộ NST, trong khi ví dụ xét sự nhân đôi một vùng chứa gene."]);
  mc("b12/mcq/07","N","3","sl/1","A","DACB",
    "Điểm phân biệt lệch bội với đa bội ở loài lưỡng bội là gì?",
    "Xác định đơn vị biến đổi là từng chiếc hay trọn bộ n.",
    ["Lệch bội thay đổi số chiếc ở một hoặc vài cặp, đa bội tăng số bộ n lên trên hai.","Ví dụ 2n + 1 chỉ thừa một chiếc, còn 3n thừa trọn một bộ so với 2n."],
    ["Lệch bội chỉ đổi cấu trúc, đa bội đổi số lượng.","Cả hai đều là biến đổi số lượng NST."],
    ["Lệch bội chỉ ở người, đa bội chỉ ở cây.","Cả hai hiện tượng đều có thể gặp ở nhiều nhóm sinh vật."],
    ["Lệch bội làm tăng số bộ, đa bội thêm hoặc bớt một chiếc.","Hai khái niệm bị đổi chỗ."]);
  mc("b12/mcq/08","N","4","sl/3","A","CDAB",
    "Với n là bộ đơn bội của loài lưỡng bội, cách viết nào mô tả thể đa bội cùng nguồn?",
    "Đếm xem có bao nhiêu bộ đơn bội nguyên vẹn.",
    ["k × n, với k nguyên và lớn hơn 2.","Các ví dụ đơn giản là 3n, 4n, 5n."],
    ["n + 1.","Chỉ thừa một chiếc so với n, chưa tăng trọn bộ."],
    ["Mọi bội số của n, kể cả 2n.","2n là trạng thái lưỡng bội bình thường của loài đang xét."],
    ["Hai NST tương đồng đổi đoạn ở giảm phân I.","Trao đổi chéo không làm tăng số bộ NST."]);
  mc("b12/mcq/09","N","3","sl/4","A","ACDB",
    "Kí hiệu 2n + 1 chỉ dạng nào và dấu cộng được hiểu ra sao?",
    "So sánh số chiếc của cặp bị biến đổi với một cặp bình thường.",
    ["Thể ba, thừa một NST.","Một cặp có ba chiếc, các cặp khác vẫn đủ hai chiếc."],
    ["Thể một, mất một NST.","Thiếu một chiếc được kí hiệu 2n − 1."],
    ["Thể không, thêm cả cặp.","Thể không thiếu cả hai chiếc của một cặp."],
    ["Thể tam bội, thêm cả bộ.","Thêm trọn bộ n vào 2n sẽ được 3n."]);
  mc("b12/mcq/10","T","3","sl/6","A","BCDA",
    "Ở thể không (2n − 2), hai NST bị thiếu thuộc về đâu?",
    "Cùng giảm hai chiếc nhưng có thể khác nhau về số cặp bị tác động.",
    ["Cùng một cặp tương đồng.","Một cặp không còn chiếc nào nên gọi là thể không."],
    ["Hai cặp, mỗi cặp mất một chiếc.","Đó là thể một kép, thường ghi 2n − 1 − 1."],
    ["Chỉ một NST kép, do có hai chromatid.","Một NST kép vẫn được đếm là một NST trước khi hai chromatid tách nhau."],
    ["Mất trọn bộ n.","Mất một bộ sẽ chỉ còn n, khác với mất một cặp."]);
  mc("b12/mcq/11","N","3","sl/7","C","BCAD",
    "Trong kí hiệu XO ở người, chữ O có ý nghĩa gì và liên quan đến hội chứng nào?",
    "Hãy đếm số NST giới tính thật sự có mặt.",
    ["Down, thừa một NST 21.","NST 21 là NST thường, không được kí hiệu bằng O."],
    ["Klinefelter, thừa một X.","Kiểu thường gặp trong hội chứng này là 47,XXY."],
    ["Turner, thiếu một NST giới tính.","XO là cách viết giản lược của 45,X. O biểu thị sự vắng mặt."],
    ["Turner, đảo đoạn ở NST giới tính.","Đảo đoạn là thay đổi thứ tự đoạn, không phải ý nghĩa của O."]);
  mc("b12/mcq/12","T","4","sl/13","A","CDAB",
    "Dạng biến đổi nào thường được khai thác để tạo giống cây ăn quả không hạt và vì sao?",
    "Liên hệ khả năng tạo giao tử cân bằng với số bộ chẵn hoặc lẻ.",
    ["Tam bội thường khó tạo giao tử cân bằng.","Ba chiếc tương đồng khó chia đều khi giảm phân. Khả năng tạo hạt thường giảm mạnh."],
    ["Thể không luôn mất hết gene tạo hạt.","Mất một cặp không đồng nghĩa với mất mọi gene liên quan đến hạt."],
    ["Thể ba luôn không có hạt.","Thừa một chiếc ở một cặp không tương đương có ba bộ."],
    ["Tứ bội luôn bất thụ.","Thể đa bội chẵn vẫn có thể tạo giao tử hữu thụ."]);
  mc("b12/mcq/13","T","3","v12/13","C","CABD",
    "Một tế bào sinh tinh XY có X và Y không phân li ở giảm phân I. Giảm phân II bình thường. Có những loại tinh trùng nào xét riêng NST giới tính?",
    "Theo dõi xem X và Y đi về cùng cực hay khác cực trong lần phân bào đầu.",
    ["XX, XY và O.","Hai chromatid của X vẫn tách bình thường ở lần II nên không tạo XX."],
    ["XX, Y và O.","X và Y cùng về một cực ở lần I nên không có loại chỉ mang Y."],
    ["XY và O.","Một tế bào con nhận cả X và Y, tế bào kia không nhận chiếc nào. Lần II tạo hai tinh trùng mỗi loại."],
    ["X, YY và O.","Kiểu YY gợi ý hai chromatid của Y không tách ở lần II."]);
  mc("b12/mcq/14","T","3","v12/15","A","BDCA",
    "Một loài cây có 2n = 48. Tế bào sinh dưỡng của cây đột biến có 47 NST. Hãy phân loại biến đổi.",
    "Lấy số NST quan sát được trừ số NST lưỡng bội.",
    ["Lệch bội.","47 = 48 − 1, phù hợp với thể một khi một cặp thiếu một chiếc."],
    ["Tự đa bội.","Số bộ cùng nguồn phải tăng lên trên hai."],
    ["Dị đa bội.","Đề không cho các bộ NST có nguồn gốc từ những loài khác nhau."],
    ["Thể ba.","Thể ba của loài này có 48 + 1 = 49 NST."]);

  tf("b12/tf/01","1","v12/10","Chuyển bốn phương án A–D của câu chọn phát biểu sai thành bốn nhận định. Đề gốc chọn C.",
    "Một nhóm phân loại các biến đổi cấu trúc NST. Xét từng biến đổi riêng lẻ, không kèm thêm hoặc mất vật chất di truyền ngoài biến đổi đã nêu.",
    "Theo dõi số bản sao, trật tự các đoạn và phân biệt sức sống với khả năng sinh sản.",
    ["Sinh vật vẫn có thể sống khi bị mất một đoạn NST.",true,"Hậu quả phụ thuộc kích thước và chức năng của vùng bị mất. Có trường hợp vẫn sống được.","2","10A"],
    ["Lặp đoạn chứa gene có thể làm tăng số bản sao gene trên NST thường hoặc NST giới tính.",true,"Cả hai loại NST đều có thể mang đoạn được sao thêm.","1","10B"],
    ["Dòng côn trùng mang chuyển đoạn được quan tâm trong kiểm soát sâu hại vì chuyển đoạn luôn gây chết.",false,"Một số chuyển đoạn làm giảm khả năng sinh sản mà cá thể vẫn sống. Từ “luôn” làm nhận định sai.","2","10C"],
    ["Đảo đoạn đơn thuần với hai điểm đứt nằm giữa các gene vẫn giữ đủ số lượng và thành phần gene.",true,"Đoạn được gắn lại theo chiều ngược. Thứ tự thay đổi nhưng không mất hoặc thêm bản sao.","1","10D"]);
  tf("b12/tf/02","5","sl","Ghép các phương án từ câu 18, 22, 20 và 23 của bộ Số lượng NST.",
    "Từ ví dụ dâu tằm đa bội, hãy đánh giá các nhận định về biến dị di truyền, chọn giống và tiến hoá.",
    "Tách đặc điểm của một ví dụ khỏi kết luận cho mọi loài.",
    ["Dâu tằm đa bội thường có kích thước lớn hơn và sinh trưởng nhanh hơn dạng lưỡng bội.",true,"Đây là xu hướng trong ví dụ dâu tằm. Không thể suy rộng cho mọi cây đa bội.","4","18C"],
    ["Mọi đột biến NST đều bất lợi nên không thể dùng trong chọn giống.",false,"Một số thể đa bội có đặc tính có lợi như lá lớn, được chọn để khai thác.","5","22B"],
    ["Vật chất di truyền truyền cho con có thể mang cả đột biến mới phát sinh.",true,"Khi một giao tử mang đột biến tham gia thụ tinh, hợp tử có thể nhận biến đổi ấy.","5","20B"],
    ["Chỉ thực vật mới có thể đa bội.",false,"Đa bội phổ biến ở thực vật nhưng cũng gặp ở một số động vật, chẳng hạn một số loài thằn lằn.","4","23C"]);

  sa("b12/short/01","T","3","sl/9","Một tế bào sinh tinh có một cặp NST không phân li ở giảm phân I. Giảm phân II bình thường. Trong bốn tinh trùng có bao nhiêu tinh trùng n + 1?",
    "Theo dõi tế bào con nhận cả hai NST tương đồng sau lần I.","Số tinh trùng","2",
    "Một tế bào con thừa một NST, tế bào kia thiếu một NST. Lần II tạo hai tinh trùng n + 1 và hai tinh trùng n − 1.","Đổi sang điền số từ phương án C.");
  sa("b12/short/02","T","3","sl/10","Giảm phân I ở một tế bào sinh tinh diễn ra bình thường. Ở lần II chỉ một NST kép trong một tế bào con không phân li. Trong bốn tinh trùng có bao nhiêu tinh trùng mang đủ bộ n bình thường?",
    "Tách nhánh phân bào có sự cố khỏi nhánh còn lại.","Số tinh trùng","2",
    "Nhánh bình thường tạo hai tinh trùng n. Nhánh có sự cố tạo một tinh trùng n + 1 và một tinh trùng n − 1.","Đổi sang điền số từ phương án C.");
  sa("b12/short/03","T","4","sl/17","Một tế bào phôi 2n = 12 nhân đôi NST, các chromatid đã tách nhau nhưng tế bào không chia. Tất cả NST đơn cùng nằm trong một nhân. Nhân này có bao nhiêu NST?",
    "Xác định khi nào mỗi chromatid được tính thành một NST đơn.","Số NST","24",
    "Khi đã tách, mỗi chromatid trở thành một NST đơn. Cả hai bộ 2n ở chung một nhân nên 4n = 12 × 2 = 24.","Đổi sang điền số từ phương án B. Làm rõ điều kiện cùng một nhân.");
  sa("b12/short/04","V","3","kh/4","Một loài cây có 2n = 24. Về lí thuyết có tối đa bao nhiêu dạng thể không khác nhau nếu phân biệt theo cặp NST bị mất?",
    "Mỗi dạng tương ứng với một cách chọn cặp bị mất.","Số dạng thể không","12",
    "Có 24/2 = 12 cặp. Mỗi lần chọn đúng một cặp để bỏ nên có 12 dạng. Số 22 là số NST trong một thể không.","Giữ dữ kiện và cách trả lời ngắn của câu 4.");


  // Bài 13. Phân biệt kí hiệu, phạm vi kết luận của từng phương pháp và xác suất.
  mc("b13/mcq/01","N","1","ph/3","A","BCDA",
    "Hai phương pháp nghiên cứu di truyền học người được Bài 13 tập trung giới thiệu là gì?",
    "Một phương pháp dựa vào gia đình, phương pháp kia quan sát vật chất di truyền ở cấp tế bào.",
    ["Phân tích phả hệ và di truyền tế bào.","Phả hệ theo dõi tính trạng qua các thế hệ. Di truyền tế bào cho phép khảo sát bộ NST."],
    ["Nghiên cứu trẻ đồng sinh và nghiên cứu phân tử.","Đây cũng là các hướng nghiên cứu nhưng không phải cặp phương pháp trọng tâm của bài."],
    ["Liệu pháp gene và tư vấn di truyền.","Đó là các ứng dụng trong y học."],
    ["Tổ chức phép lai như trên đậu Hà Lan.","Không thể bố trí hôn nhân và sinh con làm phép lai thực nghiệm ở người."]);
  mc("b13/mcq/02","N","2","ph/5","D","BADC",
    "Theo quy ước phả hệ của bài học, một hình vuông tô kín biểu thị ai?",
    "Đọc hình dạng trước rồi mới đọc phần tô.",
    ["Nam không biểu hiện tính trạng.","Kí hiệu này phải là hình vuông để trắng."],
    ["Nữ biểu hiện tính trạng.","Theo quy ước, nữ được biểu diễn bằng hình tròn."],
    ["Người đã mất, không rõ giới tính.","Tô kín cho biết sự biểu hiện tính trạng. Dấu gạch chéo mới thường dùng để chỉ người đã mất."],
    ["Nam biểu hiện tính trạng.","Hình vuông chỉ nam và phần tô cho biết có biểu hiện đặc điểm đang xét."]);
  mc("b13/mcq/03","N","2","ph/7","D","DACB",
    "Hình tròn không tô trong phả hệ của bài biểu thị điều gì?",
    "Xét riêng quy ước về giới tính và quy ước về sự biểu hiện tính trạng.",
    ["Nữ biểu hiện tính trạng.","Nếu biểu hiện, hình tròn phải được tô kín."],
    ["Nam không biểu hiện tính trạng.","Nam được vẽ bằng hình vuông."],
    ["Chưa xác định giới tính.","Hình tròn đã quy ước giới tính."],
    ["Nữ không biểu hiện tính trạng.","Không tô nghĩa là không biểu hiện. Người này vẫn có thể mang allele lặn."]);
  mc("b13/mcq/04","N","3","ph/18","D","CDAB",
    "Trên NST đồ điển hình của nam giới ở Hình 13.2, sau 22 cặp NST thường là gì?",
    "Tách nhóm NST thường đã đánh số ra khỏi phần còn lại.",
    ["Không còn NST giới tính.","Trong 23 cặp chỉ có 22 cặp NST thường."],
    ["Hai NST X.","Đây là cặp thường thấy trên NST đồ 46,XX."],
    ["Hai NST Y.","Bộ điển hình trong hình có cả X và Y."],
    ["Một NST X và một NST Y.","22 cặp thường cộng X và Y tạo thành bộ 46,XY."]);
  mc("b13/mcq/05","N","3","v13/62","B","CADB",
    "Muốn phát hiện trực tiếp bất thường về số lượng NST ở người, nên chọn phương pháp nào trong bốn cách sau?",
    "Tìm phương pháp cho phép quan sát và đếm từng NST.",
    ["Phân tích phả hệ.","Phả hệ cho biết sự phân bố tính trạng trong gia đình, không cho thấy trực tiếp bộ NST."],
    ["Nghiên cứu tế bào.","Có thể sắp xếp NST thành NST đồ để đếm và đối chiếu từng cặp."],
    ["So sánh trẻ đồng sinh.","Cách này thường dùng để nghiên cứu ảnh hưởng của kiểu gene và môi trường."],
    ["Tìm hiểu cơ chế phân bào.","Cơ chế giúp giải thích nguyên nhân nhưng chưa cho biết bộ NST cụ thể của người được xét."]);
  mc("b13/mcq/06","T","1","ph/9","D","ADBC",
    "Tìm hiểu mối quan hệ giữa kiểu gene và môi trường để phát triển thể chất, năng lực của con người là vai trò chung của lĩnh vực nào?",
    "Tìm ngành có phạm vi bao quát cả tính trạng bình thường của con người.",
    ["Di truyền y học.","Nhánh này tập trung vào vấn đề sức khoẻ, bệnh và tật di truyền."],
    ["Liệu pháp gene.","Đây là một hướng điều trị."],
    ["Y học tư vấn.","Lĩnh vực này cung cấp thông tin về nguy cơ và các lựa chọn liên quan."],
    ["Di truyền học người.","Ngành này nghiên cứu di truyền và biến dị ở người, bao gồm cả tác động của môi trường lên kiểu hình."]);
  mc("b13/mcq/07","N","3","tv/2","A","ABDC",
    "Nhóm nào mô tả đầy đủ nhất những người có thể cần tư vấn di truyền?",
    "Xét cả người đã có biểu hiện lẫn người đang muốn tìm hiểu nguy cơ.",
    ["Người bệnh, người có nguy cơ mắc hoặc sinh con mắc bệnh di truyền.","Mục đích là giúp hiểu tình trạng, nguy cơ của bản thân và khả năng truyền cho con."],
    ["Chỉ những người từng có con mắc bệnh di truyền.","Có thể tư vấn cả trước khi có con."],
    ["Mọi cặp đôi đều bắt buộc trước khi kết hôn.","Phương án biến việc hỗ trợ ra quyết định thành điều kiện bắt buộc."],
    ["Chỉ phụ nữ mang thai ở tuổi lớn.","Tuổi không phải yếu tố duy nhất cần cân nhắc."]);
  mc("b13/mcq/08","N","3","tv/3","A","BDAC",
    "Trong tư vấn di truyền, chuyên gia và cặp vợ chồng có vai trò gì?",
    "Phân biệt cung cấp thông tin với quyền ra quyết định.",
    ["Chuyên gia giải thích nguy cơ và lựa chọn, hai người tự quyết định.","Tư vấn hỗ trợ quyết định tự nguyện dựa trên thông tin đầy đủ."],
    ["Chuyên gia tự quyết định việc đình chỉ thai kì.","Kết quả xét nghiệm không trao quyền quyết định thay gia đình cho chuyên gia."],
    ["Chuyên gia cấm kết hôn khi nguy cơ lớn hơn 0.","Xác suất là thông tin để cân nhắc, không phải mệnh lệnh."],
    ["Chuyên gia thay gene cho cả hai trước khi có con.","Can thiệp vào gene không phải chức năng của buổi tư vấn."]);
  mc("b13/mcq/09","N","3","tv/5","A","BCDA",
    "Trong di truyền y học, xét nghiệm mẫu dịch ối có thể phục vụ mục đích nào?",
    "Phân biệt thu thập thông tin di truyền với can thiệp điều trị.",
    ["Chẩn đoán trước sinh một số bất thường NST hoặc rối loạn chuyển hoá.","Phạm vi phát hiện phụ thuộc xét nghiệm thực sự được thực hiện trên mẫu."],
    ["Thay gene của thai nhi.","Phân tích mẫu nhằm cung cấp thông tin chẩn đoán."],
    ["Chỉ ước tính tuổi và cân nặng thai.","Câu hỏi đề cập đến phân tích di truyền của mẫu."],
    ["Đo tần số allele quần thể từ máu mẹ.","Loại mẫu và đối tượng suy luận đều không phù hợp."]);
  mc("b13/mcq/10","T","2","tv/7","D","DCBA",
    "Bệnh S chỉ biểu hiện ở kiểu gene ss, gene nằm trên NST thường. Cặp bố mẹ nào cho xác suất con mắc bệnh là 1/4 mỗi lần sinh?",
    "Tính xác suất mỗi người truyền s rồi nhân hai xác suất.",
    ["SS và Ss.","Người SS chỉ cho S nên con không thể là ss."],
    ["Hai người có họ hàng, chưa biết kiểu gene.","Quan hệ họ hàng chưa đủ để tính ra xác suất cụ thể 1/4."],
    ["ss và ss.","Mỗi người luôn truyền s, mọi con đều là ss."],
    ["Ss và Ss.","Mỗi người truyền s với xác suất 1/2. Xác suất ss là 1/2 × 1/2 = 1/4."]);
  mc("b13/mcq/11","T","3","tv/21","D","BCDA",
    "Một xét nghiệm trên mẫu dịch ối cho kết quả âm tính với những bất thường được khảo sát. Kết luận nào phù hợp?",
    "Đọc kĩ phạm vi xét nghiệm trước khi suy rộng kết quả.",
    ["Chỉ xét được bệnh lặn, không thể xét NST.","Một số xét nghiệm trên mẫu có thể khảo sát NST."],
    ["Mọi nơi đều kiểm tra đúng 40 bệnh.","Số tình trạng được xét tuỳ thuộc vào từng xét nghiệm."],
    ["Đã loại trừ mọi bệnh di truyền.","Không phát hiện bất thường trong phạm vi xét không đồng nghĩa loại trừ mọi bệnh."],
    ["Vẫn có thể có bệnh di truyền ngoài phạm vi xét nghiệm.","Mỗi xét nghiệm có mục tiêu và giới hạn riêng."]);
  mc("b13/mcq/12","N","4","lp/5","C","DCBA",
    "Ngoài thay thế gene bị biến đổi, Bài 13 còn đề cập đến hướng nào trong liệu pháp gene?",
    "Tìm phương án nói về thay đổi trực tiếp trên gene liên quan đến bệnh.",
    ["Đã dùng thường quy cho mọi bệnh ở mọi nước.","Phạm vi điều trị phụ thuộc bệnh và từng liệu pháp được chấp thuận."],
    ["Bắt buộc dùng tế bào thực vật.","Ví dụ y học trong bài xét tác động lên tế bào người bệnh."],
    ["Chỉnh sửa gene liên quan đến bệnh.","Đây là một hướng tác động trực tiếp lên vật chất di truyền."],
    ["Khắc phục được mọi bất thường NST.","Bất thường cả NST có thể tác động đến rất nhiều gene."]);
  mc("b13/mcq/13","T","4","lp/15","C","BDCA",
    "Một người nhận insulin là protein được sản xuất bằng công nghệ DNA tái tổ hợp. Vì sao cần phân biệt trường hợp này với liệu pháp gene?",
    "Xác định chính xác thứ người bệnh nhận được.",
    ["Đó là liệu pháp gene vì insulin ức chế gene bệnh trong tuỷ xương.","Dữ kiện cho biết insulin là hormone, không có can thiệp vào gene trong tuỷ xương."],
    ["Đó là liệu pháp gene vì khâu sản xuất có dùng gene người.","Cần phân biệt tế bào tạo sản phẩm và tế bào người nhận sản phẩm."],
    ["Người bệnh nhận protein, không có can thiệp vào gene của tế bào người bệnh.","Công nghệ dùng để sản xuất một protein không quyết định bản chất liệu pháp trên người."],
    ["Do bệnh đái tháo đường không bao giờ liên quan đến di truyền.","Yếu tố di truyền có thể góp phần. Ở đây cần xét bản chất sản phẩm được dùng."]);
  mc("b13/mcq/14","T","4","lp/13","A","ACBD",
    "Vì sao chỉ xác nhận gene đã có mặt trong tế bào chưa đủ để kết luận gene đó hoạt động phù hợp?",
    "Liên hệ biểu hiện gene với nhu cầu của từng loại tế bào.",
    ["Sản phẩm cần được tạo đúng nơi, đúng lúc và đủ lượng.","Sự có mặt của gene chưa bảo đảm biểu hiện phù hợp nhu cầu tế bào."],
    ["Thời điểm nào cũng được miễn có gene.","Nhu cầu về sản phẩm có thể thay đổi theo thời điểm."],
    ["Tạo càng nhiều sản phẩm càng tốt ở mọi nơi.","Biểu hiện quá mức hoặc sai mô có thể bất lợi."],
    ["Chỉ vi khuẩn mới phiên mã được.","Tế bào người cũng có quá trình phiên mã."]);

  tf("b13/tf/01","1","de/13","Giữ bốn nhận định của câu 13 ở dạng rút gọn. Đáp án được đối chiếu riêng vì nguồn chỉ công khai đề.",
    "Ở dạng thiếu máu hồng cầu hình liềm trong đề, một bộ ba trên mạch mã hoá của gene β-globin đổi từ GAG thành GTG. Xét các nhận định từ gene đến kiểu hình.",
    "So từng vị trí trên mạch mã hoá rồi đối chiếu với mRNA. Chú ý từ tuyệt đối khi xét kiểu gene.",
    ["Biến đổi thuộc dạng thay một cặp nucleotide.",true,"Chỉ vị trí giữa đổi từ A sang T trên mạch mã hoá. Độ dài đoạn không đổi.","1","13a"],
    ["Bộ ba trên mRNA đổi từ GAG (Glu) sang GUG (Val).",true,"mRNA có trình tự tương ứng với mạch mã hoá, thay T bằng U. Vì vậy GTG ứng với GUG.","1","13b"],
    ["Người mang một allele HbA và một allele HbS luôn bị thiếu máu nặng như người HbS/HbS.",false,"Người HbA/HbS vẫn tạo hemoglobin A và thường không có biểu hiện bệnh nặng như người HbS/HbS.","1","13c"],
    ["Thay một amino acid có thể làm thay đổi đặc tính của hemoglobin và hình dạng hồng cầu.",true,"HbS có thể tập hợp thành sợi khi ít oxygen, làm hồng cầu biến dạng và cản trở lưu thông.","1","13d"]);
  tf("b13/tf/02","4","lp","Ghép các phương án từ câu 7, 17, 21 và 16 của bộ Liệu pháp gene.",
    "Một nhóm học sinh so sánh liệu pháp gene với những ứng dụng khác của di truyền học. Hãy đánh giá cách phân loại của nhóm.",
    "Xác định đối tượng được tác động và xem gene của người bệnh có phải đích can thiệp hay không.",
    ["Một số bệnh di truyền do một gene là đối tượng nghiên cứu của liệu pháp gene.",true,"Với bệnh đơn gene, có thể xác định một gene liên quan trực tiếp đến nguyên nhân bệnh.","4","7A"],
    ["Tạo cây lúa vàng cũng là liệu pháp gene vì có chuyển gene vào tế bào sống.",false,"Đây là ứng dụng ở cây trồng. Không có can thiệp vào gene của người bệnh.","4","17D"],
    ["Xét nghiệm gene để chọn thuốc ức chế một protein đã là liệu pháp gene.",false,"Thông tin di truyền định hướng chọn thuốc. Đích tác động trong ví dụ là protein.","4","21A"],
    ["Điều chỉnh chế độ ăn sau khi sàng lọc phát hiện rối loạn chuyển hoá galactose không phải là liệu pháp gene.",true,"Điều chỉnh chế độ ăn làm thay đổi yếu tố môi trường, không sửa đổi gene.","4","16A"]);

  sa("b13/short/01","N","3","dn","Ở dạng Down do có ba NST 21 riêng biệt, tế bào sinh dưỡng có tổng cộng bao nhiêu NST nếu các cặp khác bình thường?",
    "So sánh riêng số chiếc ở nhóm 21 với một cặp bình thường.","Tổng số NST","47",
    "Tế bào bình thường có 46 NST. Nhóm 21 có thêm một chiếc nên tổng là 46 + 1 = 47.","Đổi sang điền số từ phương án B.");
  sa("b13/short/02","T","3","de/15","Một người mắc hội chứng Klinefelter có NST đồ 47,XXY. Mỗi tế bào sinh dưỡng như vậy có bao nhiêu NST giới tính?",
    "Phân biệt số đứng trước dấu phẩy với các kí hiệu phía sau.","Số NST giới tính","3",
    "XXY gồm hai X và một Y. Có 3 NST giới tính trong tổng số 47 NST.","Giữ dữ kiện câu 15. Đáp án được đối chiếu riêng vì nguồn chỉ công khai đề.");
  sa("b13/short/03","T","3","de/16","Một em bé mắc hội chứng tiếng mèo kêu do mất một đoạn cánh ngắn NST 5, không có biến đổi nào khác. Một tế bào sinh dưỡng có nhân trước khi nhân đôi chứa bao nhiêu NST?",
    "Phân biệt mất một đoạn của chiếc NST với mất cả chiếc.","Tổng số NST","46",
    "Một NST số 5 ngắn đi nhưng vẫn còn. Số chiếc giữ nguyên là 46, chỉ có lượng DNA bị giảm.","Giữ dữ kiện câu 16. Đáp án được đối chiếu riêng vì nguồn chỉ công khai đề.");
  sa("b13/short/04","V","2","al","Trong mô hình của đề, bạch tạng do allele lặn a trên NST thường. Hai bố mẹ Aa sinh hai con, các lần sinh độc lập. Nếu xác suất cả hai đều aa là 1/x, hãy nhập x.",
    "Tính xác suất aa của một con, sau đó xét biến cố xảy ra ở cả hai lần sinh.","Nhập mẫu số x","16",
    "Mỗi lần sinh có xác suất aa là 1/2 × 1/2 = 1/4. Hai lần độc lập cho 1/4 × 1/4 = 1/16, tức 6,25%. Mẫu số cần nhập là 16.","Dùng yêu cầu nhập mẫu số trong lời giải gốc, tương đương câu hỏi tính phần trăm.");

  const checks = {
    "b13-core-tf-01":"sickle-cell-disease",
    "b13-core-short-02":"klinefelter-syndrome",
    "b13-core-short-03":"cri-du-chat-syndrome"
  };
  for(const q of window.BIO12_QUIZ) {
    if(checks[q.id]) q.checkUrl = "https://medlineplus.gov/genetics/condition/"+checks[q.id]+"/";
  }
})();
