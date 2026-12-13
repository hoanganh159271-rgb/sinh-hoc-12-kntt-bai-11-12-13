// Mốc xem đã đối chiếu theo lời giảng. Phần diễn giải và câu hỏi do trang biên soạn.
// section là số mục lý thuyết, answer là chỉ số phương án tính từ 0.
window.BIO12_LECTURES = {
  b11: {
    id: "QA2qt9edT_Y", duration: "35:31", credit: "Cô Kim Tuyến · 2021",
    reading: "https://www.vietjack.com/sinh-hoc-12-kn/ly-thuyet-bai-11-lien-ket-gene-va-hoan-vi-gene.jsp",
    topics: [
      {
        time: "01:02", section: 1, label: "Ruồi giấm của Morgan", figure: "flies",
        title: "Vì sao Morgan chọn ruồi giấm?",
        note: "Ruồi giấm có vòng đời ngắn, đẻ nhiều, dễ phân biệt màu thân và chiều dài cánh. Chỉ có <b>4 cặp nhiễm sắc thể (NST)</b> nên ta dễ theo dõi sự di truyền của hai tính trạng.",
        more: ["B quy định thân xám, b quy định thân đen. V quy định cánh dài, v quy định cánh cụt. Hai tính trạng trội là thân xám và cánh dài.",
          "Hai dòng thuần BV/BV và bv/bv chỉ cho giao tử BV và bv. Mọi con F₁ đều có kiểu gene BV/bv, thân xám, cánh dài.",
          "Dấu / ngăn hai NST tương đồng. Hai chữ cùng phía nằm trên cùng một NST."],
        quiz: "Giao tử của ruồi giấm bình thường chứa bao nhiêu NST?",
        options: ["2 NST", "4 NST", "8 NST"], answer: 1,
        why: "Tế bào lưỡng bội có 2n = 8. Giao tử mang một chiếc của mỗi cặp nên n = 4."
      },
      {
        time: "02:08", section: 1, label: "Lai phân tích ruồi đực", figure: "male",
        title: "Vì sao đời con chỉ có hai kiểu hình?",
        note: "Ruồi đực F₁ <b>BV/bv</b> chỉ cho BV và bv vì ở ruồi giấm đực không có hoán vị gene trong giảm phân bình thường. Ruồi cái đem lai chỉ cho bv, nên đời con cho biết trực tiếp tỉ lệ giao tử của bố.",
        more: ["Bước 1. Viết phép lai phân tích ♂ BV/bv × ♀ bv/bv.", "Bước 2. Ghép ½ BV và ½ bv lần lượt với bv. Đời con có ½ BV/bv xám dài và ½ bv/bv đen cụt.",
          "Bước 3. Nếu hai gene phân li độc lập, ta kì vọng bốn kiểu hình 1 : 1 : 1 : 1. Hai tổ hợp gốc theo tỉ lệ 1 : 1 cho thấy liên kết hoàn toàn trong phép lai này."],
        quiz: "Cá thể dùng để lai phân tích F₁ phải có kiểu gene nào?",
        options: ["BV/bv", "BV/BV", "bv/bv"], answer: 2,
        why: "Cá thể đồng hợp lặn ở cả hai locus chỉ cho bv. Nhờ vậy, các allele mà F₁ truyền được nhận ra qua kiểu hình con."
      },
      {
        time: "08:43", section: 2, label: "Lai phân tích ruồi cái", figure: "morgan",
        title: "Hai kiểu hình mới chiếm bao nhiêu?",
        note: "Đổi sang <b>ruồi cái F₁</b> lai với ruồi đực đen, cánh cụt. Nhóm xám cụt và đen dài có tổ hợp tính trạng khác hai dòng thuần ban đầu. Cộng cả hai nhóm để tính tần số hoán vị.",
        more: ["Tổng số con là 965 + 944 + 206 + 185 = 2 300.", "Hai lớp tái tổ hợp có 206 + 185 = 391 con. Suy ra f = 391/2 300 × 100% = 17%.",
          "Tỉ lệ kì vọng của mỗi giao tử hoán vị là 8,5%, mỗi giao tử liên kết là 41,5%. Số đếm thực nghiệm có thể lệch nhẹ giữa hai nhóm cùng loại."],
        quiz: "Trong 2 300 con, có 391 con tái tổ hợp. Giá trị f là bao nhiêu?",
        options: ["17%", "8,5%", "83%"], answer: 0,
        why: "391/2 300 = 0,17. Số 8,5% là tỉ lệ kì vọng của riêng một loại giao tử hoán vị."
      },
      {
        time: "13:31", section: 2, label: "Cơ chế trao đổi chéo", figure: "cross",
        title: "Hai chromatid nào đổi đoạn?",
        note: "Trong <b>kì đầu giảm phân I</b>, hai NST kép tương đồng tiếp hợp. Một lần trao đổi chéo giữa hai chromatid không chị em ở khoảng B–V tạo ra hai tổ hợp mới Bv và bV.",
        more: ["Trước trao đổi, bốn chromatid mang BV, BV, bv, bv. Hai chromatid tham gia trao đổi các đoạn tương ứng, hai chiếc còn lại giữ nguyên.",
          "Với đúng một lần trao đổi giữa hai locus, 2/4 chromatid tái tổ hợp. Tần số f của cơ thể được tính trên nhiều lần giảm phân nên có thể thấp hơn 50%.",
          "Hoán vị sắp xếp lại các allele có sẵn. Bản thân sự trao đổi tương ứng này không tạo allele mới."],
        quiz: "Ở một loài có hoán vị gene ở giới đực, 34% tế bào sinh tinh trao đổi chéo đúng một lần giữa hai gene, các tế bào còn lại không trao đổi. f bằng bao nhiêu?",
        options: ["34%", "68%", "17%"], answer: 2,
        why: "Trong 100 tế bào, 34 tế bào cho 34 × 2 tinh trùng tái tổ hợp. Tổng số tinh trùng là 400, nên f = 68/400 = 17%."
      },
      {
        time: "18:55", section: 3, label: "Tần số và bản đồ gene", figure: "map",
        title: "Đọc khoảng cách trên bản đồ thế nào?",
        note: "<b>f</b> là tỉ lệ giao tử tái tổ hợp. Ở khoảng ngắn, 1% tái tổ hợp tương ứng xấp xỉ 1 cM. Trên bản đồ minh hoạ, AB + BC = AC nên B ở giữa.",
        more: ["Trong phép lai phân tích, lấy số con tái tổ hợp chia tổng số con khi các kiểu gene có sức sống như nhau và nhận biết được qua kiểu hình.",
          "Khoảng cách bản đồ cộng được qua các mốc. Tần số tái tổ hợp giữa hai điểm tối đa là 50% vì nhiều lần trao đổi chéo có thể khôi phục tổ hợp ban đầu.",
          "Bản đồ vật lí dùng số cặp nucleotide (bp). Không có một hệ số cố định để đổi mọi khoảng cM sang bp."],
        quiz: "AB = 6 cM, BC = 11 cM, AC = 17 cM. Gene nào ở giữa?",
        options: ["A", "B", "C"], answer: 1, why: "6 + 11 = 17. Hai đoạn ngắn cùng có đầu mút B, nên thứ tự là A–B–C hoặc C–B–A."
      },
      {
        time: "20:30", section: 4, label: "Mendel và Morgan", figure: "compare",
        title: "Kết quả của Morgan bổ sung điều gì?",
        note: "Hai gene trên hai cặp NST khác nhau phân li độc lập. Trên cùng NST, chúng thường đi cùng nhau, nhưng trao đổi chéo có thể tách chúng. <b>Vị trí của gene</b> giúp giải thích các tỉ lệ khác nhau.",
        more: ["Trong phép lai phân tích cơ thể dị hợp hai cặp gene, phân li độc lập cho bốn nhóm bằng nhau, liên kết hoàn toàn cho hai nhóm bằng nhau.",
          "Khi 0 < f < 50%, hai nhóm gốc lớn hơn hai nhóm tái tổ hợp. Nếu f = 50%, chỉ từ kết quả lai không phân biệt được gene ở hai NST hay ở rất xa nhau trên một NST.",
          "Từ 22:09, cô giải thích vì sao liên kết giúp giữ tổ hợp tính trạng tốt, còn hoán vị tạo thêm tổ hợp để chọn giống và cung cấp biến dị cho tiến hoá."],
        quiz: "Lai phân tích cho tỉ lệ 40 : 40 : 10 : 10. Hai lớp nhỏ là tái tổ hợp. f bằng bao nhiêu?",
        options: ["20%", "10%", "40%"], answer: 0, why: "Tần số hoán vị là tổng tỉ lệ cả hai lớp tái tổ hợp, tức (10 + 10)/100 = 20%."
      },
      {
        time: "23:45", section: 1, label: "Đếm nhóm liên kết", figure: "groups",
        title: "Vì sao đếm theo n thay vì 2n?",
        note: "Các gene trên một NST tạo thành một nhóm liên kết. Hai NST tương đồng mang cùng hệ locus nên trong bài tập thông thường ta <b>đếm số cặp</b>.",
        more: ["Ruồi giấm có 2n = 8 nên theo quy ước thông thường có 4 nhóm. Tương tự, ở người 2n = 46 nên tính 23 nhóm.",
          "Đọc kĩ giả thiết về giới tính. Nếu đề đếm riêng vùng không tương đồng của Z và W ở gà mái thì 38 cặp NST thường cộng Z và W cho 40 nhóm."],
        quiz: "Cà chua lưỡng bội có 24 NST. Thông thường có mấy nhóm liên kết?",
        options: ["6", "12", "24"], answer: 1, why: "Số nhóm liên kết bằng số NST trong bộ đơn bội. Với 2n = 24 thì n = 12."
      },
      {
        time: "25:05", section: 1, label: "Cà chua F₁ tự thụ", figure: "tomato",
        title: "Hai tính trạng, vì sao F₂ lại phân li 3 : 1?",
        note: "Ở cà chua, thân cao (A) và quả tròn (B) trội hoàn toàn. Lai hai dòng thuần cao tròn và thấp bầu dục. F₁ mang <b>AB/ab</b>, liên kết hoàn toàn nên mỗi bên chỉ cho AB và ab.",
        more: ["Viết F₁ tự thụ AB/ab × AB/ab. Mỗi loại giao tử chiếm ½ ở cả hai bên.",
          "Bốn ô đồng xác suất tạo tỉ lệ kiểu gene 1 AB/AB : 2 AB/ab : 1 ab/ab.",
          "Ba ô có A và B cho cây cao tròn. Một ô ab/ab cho cây thấp bầu dục. Đừng nhầm tự thụ với phép lai phân tích."],
        quiz: "Trong 400 cây F₂, theo lí thuyết có bao nhiêu cây thấp, quả bầu dục?",
        options: ["100", "200", "25"], answer: 0, why: "Cả hai giao tử đều phải là ab. Xác suất ½ × ½ = ¼, tức 100 trong 400 cây."
      },
      {
        time: "32:09", section: 2, label: "Bài tập giao tử f = 20%", figure: "gametes",
        title: "Đổi cách sắp xếp allele, tỉ lệ nào đổi?",
        note: "Đọc hai nhóm chữ trên và dưới gạch phân cách để tìm giao tử gốc. Với <b>f = 20%</b>, mỗi loại gốc chiếm (100% − 20%)/2 = 40%, mỗi loại hoán vị chiếm 10%.",
        more: ["Nếu là AB/ab thì AB và ab là hai nhóm gốc. Nếu là Ab/aB thì Ab và aB mới là hai nhóm gốc.",
          "Với ruồi giấm đực AB/ab, áp dụng f = 0% dù đề cho khoảng cách giữa các gene. AB và ab đều chiếm 50%.",
          "Thử đổi pha và kéo thanh f trong mô phỏng ở mục II để kiểm tra cả hai trường hợp."],
        quiz: "Cá thể Ab/aB có f = 20%. Tỉ lệ giao tử ab là bao nhiêu?",
        options: ["40%", "20%", "10%"], answer: 2, why: "ab là giao tử hoán vị của Ab/aB. Mỗi loại hoán vị có tỉ lệ f/2 = 10%."
      }
    ]
  },
  b12: {
    id: "HwdwQaD8iV0", duration: "33:16", credit: "Kết nối tri thức",
    reading: "https://vietjack.com/sinh-hoc-12-kn/ly-thuyet-bai-12-dot-bien-nhiem-sac-the.jsp",
    topics: [
      {
        time: "01:20", section: 1, label: "Hai nhóm đột biến", figure: "mutation",
        title: "Đổi một đoạn hay đổi số chiếc?",
        note: "Đột biến nhiễm sắc thể (NST) là biến đổi <b>cấu trúc</b> hoặc <b>số lượng</b> NST. Trước hết hãy so sánh thứ tự các đoạn, sau đó đếm số chiếc ở từng cặp.",
        more: ["Nếu mất, lặp, đảo hoặc di chuyển một đoạn, hãy xét cấu trúc. Tổng số NST có thể vẫn giữ nguyên.",
          "Nếu một vài cặp thừa hoặc thiếu chiếc, hãy nghĩ đến lệch bội. Nếu có thêm cả bộ đơn bội, hãy nghĩ đến đa bội.",
          "Chỉ nhìn tổng số NST đôi khi chưa đủ. Một số biến đổi cấu trúc như dung hợp NST cũng có thể làm đổi số chiếc."],
        quiz: "Một NST đổi từ ABCDE thành ADCBE. Dạng biến đổi nào đã xảy ra?",
        options: ["Lệch bội", "Đảo đoạn", "Đa bội"], answer: 1, why: "Đoạn BCD thành DCB, vẫn đủ ba kí hiệu. Đây là đảo đoạn, thuộc nhóm đột biến cấu trúc."
      },
      {
        time: "02:50", section: 1, label: "Mất, lặp, đảo, chuyển", figure: "structure",
        title: "Nhận diện bốn dạng biến đổi cấu trúc",
        note: "NST có thể bị đứt rồi nối lại sai vị trí hoặc trao đổi chéo không cân. <b>Đếm bản sao</b> để tìm mất và lặp, <b>đọc thứ tự và vị trí</b> để tìm đảo và chuyển.",
        more: ["Từ 05:16, quan sát các đoạn trước và sau biến đổi. Mất đoạn làm thiếu vật chất di truyền. Lặp đoạn tạo thêm bản sao, có thể thay đổi mức biểu hiện tính trạng.",
          "Đảo đoạn đơn giản giữ nguyên các đoạn nhưng đổi chiều. Chuyển đoạn có thể xảy ra trên cùng NST hoặc giữa các NST không tương đồng.",
          "Ví dụ mất một phần cánh ngắn NST 5 gây hội chứng tiếng mèo kêu. Lặp đoạn Bar trên X khiến mắt ruồi giấm hẹp lại. Chuyển đoạn 9 và 22 được minh hoạ thêm ở mục II."],
        quiz: "Một NST nhận đoạn từ NST không tương đồng. Dạng nào phù hợp nhất?",
        options: ["Chuyển đoạn", "Thể một", "Đảo đoạn"], answer: 0, why: "Một đoạn chuyển sang NST khác nên các gene trên đoạn đó thay đổi nhóm liên kết."
      },
      {
        time: "10:00", section: 3, label: "Các thể lệch bội", figure: "aneu",
        title: "Thể ba khác thể tam bội ở đâu?",
        note: "Với loài có 2n = 8, <b>thể ba</b> có ba chiếc ở một nhóm nên có 9 NST. <b>Tam bội</b> có ba chiếc ở mọi nhóm nên có 12 NST.",
        more: ["So với mỗi cặp có hai chiếc, thể không thiếu cả cặp (2n − 2), thể một thiếu một chiếc (2n − 1).",
          "Thể ba thừa một chiếc (2n + 1), thể bốn thừa hai chiếc ở cùng một cặp (2n + 2).",
          "Hai cặp, mỗi cặp thừa một chiếc, là thể ba kép (2n + 1 + 1). Tổng bằng thể bốn nhưng sự phân bố khác nhau."],
        quiz: "Loài 2n = 8 có các nhóm NST gồm 2, 2, 3, 2 chiếc. Đây là thể nào?",
        options: ["Thể bốn", "Tam bội", "Thể ba"], answer: 2, why: "Chỉ nhóm thứ ba thừa một chiếc. Tổng 9 NST phù hợp 2n + 1."
      },
      {
        time: "13:19", section: 3, label: "Không phân li", figure: "nondisjunction",
        title: "Không phân li ở lần giảm phân nào?",
        note: "Xét một tế bào sinh tinh có một cặp NST gặp sự cố. Nếu hai NST tương đồng cùng về một cực ở lần I thì <b>cả bốn</b> sản phẩm bất thường. Nếu hai chromatid chị em không tách ở một tế bào con ở lần II thì <b>hai</b> sản phẩm vẫn bình thường.",
        more: ["Hình chỉ vẽ nhóm NST đang xét. Lần I sai, lần II bình thường cho hai giao tử n + 1 và hai giao tử n − 1.",
          "Lần I bình thường, một tế bào sai ở lần II cho n + 1, n − 1 và hai n. Giao tử bất thường kết hợp với n sẽ tạo hợp tử 2n + 1 hoặc 2n − 1.",
          "Nếu rối loạn ở nguyên phân sau thụ tinh, cơ thể có thể gồm nhiều dòng tế bào khác nhau, gọi là thể khảm."],
        quiz: "Từ một tế bào sinh tinh thu được n, n, n + 1, n − 1. Lỗi duy nhất xảy ra ở đâu?",
        options: ["Giảm phân I", "Giảm phân II", "Thụ tinh"], answer: 1, why: "Hai sản phẩm bình thường đến từ tế bào con không gặp sự cố ở lần II."
      },
      {
        time: "14:41", section: 4, label: "Tự đa bội", figure: "auto",
        title: "Cây tam bội hình thành từ đâu?",
        note: "<b>Tự đa bội</b> có từ ba bộ NST cơ bản của cùng loài. Giao tử không giảm nhiễm 2n kết hợp với giao tử n tạo hợp tử 3n. Ba chiếc tương đồng khó phân li đều nên cây tam bội thường ít hạt hoặc không hạt.",
        more: ["Hai giao tử 2n có thể kết hợp cho hợp tử 4n. Bộ NST cũng có thể tăng gấp đôi nếu lần phân bào đầu tiên của hợp tử 2n bị rối loạn.",
          "Ở dưa hấu, phép lai cây 4n với cây 2n có thể cho cây 3n vì giao tử tương ứng mang 2n và n.",
          "Nhiều cây đa bội có tế bào và cơ quan sinh dưỡng lớn. Khả năng sinh sản còn phụ thuộc sự bắt cặp và phân li."],
        quiz: "Cây 4n tạo giao tử giảm nhiễm bình thường. Giao tử có bộ NST nào?",
        options: ["4n", "n", "2n"], answer: 2, why: "Giao tử nhận một nửa số bộ NST của cây 4n, tức 2n."
      },
      {
        time: "16:56", section: 4, label: "Dị đa bội", figure: "allo",
        title: "Vì sao nhân đôi giúp con lai hữu thụ?",
        note: "Trong sơ đồ, A và B là hai bộ NST đơn bội của <b>hai loài</b>. Con lai AB thường khó tạo giao tử vì thiếu NST tương đồng. Khi thành AABB, mỗi chiếc có thể bắt cặp với chiếc cùng nguồn.",
        more: ["Loài AA có 2n = 14, loài BB có 2n = 18. Giao tử A có 7 NST, giao tử B có 9 NST.",
          "Lai xa tạo AB có 16 NST. Nhân đôi cả bộ cho AABB có 32 NST, một thể song lưỡng bội.",
          "Lúa mì bánh mì hiện đại mang sáu bộ cơ bản AABBDD với 42 NST, là kết quả của lai xa và đa bội hoá qua nhiều giai đoạn."],
        quiz: "Một con lai AB có 16 NST. Sau khi toàn bộ số NST tăng gấp đôi, tế bào có bao nhiêu chiếc?",
        options: ["32", "18", "64"], answer: 0, why: "Mỗi bộ A và B đều được nhân đôi. AABB có 16 × 2 = 32 NST."
      },
      {
        time: "21:25", section: 2, label: "Hậu quả của đột biến", figure: "dosage",
        title: "Số NST vẫn đủ, vì sao vẫn có thể mắc bệnh?",
        note: "Mất hoặc thừa một đoạn có thể làm thay đổi <b>số bản sao của nhiều gene</b>. Kể cả khi tổng lượng DNA được giữ nguyên, điểm đứt hoặc vị trí mới vẫn có thể làm thay đổi hoạt động của gene.",
        more: ["Trong hội chứng tiếng mèo kêu, một chiếc số 5 thiếu đoạn ở cánh ngắn (5p−). Tổng số NST vẫn có thể là 46.",
          "Trong chuyển đoạn giữa NST 9 và 22 ở tế bào tạo máu, hai phần gene có thể nối thành gene dung hợp BCR::ABL1 liên quan đến bệnh bạch cầu dòng tuỷ mạn.",
          "Lệch bội làm mất cân bằng liều lượng gene. Mức độ ảnh hưởng phụ thuộc vào đoạn hay NST bị tác động."],
        quiz: "Kí hiệu 5p− trong ví dụ chỉ điều gì?",
        options: ["Mất đoạn cánh ngắn NST 5", "Mất cả NST 5", "Thừa một NST 5"], answer: 0, why: "p chỉ cánh ngắn. Một phần cánh ngắn bị mất, phần còn lại của NST vẫn còn."
      },
      {
        time: "25:15", section: 5, label: "Vai trò và ứng dụng", figure: "wheat",
        title: "Đột biến có ích trong những trường hợp nào?",
        note: "Biến đổi NST tạo nguồn biến dị cho tiến hoá và chọn giống. Ở thực vật, <b>lai xa kết hợp đa bội hoá</b> có thể hình thành một dòng hữu thụ, cách li sinh sản với các dạng ban đầu.",
        more: ["Tiến hoá. Bản sao từ lặp đoạn có thể tích luỹ biến đổi và đảm nhiệm chức năng mới.",
          "Nghiên cứu. So sánh các mất đoạn và tính trạng tương ứng có thể giúp khoanh vùng một gene trên NST.",
          "Chọn giống. Ở sơ đồ lúa mì, mỗi lần thêm một bộ khác nguồn nhờ lai xa rồi nhân đôi cả bộ NST của con lai. Dưa hấu tam bội được chọn vì ít hạt hoặc không hạt."],
        quiz: "Muốn khoanh vùng một gene theo các đoạn bị thiếu, người ta so sánh dạng nào?",
        options: ["Tam bội", "Mất đoạn", "Thể ba"], answer: 1, why: "Vùng bị mất chung ở các trường hợp có cùng biểu hiện giúp xác định đoạn có thể chứa gene cần tìm."
      },
      {
        time: "28:40", section: 5, label: "Di truyền và biến dị", figure: "variation",
        title: "Vì sao con vừa giống vừa khác bố mẹ?",
        note: "<b>Di truyền</b> duy trì thông tin qua thế hệ. <b>Biến dị</b> tạo khác biệt giữa các cá thể. Những biến dị di truyền được có thể truyền tiếp và chịu tác động của chọn lọc.",
        more: ["Bố mẹ truyền các allele cho con qua giao tử. Giảm phân và thụ tinh tạo nhiều tổ hợp allele khác nhau.",
          "Đột biến có thể làm thay đổi vật chất di truyền. Nếu biến đổi đi vào giao tử và được truyền cho con, nó có thể góp vào biến dị của đời sau.",
          "Môi trường cũng làm kiểu hình thay đổi. Không phải mọi khác biệt kiểu hình đều là đột biến hay đều di truyền được."],
        quiz: "Hai anh em nhận các tổ hợp allele khác nhau từ cùng bố mẹ. Đây là gì?",
        options: ["Đa bội", "Mất đoạn", "Biến dị tổ hợp"], answer: 2, why: "Các allele sẵn có được tổ hợp lại qua giảm phân và thụ tinh, không nhất thiết xuất hiện đột biến."
      },
      {
        time: "30:13", section: 4, label: "Tính nhanh số NST", figure: "radish",
        title: "Củ cải 2n = 18 có bao nhiêu NST khi tam bội?",
        note: "Gặp cụm <b>thể ba</b> thì cộng một chiếc vào 2n. Gặp <b>thể tam bội</b> thì tìm n rồi nhân ba. Đếm NST theo tâm động, tránh nhầm với số chromatid sau khi DNA đã nhân đôi.",
        more: ["Từ 31:05, ví dụ củ cải có n = 18/2 = 9. Tế bào tam bội mang 3 × 9 = 27 NST. Thể ba chỉ có 18 + 1 = 19 NST.",
          "Ở kì giữa nguyên phân, tế bào tam bội này vẫn có 27 NST kép, tương ứng 54 chromatid.",
          "Từ 31:40, với bài lai xa rồi nhân đôi bộ NST, cộng số NST của hai giao tử trước, sau đó nhân tổng với 2."],
        quiz: "Củ cải thể một có bao nhiêu chromatid ở kì giữa nguyên phân?",
        options: ["17", "34", "36"], answer: 1, why: "Thể một có 18 − 1 = 17 NST. Mỗi NST kép có hai chromatid, tổng là 34."
      }
    ]
  },
  b13: {
    id: "MVZFAiuyWHY", duration: "28:23", credit: "Kết nối tri thức",
    reading: "https://vietjack.com/sinh-hoc-12-kn/ly-thuyet-bai-13-di-truyen-hoc-nguoi-va-di-truyen-y-hoc.jsp",
    topics: [
      {
        time: "01:44", section: 1, label: "Hai lĩnh vực di truyền", figure: "sickle",
        title: "Một thay đổi ở gene ảnh hưởng đến hồng cầu ra sao?",
        note: "<b>Di truyền học người</b> tìm hiểu cách tính trạng được truyền và biến đổi. <b>Di truyền y học</b> ứng dụng hiểu biết đó để giải thích cơ chế bệnh, đánh giá nguy cơ và tìm hướng điều trị.",
        more: ["Ví dụ từ 03:22. Một biến thể của gene HBB làm thay đổi chuỗi β của hemoglobin, tạo HbS.",
          "Ở người mắc bệnh hồng cầu hình liềm, khi thiếu oxy, HbS có thể kết tập khiến hồng cầu biến dạng, khó đi qua mạch nhỏ.",
          "HBB là tên gene. HbA và HbS là các dạng hemoglobin. Đây là biến đổi ở cấp phân tử, không thể xác định chỉ bằng đếm NST."],
        quiz: "Biến thể trong gene HBB được nghiên cứu trực tiếp nhất ở cấp nào?",
        options: ["Quần thể", "Số lượng NST", "Phân tử"], answer: 2, why: "Muốn phân biệt trình tự của các allele HBB cần thông tin phân tử. Một NST đồ thông thường không cho biết từng nucleotide."
      },
      {
        time: "03:49", section: 2, label: "Vẽ và đọc phả hệ", figure: "pedigree",
        title: "Đọc một gia đình từ trên xuống",
        note: "Mỗi hàng là một thế hệ. <b>Vuông chỉ nam, tròn chỉ nữ</b>, hình tô đậm chỉ người biểu hiện tính trạng. Đọc theo chú giải, rồi lần theo đường nối bố mẹ và con.",
        more: ["Chọn một tính trạng. Thu thập thông tin của những người trong dòng họ qua nhiều thế hệ.",
          "Đặt bố mẹ trên cùng một hàng, nối ngang. Kẻ nhánh xuống hàng con, xếp các con từ lớn đến nhỏ theo chiều trái sang phải.",
          "Dùng số La Mã cho thế hệ, số Ả Rập cho từng người trong thế hệ. Một gia đình ít con thường chưa đủ để xác định duy nhất quy luật."],
        quiz: "Trong sơ đồ minh hoạ, ai biểu hiện tính trạng?",
        options: ["II-2", "I-2", "II-1"], answer: 0, why: "Hình tròn tô đậm thứ hai ở hàng II là con gái II-2. Hai hình không tô ở hàng I là bố và mẹ."
      },
      {
        time: "05:40", section: 2, label: "Suy luận trội và lặn", figure: "punnett",
        title: "Khi nào dùng 1/4, khi nào dùng 2/3?",
        note: "Xét một gene lặn trên NST thường, biểu hiện hoàn toàn. Hai bố mẹ <b>Aa × Aa</b> có xác suất sinh con aa là 1/4 mỗi lần. Nếu biết người con không mắc bệnh thì chỉ xét ba ô còn lại.",
        more: ["Trong mô hình một gene, không có đột biến mới, bố mẹ không bệnh mà có con gái mắc bệnh gợi ý di truyền lặn trên NST thường. Bố không bệnh truyền X bình thường cho mọi con gái nên loại lặn trên X.",
          "Aa × Aa cho 1 AA : 2 Aa : 1 aa. Với người con đã biết không mắc bệnh, bỏ ô aa. Xác suất mang allele bệnh là 2/3.",
          "Nếu người con không bệnh này có con với người Aa, xác suất con của họ mắc bệnh là 2/3 × 1/4 = 1/6."],
        quiz: "Biết con của cặp Aa × Aa không mắc bệnh lặn. Xác suất con có kiểu gene AA là bao nhiêu?",
        options: ["1/4", "1/3", "2/3"], answer: 1, why: "Ba ô phù hợp là AA, Aa, Aa. Chỉ một ô là AA nên xác suất có điều kiện là 1/3."
      },
      {
        time: "07:45", section: 3, label: "Đọc NST đồ", figure: "karyo",
        title: "Trên NST đồ cần nhìn những gì?",
        note: "Ở <b>kì giữa nguyên phân</b>, NST co xoắn rõ nên thuận lợi để quan sát. Ghép các NST theo kích thước, vị trí tâm động và kiểu băng. Kiểm tra số lượng rồi so sánh hình dạng.",
        more: ["NST đồ người thường có 22 cặp NST thường và một cặp NST giới tính. Số đầu tiên trong kí hiệu là tổng số chiếc.",
          "Ví dụ 47,XX,+18 cho biết có 47 NST, hai X và thừa một NST 18, ứng với thể ba 18 điển hình (Edwards).",
          "NST đồ giúp nhận ra lệch bội và biến đổi cấu trúc đủ lớn. Các thay đổi nhỏ trong một gene cần phương pháp khác."],
        quiz: "Vì sao kì giữa nguyên phân thuận lợi để lập NST đồ?",
        options: ["NST co xoắn rõ", "Tế bào chỉ còn n NST", "NST đã tháo xoắn"], answer: 0, why: "NST co ngắn, có hình thái rõ nên dễ đếm và sắp xếp. Hai chromatid chị em vẫn thuộc cùng một NST kép."
      },
      {
        time: "10:30", section: 3, label: "Thể ba NST 21", figure: "down",
        title: "Chiếc NST 21 thứ ba đến từ đâu?",
        note: "Khi NST 21 không phân li, một giao tử có thể nhận cả hai chiếc. Kết hợp với một giao tử bình thường, hợp tử có <b>ba NST 21</b> và tổng cộng 47 NST.",
        more: ["Giao tử thừa một NST 21 có 24 NST, giao tử bình thường có 23. Hợp tử 24 + 23 = 47.",
          "Đây là dạng thường gặp nhất của hội chứng Down. Nếu thừa vật chất NST 21 do chuyển đoạn, tổng số NST có thể vẫn là 46. Thể khảm có những dòng tế bào khác nhau.",
          "Đối chiếu với Bài 12. Thừa cả chiếc ở cặp 21 là lệch bội, còn mất đoạn 5p là biến đổi cấu trúc."],
        quiz: "Nếu người có 47 NST, chỉ biết con số này đã đủ để kết luận thể ba 21 chưa?",
        options: ["Chưa đủ", "Đã đủ"], answer: 0, why: "Cần xác định chiếc thừa. Thể ba 18 và 47,XXY cũng có tổng số 47 NST."
      },
      {
        time: "12:19", section: 3, label: "Tư vấn và sàng lọc", figure: "screen",
        title: "Nguy cơ cao có phải là chẩn đoán?",
        note: "<b>Sàng lọc</b> ước tính nguy cơ. <b>Xét nghiệm chẩn đoán</b> giúp xác định một bất thường cụ thể. Tư vấn di truyền giải thích kết quả và giới hạn của từng phương pháp để gia đình tự quyết định.",
        more: ["Tiền sử gia đình, phả hệ, quy luật di truyền và tần số allele trong quần thể giúp ước tính nguy cơ. Người có quan hệ huyết thống gần dễ mang cùng allele lặn hiếm từ tổ tiên chung.",
          "NIPT là sàng lọc trước sinh. Kết quả nguy cơ cao chưa xác nhận bệnh. Xét nghiệm phù hợp trên mẫu dịch ối hoặc gai nhau có thể giúp chẩn đoán.",
          "Tư vấn cũng hữu ích trước hôn nhân, khi chuẩn bị sinh con hoặc khi người bệnh cần hiểu kết quả xét nghiệm di truyền. Cần tôn trọng sự tự nguyện và bảo mật."],
        quiz: "NIPT báo nguy cơ cao đối với một bất thường NST. Có thể kết luận gì?",
        options: ["Chắc chắn mắc", "Cần đánh giá thêm", "Chắc chắn không mắc"], answer: 1, why: "Sàng lọc có thể cho kết quả dương tính giả. Cần phân biệt thông tin nguy cơ với kết quả xét nghiệm chẩn đoán."
      },
      {
        time: "16:18", section: 3, label: "Sàng lọc sơ sinh và PKU", figure: "pku",
        title: "Tại sao phát hiện PKU sớm lại có ích?",
        note: "Trong bệnh phenylketonuria (PKU) điển hình, biến thể ở gene <b>PAH</b> làm giảm hoạt tính enzyme chuyển phenylalanine thành tyrosine. Phenylalanine tích luỹ có thể gây tổn thương hệ thần kinh.",
        more: ["PKU di truyền lặn trên NST thường. Sàng lọc sơ sinh giúp phát hiện sớm dấu hiệu nghi ngờ để làm xét nghiệm xác nhận.",
          "Kiểm soát lượng phenylalanine theo hướng dẫn chuyên môn có thể giảm hậu quả của bệnh. Đây là amino acid thiết yếu nên cơ thể vẫn cần một lượng phù hợp.",
          "Chế độ dinh dưỡng làm thay đổi mức biểu hiện bệnh nhưng không làm biến thể PAH biến mất."],
        quiz: "Ở PKU điển hình, chất nào có thể tích luỹ?",
        options: ["Phenylalanine", "Hemoglobin", "Tyrosine"], answer: 0, why: "Khi hoạt tính enzyme PAH giảm, cơ chất phenylalanine không được chuyển hoá hiệu quả thành tyrosine."
      },
      {
        time: "17:09", section: 4, label: "Bốn hướng liệu pháp gene", figure: "therapy",
        title: "Liệu pháp gene tác động bằng cách nào?",
        note: "Có thể bổ sung bản sao gene hoạt động, giảm hoạt động có hại, chỉnh sửa DNA hoặc giúp loại bỏ tế bào bệnh. Mục tiêu chung là <b>điều chỉnh chức năng tế bào</b> để điều trị.",
        more: ["Bổ sung gene có thể giúp tế bào tạo protein còn thiếu dù bản sao có biến thể vẫn ở đó. Ức chế gene làm giảm sản phẩm có hại.",
          "Chỉnh sửa làm thay đổi DNA ở vị trí mục tiêu. Một số liệu pháp khác giúp hệ miễn dịch nhận diện và tiêu diệt tế bào bệnh.",
          "Phân biệt can thiệp trực tiếp trong cơ thể (in vivo) với can thiệp trên tế bào bên ngoài cơ thể trước khi đưa trở lại (ex vivo)."],
        quiz: "Một bản sao hoạt động được bổ sung, bản cũ vẫn còn. Đây là hướng nào?",
        options: ["Sàng lọc", "Ức chế gene", "Bổ sung gene"], answer: 2, why: "Bổ sung tạo thêm nguồn sản phẩm chức năng mà không nhất thiết phải sửa bản gene cũ."
      },
      {
        time: "19:23", section: 4, label: "RPE65 và hồng cầu hình liềm", figure: "examples",
        title: "Hai ví dụ, hai mục tiêu điều trị",
        note: "Với một số bệnh võng mạc do biến thể ở cả hai bản sao <b>RPE65</b>, liệu pháp bổ sung gene có thể cải thiện chức năng thị giác. Với bệnh hồng cầu hình liềm, một hướng chỉnh sửa giúp tăng hemoglobin thai (HbF).",
        more: ["RPE65 liên quan đến chu trình thị giác. Liệu pháp bổ sung bản sao chức năng chỉ phù hợp một số trường hợp bệnh võng mạc, không áp dụng cho mọi nguyên nhân gây mù.",
          "Ví dụ cập nhật. Casgevy sử dụng chỉnh sửa gene ở tế bào gốc tạo máu để tăng HbF, giúp giảm hiện tượng hồng cầu biến dạng. Cơ chế này không cần sửa trực tiếp biến thể HBB.",
          "Một ví dụ khác trong bài là suy giảm miễn dịch nặng do thiếu ADA. Phải liên hệ từng bệnh với đúng gene và loại tế bào liên quan."],
        quiz: "Gene nào gắn với ví dụ bệnh võng mạc trong bài?",
        options: ["RPE65", "HBB", "PAH"], answer: 0, why: "RPE65 liên quan chức năng võng mạc. HBB liên quan chuỗi β của hemoglobin, PAH liên quan chuyển hoá phenylalanine."
      },
      {
        time: "21:28", section: 4, label: "Giới hạn và đạo đức", figure: "limits",
        title: "Vì sao chưa thể dùng cho mọi bệnh?",
        note: "Hiệu quả phụ thuộc vào khả năng tác động đúng tế bào, kiểm soát tác dụng ngoài ý muốn và duy trì lợi ích. Còn phải xét <b>sự đồng thuận, ảnh hưởng tới thế hệ sau và khả năng tiếp cận</b>.",
        more: ["Tế bào soma là các tế bào cơ thể ngoài dòng sinh dục. Thay đổi chỉ ở tế bào soma của người được điều trị thường không truyền cho con.",
          "Thay đổi ở dòng sinh dục có khả năng truyền cho các thế hệ sau, đặt ra vấn đề an toàn và đạo đức khác hẳn.",
          "Một số liệu pháp đã được phê duyệt cho chỉ định cụ thể. Điều đó không có nghĩa mọi bệnh di truyền đều có thể chữa khỏi, hay mọi người đều dễ tiếp cận."],
        quiz: "Ví dụ nào là vấn đề về công bằng trong tiếp cận điều trị?",
        options: ["Tác động nhầm vị trí", "Hiệu quả giảm dần", "Chi phí quá cao"], answer: 2, why: "Chi phí có thể giới hạn cơ hội được điều trị. Hai lựa chọn còn lại thuộc nhóm khó khăn về kĩ thuật và an toàn."
      },
      {
        time: "24:16", section: 2, label: "Luyện di truyền liên kết X", figure: "linkedX",
        title: "Trong số con trai hay trong tất cả các con?",
        note: "Xét bệnh máu khó đông do allele lặn trên X. Mẹ XᴴXʰ, bố XᴴY. Xác suất mắc bệnh <b>trong số con trai</b> là 1/2. Xác suất <b>sinh con trai mắc bệnh</b> là 1/4 nếu trai và gái có khả năng như nhau.",
        more: ["Phần luyện tập nhắc lại PKU, Turner (45,X), Klinefelter (47,XXY), Down thể ba 21 và bệnh liên kết giới tính. Từ 25:56, cô nhắc đến máu khó đông.",
          "Ví dụ mở rộng. Bố cho Y với mọi con trai và Xᴴ với mọi con gái. Mẹ truyền Xʰ với xác suất ½, độc lập với giới tính con.",
          "Nếu đã biết là con trai, chỉ so hai ô nhận Y. Nếu chưa biết giới tính, tính trên cả bốn ô. Đây là mô hình Mendel giả định biểu hiện hoàn toàn."],
        quiz: "Với cặp bố mẹ trên, biết con là con trai. Xác suất con không mắc bệnh là bao nhiêu?",
        options: ["25%", "50%", "75%"], answer: 1, why: "Trong hai khả năng XᴴY và XʰY của con trai, một khả năng không bệnh. Không nhân thêm ½ xác suất sinh con trai."
      }
    ]
  }
};
