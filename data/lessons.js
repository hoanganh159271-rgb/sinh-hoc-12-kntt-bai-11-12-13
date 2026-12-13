window.BIO12_LESSONS = [
  {
    id: "b11", code: "Bài 11", title: "Liên kết gene và hoán vị gene",
    pages: "SGK tr. 54–59 · Di truyền nhiễm sắc thể",
    summary: "Ở đậu ngọt, F₂ có nhiều cây giống bố mẹ hơn dự đoán từ tỉ lệ 9 ∶ 3 ∶ 3 ∶ 1. Vì sao hai tính trạng lại thường đi cùng nhau?",
    overview: [
      ["Cùng nằm trên NST", "Hai gene có thể cùng nằm trên một nhiễm sắc thể (NST), nên các allele của chúng thường được truyền cùng nhau."],
      ["Theo dấu giao tử", "Khi lai phân tích, cơ thể đồng hợp lặn chỉ cho một loại giao tử. Nhờ đó, ta đọc được giao tử của F₁ qua đời con."],
      ["Đổi đoạn khi giảm phân", "Trao đổi chéo giữa hai vị trí gene có thể tạo tổ hợp allele mới. Hai nhóm con mới giúp tính tần số hoán vị."],
      ["Lập bản đồ", "Từ tần số tái tổ hợp ở các đoạn ngắn, ta ước tính khoảng cách giữa các gene và dự đoán kết quả lai."]
    ],
    objectives: [
      "Mô tả phép lai dùng ruồi đực F₁ và rút ra khái niệm liên kết gene.",
      "Giải thích cơ sở tế bào học và vai trò của liên kết gene.",
      "So sánh kết quả khi thay bằng ruồi cái F₁ và phát biểu khái niệm hoán vị gene.",
      "Giải thích trao đổi chéo, tính tần số hoán vị gene và nêu ý nghĩa của tái tổ hợp.",
      "Đọc bản đồ di truyền và nêu giá trị dự đoán trong chọn giống, y học.",
      "So sánh quan điểm của Mendel và Morgan về tính quy luật của hiện tượng di truyền."
    ],
    sections: [
      {
        id: "b11-s1", title: "I. Liên kết gene", page: "54–55",
        lead: "Khi các gene nằm trên cùng một NST, chúng có xu hướng di truyền cùng nhau. Hiện tượng này gọi là [[liên kết gene]].",
        anchors: ["parent","test","result","role"],
        points: [
          "<strong>1. Chọn hai dòng thuần.</strong> Ở ruồi giấm, B quy định thân xám, b quy định thân đen. V quy định cánh dài, v quy định cánh cụt. B và V trội hoàn toàn. Lai BV/BV với bv/bv thu được toàn bộ F₁ [[BV/bv]], thân xám, cánh dài.",
          "<strong>2. Quan sát giao tử qua đời con.</strong> Morgan cho ruồi [[đực F₁]] lai với ruồi cái bv/bv. Đây là [[lai phân tích]]. Ruồi cái chỉ cho bv, nên mỗi kiểu hình con cho biết bố đã truyền tổ hợp nào.",
          "<strong>3. Đối chiếu dự đoán.</strong> Nếu phân li độc lập, dự kiến bốn nhóm con ngang nhau. Thực tế chỉ có xám dài và đen cụt theo tỉ lệ [[1 ∶ 1]]. Hai NST tương đồng phân li, mang theo BV hoặc bv nguyên vẹn. Đây là liên kết hoàn toàn trong phép lai này.",
          "<strong>4. Vì sao có lợi?</strong> Liên kết giúp duy trì các tổ hợp allele thích nghi và hạn chế biến dị tổ hợp. Trong chọn giống, một [[chỉ thị phân tử]] liên kết chặt với gene mong muốn giúp sàng lọc cá thể có khả năng mang allele đó."
        ],
        image: {
          src:"assets/images/b11-drosophila.jpg",alt:"Ruồi giấm Drosophila melanogaster",
          look:"Quan sát màu thân và chiều dài cánh của ruồi. Đây là hai đặc điểm được theo dõi trong phép lai. Ảnh của một cá thể không cho biết nó có thuần chủng hay không.",
          legend:[{en:"Drosophila melanogaster",vi:"Ruồi giấm có vòng đời ngắn, nhiều con và bộ NST 2n = 8."}]
        },
        more:[
          {id:"locus",title:"Viết và vẽ kiểu gene liên kết thế nào?",body:[
            "Mỗi gene có một vị trí xác định trên NST, gọi là [[locus]]. Các gene phân bố dọc theo NST và cùng tạo thành một nhóm liên kết. Hai allele của một gene nằm ở cùng locus trên hai NST tương đồng của cơ thể lưỡng bội.",
            "Kẻ hai đường song song. Đặt A và a thẳng cột, sau đó đặt B và b ở cột thứ hai. Dấu / ngăn hai NST. Với cá thể dị hợp cả hai gene, chỉ có hai cách sắp xếp khác nhau. Đổi chỗ cả hai hàng không tạo thêm kiểu gene.",
            "AB/ab là dị hợp đều. Ab/aB là dị hợp chéo. Kí hiệu AaBb cho biết các allele nhưng chưa chỉ ra allele nào đi cùng nhau. Trong ví dụ của Morgan, cột thứ nhất là B/b, cột thứ hai là V/v."
          ],figure:"phase"},
          {id:"groups",title:"Khi nào số nhóm liên kết bằng n?",body:[
            "Trong bài tập thông thường, mỗi cặp NST tương đồng ứng với một nhóm. Với 2n = 8, ruồi giấm có [[4]] nhóm. Nếu đề quy định đếm riêng vùng không tương đồng trên Z và W ở gà mái, cộng hai nhóm riêng này với 38 nhóm NST thường.",
            "Ở ruồi giấm đực, giảm phân bình thường không có hoán vị gene. Đây là đặc điểm của đối tượng đang xét. Nhiều loài có hoán vị ở cả hai giới."
          ]},
          {id:"marker",title:"Từ liên kết đến chọn giống",body:[
            "Chỉ thị phân tử có thể là một trình tự nucleotide ở gần gene cần theo dõi. Hai vị trí càng ít bị tách bởi tái tổ hợp thì dự đoán càng đáng tin. Ví dụ, có thể dùng chỉ thị gần gene kháng bệnh để sàng lọc cây con trước khi tính trạng biểu hiện.",
            "SGK còn nêu trường hợp chuyển đoạn NST đưa các gene có lợi lên cùng một NST. Chúng có thể được giữ cùng nhau qua nhiều thế hệ."
          ]},
          {id:"self",title:"Mở rộng · Tự thụ phấn khác lai phân tích ra sao?",body:[
            "Cà chua cao, quả tròn AB/ab liên kết hoàn toàn tự thụ. Cả hai bên cho ½ AB và ½ ab. Bốn ô có xác suất như nhau cho tỉ lệ kiểu gene 1 AB/AB ∶ 2 AB/ab ∶ 1 ab/ab.",
            "Nếu trội hoàn toàn, F₂ có 3 cao tròn ∶ 1 thấp bầu dục. Vẫn có thể xuất hiện kiểu hình khác cây tự thụ dù không có giao tử tái tổ hợp."
          ],figure:"tomato"}
        ],
        apply:{name:"Nhận diện pha liên kết",task:"Lai phân tích một cây dị hợp hai gene liên kết hoàn toàn. Đời con gồm 52 cây cao, quả dài và 48 cây thấp, quả tròn. A quy định cao, B quy định tròn, đều trội hoàn toàn. Cây ban đầu có kiểu gene nào?",
          steps:["Cây đồng hợp lặn cho duy nhất ab. Vì vậy cây cao, quả dài nhận Ab. Cây thấp, quả tròn nhận aB.","Hai nhóm gần 1 ∶ 1 và không có nhóm khác. Với giả thiết liên kết hoàn toàn, đây là hai giao tử gốc.","Viết mỗi giao tử gốc trên một hàng. Cây cần tìm là [[Ab/aB]]."],
          trap:"Cơ thể dị hợp hai gene luôn cho bốn loại giao tử.",verdict:false,why:"Trong liên kết hoàn toàn, hai tổ hợp trên hai NST được giữ nguyên nên chỉ có hai loại.",q:"b11-mcq-15"},
        lab:"Thử hai pha liên kết với f = 0%", preset:["trans",0]
      },
      {
        id:"b11-s2",title:"II. Hoán vị gene",page:"56–57",
        lead:"Trao đổi chéo có thể làm các allele tương ứng đổi chỗ giữa hai NST tương đồng và tạo ra tổ hợp allele mới. Đó là [[hoán vị gene]].",
        anchors:["female","mechanism","rate","effect"],
        points:[
          "<strong>1. Đổi giới tính của F₁.</strong> Cho [[ruồi cái F₁]] BV/bv lai với ruồi đực bv/bv. Bên cạnh xám dài và đen cụt còn có xám cụt và đen dài. Hai nhóm mới nhận [[Bv và bV]] từ mẹ.",
          "<strong>2. Tìm nguyên nhân.</strong> Ở [[kì đầu giảm phân I]], hai NST kép tương đồng tiếp hợp. Hai chromatid khác nguồn gốc (không chị em) có thể trao đổi đoạn tương ứng giữa hai locus. Một lần như vậy làm [[2 trong 4]] chromatid mang tổ hợp mới.",
          "<strong>3. Đếm đúng nhóm.</strong> Tần số hoán vị gene f là tỉ lệ phần trăm giao tử [[tái tổ hợp]]. Theo Hình 11.2, BV và bv mỗi loại chiếm 41,5%. Bv và bV mỗi loại chiếm 8,5%. Do đó f = 8,5% + 8,5% = [[17%]]. Trong mô hình thông thường, 0% ≤ f ≤ [[50%]].",
          "<strong>4. Tạo biến dị.</strong> Giao tử tái tổ hợp kết hợp ngẫu nhiên khi thụ tinh, tạo thêm tổ hợp kiểu gene và có thể tạo kiểu hình mới. Đây là nguồn biến dị cho [[tiến hoá và chọn giống]]. Trao đổi các đoạn tương ứng sắp xếp lại những allele đã có."
        ],
        table:{headers:["Lai phân tích","Đực F₁ × cái lặn","Cái F₁ × đực lặn"],rows:[
          ["BV → xám dài","50%","41,5%"],["bv → đen cụt","50%","41,5%"],["Bv → xám cụt","0%","8,5%"],["bV → đen dài","0%","8,5%"],["Tổng tái tổ hợp","[[0%]]","[[17%]]"]
        ]},
        image:{src:"assets/images/b11-crossing-over.svg",alt:"Trao đổi chéo ở cơ thể Ab/aB",
          look:"Đọc hai NST màu hồng và xanh ở phía trên. Pha ban đầu là Ab/aB. Đi theo các đoạn đổi màu xuống dưới, hai chromatid ở giữa mang AB và ab. Hình này dùng pha khác ví dụ BV/bv của Morgan.",
          legend:[{en:"Ab, aB",vi:"Hai tổ hợp gốc trên hình."},{en:"Recombinants",vi:"Hai tổ hợp tái tổ hợp là AB và ab."}]
        },
        more:[
          {id:"cells",title:"Hình 11.3 · Vì sao 34% tế bào cho f = 17%?",body:[
            "Theo dõi hai nhánh sau khi NST nhân đôi. Trong 100 tế bào, 34 tế bào có đúng một trao đổi chéo giữa hai locus, 66 tế bào không có. Sau hai lần phân bào, xét các sản phẩm giảm phân có cơ hội được truyền như nhau.",
            "Nhánh 34% có một nửa số sản phẩm tái tổ hợp. Nhánh 66% chỉ cho tổ hợp gốc. Tổng tỉ lệ tái tổ hợp là [[34% × ½ = 17%]]. Mỗi loại gốc chiếm 33% + 8,5% = 41,5%.",
            "Chỉ dùng phép chia đôi trên với giả thiết như hình. Một tế bào sinh tinh có thể cho bốn tinh trùng. Một tế bào sinh trứng chỉ cho một trứng chức năng. Tỉ lệ toàn cơ thể cần xét nhiều lần giảm phân."
          ],figure:"cells"},
          {id:"phase",title:"Đổi pha và tính nhanh bốn loại giao tử",body:[
            "Đọc hai hàng trước. Với AB/ab, hai loại gốc là AB và ab. Với Ab/aB, hai loại gốc là Ab và aB. Hai loại còn lại là tái tổ hợp.",
            "Khi f ghi theo phần trăm, mỗi loại gốc chiếm [[(100% − f)/2]], mỗi loại tái tổ hợp chiếm [[f/2]]. Với f = 20%, các tỉ lệ lần lượt là 40%, 40%, 10%, 10%. Khi f = 50%, bốn loại bằng nhau, không thể suy ra pha chỉ từ số lượng.",
            "Trong lai phân tích, dùng tỉ lệ con thay cho tỉ lệ giao tử khi nhận biết được từng kiểu, các nhóm sống như nhau và mẫu đủ lớn. Với mẫu hữu hạn, các số đếm cùng nhóm có thể chênh lệch."
          ],figure:"phase"},
          {id:"prob",title:"Nâng cao · Ghép xác suất và suy ngược từ đời con",body:[
            "Nếu hai nhóm gene nằm trên hai cặp NST phân li độc lập, hãy tính riêng từng nhóm rồi nhân. Với AB/ab và DE/de có f lần lượt 20% và 40%, xác suất AB De = 0,4 × 0,2 = [[0,08]].",
            "Nếu cả hai bố mẹ đều dị hợp ở cả hai locus, mỗi gene quy định một tính trạng, trội hoàn toàn, phân li bình thường, thụ tinh ngẫu nhiên và sức sống như nhau, đặt x = P(aabb) = P(ab từ bố) × P(ab từ mẹ).",
            "Vì P(aa) = P(bb) = ¼, suy ra P(A–bb) = P(aaB–) = ¼ − x và P(A–B–) = ½ + x. Dấu – chỉ allele còn lại có thể trội hoặc lặn. Nếu một bên không dị hợp cả hai gene, hãy liệt kê giao tử từng bên."
          ]}
        ],
        apply:{name:"Tính f từ số liệu lai phân tích",task:"Bài 2 trang 59. Lai phân tích ruồi cái dị hợp thân xám, mắt đỏ. Đếm được 721 xám đỏ, 751 đen tím, 49 xám tím, 45 đen đỏ. Hai gene di truyền như thế nào?",
          steps:["Đối chiếu bốn nhóm. Xám đỏ và đen tím chiếm đa số. Hai nhóm ít gặp có tổ hợp màu thân và màu mắt mới.","Cộng số con tái tổ hợp được 49 + 45 = 94. Tổng số con là 721 + 751 + 49 + 45 = 1 566.","Tính f = 94/1 566 × 100% ≈ [[6,0%]]. Hai gene liên kết, có hoán vị gene ở ruồi cái dị hợp. Dữ liệu này xét màu mắt, khác ví dụ kích thước cánh."],
          trap:"Mỗi nhóm tái tổ hợp chiếm 8,5% nên f bằng 8,5%.",verdict:false,why:"Phải cộng cả hai loại giao tử tái tổ hợp. Tổng là 17%.",q:"b11-sa-07"},
        widgetId:"b11-gamete-lab",lab:"Mô phỏng màu thân và dạng cánh với f = 17%",preset:["cis",17]
      },
      {
        id:"b11-s3",title:"III. Bản đồ di truyền",page:"58–59",
        lead:"Bản đồ di truyền biểu diễn [[trật tự]] và [[khoảng cách tương đối]] giữa các gene trên NST. Hãy đọc đơn vị trước khi tính.",
        anchors:["map","units","predict"],
        points:[
          "<strong>Bản đồ liên kết.</strong> Dựa vào tần số tái tổ hợp để ước tính khoảng cách. Trên đoạn ngắn, 1% tái tổ hợp tương ứng xấp xỉ [[1 cM]] (centimorgan). Hai gene nằm càng gần nhau thường càng khó bị tách bởi trao đổi chéo.",
          "<strong>Bản đồ vật lí.</strong> Đo chiều dài DNA bằng số [[cặp nucleotide]] (bp). Hai bản đồ của cùng một đoạn NST cho cùng thứ tự các gene. Mức trao đổi chéo thay đổi theo vùng nên không có hệ số chung để đổi cM sang bp.",
          "<strong>Dự đoán kết quả.</strong> Bản đồ giúp ước tính tỉ lệ tổ hợp mới trong phép lai để chọn giống. Trong y học, các chỉ thị di truyền có thể giúp khoanh vùng gene liên quan đến bệnh."
        ],
        table:{headers:["Tiêu chí","Bản đồ liên kết","Bản đồ vật lí"],rows:[
          ["Dữ liệu","Tần số tái tổ hợp","Độ dài đoạn DNA"],["Đơn vị","[[cM]]","[[bp, kb, Mb]]"],["Câu hỏi","Hai gene dễ tách nhau đến đâu?","Hai vị trí cách nhau bao nhiêu cặp nucleotide?"]
        ]},
        image:{src:"assets/images/b11-linkage-map.svg",alt:"Các mốc gene trên bản đồ liên kết của ruồi giấm",
          look:"Tìm mốc 13,0 và 31,0 trên dải xanh. Khoảng cách giữa hai mốc là 31,0 − 13,0 = 18 cM. Số 104,5 ở cuối là tọa độ trên bản đồ, không phải phần trăm giao tử.",
          legend:[{en:"Wild Type",vi:"Kiểu hình dại ở hàng trên."},{en:"Mutant Type",vi:"Kiểu hình đột biến tương ứng ở hàng dưới."}]
        },
        more:[
          {id:"long",title:"Nâng cao · Vì sao bản đồ dài hơn 50 cM?",body:[
            "Khoảng cách bản đồ có thể cộng qua các mốc trung gian. Với hai điểm xa nhau, nhiều trao đổi chéo có thể khôi phục cách sắp xếp ban đầu ở hai đầu. Chỉ đếm tổ hợp ở hai đầu sẽ bỏ sót một số lần trao đổi.",
            "Tần số tái tổ hợp lí thuyết trong phép lai hai điểm tối đa [[50%]]. Khi f = 50%, hai gene có thể ở hai NST khác nhau hoặc ở rất xa nhau trên cùng NST. Không suy ra chính xác f chỉ từ khoảng cách 100 cM."
          ]},
          {id:"estimate",title:"Từ bản đồ đến số con dự kiến",body:[
            "Giả sử hai gene cách nhau 6 cM, đoạn ngắn và có hoán vị ở giới đang xét. Lấy gần đúng f = 6%. Trong 1 000 con lai phân tích, kì vọng có 60 con tái tổ hợp, khoảng [[30 con]] mỗi kiểu mới.",
            "Kiểm tra giới tính và loài trước khi dùng bản đồ. Với ruồi giấm đực giảm phân bình thường, f = 0% dù hai gene cách nhau nhiều cM."
          ]}
        ],
        apply:{name:"Sắp xếp gene trên NST",task:"Biết khoảng cách AB = 6 cM, BC = 11 cM, AC = 17 cM. Gene nào ở giữa?",
          steps:["Xác định hai đầu ngoài cùng của đoạn dài nhất là A và C.","Kiểm tra 6 + 11 = 17. Hai đoạn ngắn có chung điểm B.","Thứ tự là [[A–B–C]] hoặc C–B–A. Đổi chiều đọc vẫn giữ nguyên gene ở giữa."],
          trap:"Hai đoạn DNA có cùng số cặp nucleotide vẫn có thể có độ dài khác nhau theo cM.",verdict:true,why:"Xác suất trao đổi chéo có thể khác nhau giữa các vùng có cùng độ dài DNA.",q:"b11-mcq-26"},
        lab:"Mô phỏng đoạn ngắn với f ≈ 6%",preset:["cis",6]
      },
      {
        id:"b11-s4",title:"IV. Quan điểm của Mendel và Morgan",page:"58–59",
        lead:"Mendel nhận ra quy luật qua tỉ lệ đời con. Morgan giải thích vì sao vị trí gene trên [[nhiễm sắc thể]] có thể làm thay đổi những tỉ lệ ấy.",
        anchors:["mendel","morgan","compare"],
        points:[
          "<strong>Mendel và đậu Hà Lan.</strong> Mỗi tính trạng được xét gắn với một cặp nhân tố di truyền, mỗi bên bố mẹ truyền một nhân tố. Các nhân tố tồn tại riêng rẽ, [[không pha trộn]], phân li khi hình thành giao tử và kết hợp ngẫu nhiên khi thụ tinh. Mendel dùng xác suất và thống kê để kiểm tra dự đoán.",
          "<strong>Morgan và ruồi giấm.</strong> Các nhân tố di truyền chính là gene nằm trên NST. Sự phân li của NST giải thích vì sao các gene cùng NST thường đi cùng nhau. [[Trao đổi chéo]] có thể phá vỡ liên kết giữa hai locus. Đây là bằng chứng ủng hộ thuyết di truyền NST.",
          "<strong>Điểm nối.</strong> Mỗi cặp allele vẫn phân li. Việc hai cặp allele có phân li độc lập với nhau hay không phụ thuộc cách các gene phân bố và tái tổ hợp. Hãy so các dự đoán dưới đây với kết quả thực nghiệm."
        ],
        table:{headers:["Lai phân tích F₁","Độc lập","Liên kết hoàn toàn","Có hoán vị, 0 < f < 50%"],rows:[
          ["Vị trí điển hình","Hai cặp NST","Cùng NST","Cùng NST"],["Hai loại gốc","Mỗi loại 25%","Mỗi loại 50%","Mỗi loại (100% − f)/2"],["Hai loại tái tổ hợp","Mỗi loại 25%","Không có","Mỗi loại f/2"],["Đời con","[[1 ∶ 1 ∶ 1 ∶ 1]]","[[1 ∶ 1]]","Hai nhóm lớn, hai nhóm nhỏ"]
        ]},
        note:"Bảng xét cơ thể dị hợp hai gene, mỗi gene quy định một tính trạng, trội hoàn toàn và các nhóm con có sức sống ngang nhau. Các tỉ lệ là giá trị kì vọng.",
        image:{src:"assets/images/b11-linked-vs-unlinked.svg",alt:"So sánh hai cặp gene phân li độc lập và liên kết hoàn toàn",
          look:"Đếm loại giao tử ở mỗi phía. Bên trái có bốn loại, bên phải có hai. Các ô trong hình mô tả hai cá thể dị hợp lai với nhau. Bảng “Lai phân tích F₁” xét phép lai với cá thể đồng hợp lặn.",
          legend:[{en:"Unlinked genes",vi:"Hai gene trên hai cặp NST khác nhau."},{en:"Linked genes",vi:"Hai gene cùng NST, ví dụ ở đây giả định liên kết hoàn toàn."}]
        },
        more:[
          {id:"ratios",title:"Phân biệt tỉ lệ 9 ∶ 3 ∶ 3 ∶ 1 và 1 ∶ 1 ∶ 1 ∶ 1",body:[
            "Với hai gene phân li độc lập, mỗi gene quy định một tính trạng trội hoàn toàn, các kiểu gene có sức sống ngang nhau, lai AaBb × AaBb cho (3 ∶ 1) × (3 ∶ 1) ở đời con. Lai AaBb × aabb cho (1 ∶ 1) × (1 ∶ 1).",
            "Quay lại đậu ngọt ở đầu bài. Gene quy định màu hoa và dạng hạt phấn liên kết có thể làm tổ hợp giống bố mẹ xuất hiện nhiều hơn. Trao đổi chéo giúp giải thích sự xuất hiện của nhóm kiểu hình mới ít gặp."
          ]},
          {id:"proof",title:"Có thể khẳng định vị trí gene chỉ từ tỉ lệ không?",body:[
            "Bốn nhóm ngang nhau trong lai phân tích phù hợp với phân li độc lập. Hai gene cùng NST có tần số tái tổ hợp xấp xỉ 50% cũng có thể cho kết quả tương tự.",
            "Muốn kết luận chắc chắn, cần dữ kiện bổ sung về vị trí gene, cỡ mẫu hoặc phép lai khác. Đừng biến một dấu hiệu gợi ý thành kết luận tuyệt đối."
          ]}
        ],
        apply:{name:"Chọn mô hình giải thích số liệu",task:"Lai phân tích cơ thể dị hợp hai gene thu được 400 AB, 400 ab, 100 Ab và 100 aB, kí hiệu theo giao tử của F₁. Mô hình nào phù hợp?",
          steps:["Nếu phân li độc lập, mỗi nhóm kì vọng có 250 con. Nếu liên kết hoàn toàn chỉ có hai nhóm.","Có đủ bốn nhóm với hai nhóm nhỏ rõ rệt, phù hợp liên kết gene có hoán vị. Hai tổ hợp gốc là AB và ab.","Lấy (100 + 100)/1 000 × 100% = [[20%]]. Kiểm tra lại trên mô phỏng với pha AB/ab."],
          trap:"Trong mẫu trên, A và a vẫn phân li theo tỉ lệ 1 ∶ 1 dù tỉ lệ AB và Ab khác nhau.",verdict:true,why:"Có 400 AB + 100 Ab mang A và 400 ab + 100 aB mang a. Liên kết gene vẫn phù hợp với quy luật phân li của từng cặp allele.",q:"b11-tf-09"},
        lab:"Đối chiếu bốn nhóm ở f = 20%",preset:["cis",20]
      }
    ]
  },
  {
    id: "b12",
    code: "Bài 12",
    title: "Đột biến nhiễm sắc thể",
    pages: "SGK tr. 60–66 · Chương 2: Di truyền nhiễm sắc thể",
    summary: "Đột biến NST gồm thay đổi cấu trúc và thay đổi số lượng. Hãy đọc trật tự các đoạn, đếm từng cặp, sau đó mới tính tổng số NST.",
    objectives: [
      "Phân biệt cơ chế, sự thay đổi số lượng gene, chiều dài DNA và hậu quả của 4 dạng đột biến cấu trúc NST.",
      "Phân biệt được đột biến lệch bội (2n±1, 2n±2) với tự đa bội (3n, 4n) và dị đa bội (song lưỡng bội).",
      "Giải thích tác hại, vai trò trong nghiên cứu, tiến hoá và chọn giống, cùng mối liên hệ giữa di truyền và biến dị."
    ],
    sections: [
      {
        id: "b12-s1",
        title: "I. Đột biến cấu trúc nhiễm sắc thể",
        lead: "Tác nhân vật lí, hoá học có thể làm DNA đứt gãy. Việc nối sai các đoạn hoặc trao đổi chéo không cân khi NST tiếp hợp lệch có thể làm biến đổi cấu trúc.",
        points: [
          "<strong>Mất đoạn.</strong> ABCDEF → ABEF. Đoạn CD mất đi, có thể làm mất các gene quan trọng và giảm sức sống.",
          "<strong>Lặp đoạn.</strong> ABCDEF → ABCDCDEF. Thêm bản sao CD có thể thay đổi mức biểu hiện gene. Trao đổi chéo không cân có thể tạo một chromatid lặp đoạn và một chromatid mất đoạn.",
          "<strong>Đảo đoạn.</strong> ABCDEF → ABDCEF. Đoạn CD quay 180° rồi gắn lại. Đảo đoạn đơn giản giữ lượng DNA nhưng vị trí mới hoặc điểm đứt có thể ảnh hưởng hoạt động gene.",
          "<strong>Chuyển đoạn.</strong> Một đoạn chuyển vị trí trên cùng NST hoặc sang NST không tương đồng. Hai NST có thể trao đổi đoạn cho nhau (tương hỗ) hoặc chỉ chuyển theo một chiều. Một số chuyển đoạn làm giảm khả năng sinh sản."
        ],
        image: {
          src: "assets/images/b12-structural-mutations.svg",
          alt: "Sơ đồ bốn dạng đột biến cấu trúc nhiễm sắc thể: mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn",
          legend: [
            { en: "Deletion", vi: "Mất đoạn: mất hẳn một đoạn NST" },
            { en: "Duplication", vi: "Lặp đoạn: nhân đôi một đoạn NST" },
            { en: "Inversion", vi: "Đảo đoạn: đoạn bị đứt quay 180° và nối lại" },
            { en: "Translocation", vi: "Chuyển đoạn: trao đổi đoạn giữa các NST không tương đồng" }
          ]
        },
        table: {
          headers: ["Dạng", "Số bản sao gene ở vùng xét", "Chiều dài NST", "Nhóm liên kết", "Ví dụ"],
          rows: [
            ["Mất đoạn", "Giảm", "Giảm", "Các gene còn lại vẫn cùng nhóm", "Hội chứng tiếng mèo kêu (mất cánh ngắn NST 5)"],
            ["Lặp đoạn", "Tăng", "Tăng", "Không đổi (tăng bản sao)", "Mắt dẹt Bar ở ruồi giấm; lặp cánh ngắn NST 17"],
            ["Đảo đoạn", "Không đổi", "Không đổi", "Không đổi (đổi trật tự gene)", "Đảo đoạn quanh tâm động NST số 9 ở người"],
            ["Chuyển giữa hai NST", "Có thể đổi trên từng NST", "Có thể thay đổi", "Đoạn chuyển sang nhóm khác", "Chuyển đoạn 9 và 22 tạo NST Philadelphia"]
          ]
        }
      },
      {
        id: "b12-s2",
        title: "II. Hậu quả của biến đổi cấu trúc",
        lead: "Một NST bị biến đổi cấu trúc vẫn có thể được đếm là một chiếc. Cần xét cả lượng vật chất di truyền và chức năng gene.",
        points: [
          "<strong>Mất đoạn 5p.</strong> Mất một phần cánh ngắn của NST số 5 gây hội chứng tiếng mèo kêu. Người mắc vẫn có thể có 46 NST.",
          "<strong>Chuyển đoạn giữa 9 và 22.</strong> Trong tế bào tạo máu, sự trao đổi này có thể tạo NST 22 ngắn hơn, gọi là NST Philadelphia, mang gene dung hợp BCR::ABL1. Sản phẩm bất thường thúc đẩy tăng sinh tế bào trong bệnh bạch cầu dòng tuỷ mạn (CML).",
          "<strong>Chuyển đoạn cân bằng</strong> không làm thừa hoặc thiếu DNA ở mức xét. Điểm đứt vẫn có thể ảnh hưởng gene. Khi giảm phân, một số giao tử có thể nhận vật chất di truyền không cân bằng."
        ],
        image: {
          src: "assets/images/b12-philadelphia.svg",
          alt: "Sơ đồ chuyển đoạn tương hỗ giữa nhiễm sắc thể số 9 và số 22 tạo nhiễm sắc thể Philadelphia",
          legend: [
            { en: "Chromosome 9 & 22", vi: "Hai NST không tương đồng số 9 và số 22 trước chuyển đoạn" },
            { en: "Translocation t(9;22)", vi: "Đoạn chuyển đổi tạo gene dung hợp BCR::ABL1 trên NST 22 đã biến đổi" }
          ]
        }
      },
      {
        id: "b12-s3",
        title: "III. Lệch bội và sự không phân li",
        lead: "Lệch bội là sự thay đổi số chiếc ở một hay một số cặp NST. Khi số bản sao của nhiều gene thay đổi, cân bằng hoạt động giữa các gene có thể bị ảnh hưởng.",
        points: [
          "<strong>Giảm phân I.</strong> Hai NST tương đồng không tách ở kì sau I. Nếu lần II bình thường, bốn sản phẩm là hai n + 1 và hai n − 1.",
          "<strong>Giảm phân II.</strong> Sau lần I bình thường, hai chromatid chị em không tách ở một tế bào con. Bốn sản phẩm là n, n, n + 1, n − 1.",
          "<strong>Thụ tinh và nguyên phân.</strong> Giao tử n + 1 kết hợp với n cho thể ba, n − 1 kết hợp với n cho thể một. Nếu sai sót xảy ra trong nguyên phân sau thụ tinh, cơ thể có thể có nhiều dòng tế bào (thể khảm).",
          "<strong>Ví dụ ở người.</strong> Thể ba NST 21 tự do thường có 47 NST (Down), thể ba 18 là Edwards. Các kiểu NST giới tính điển hình gồm 45,X (Turner), 47,XXY (Klinefelter) và 47,XXX (ba X)."
        ],
        image: {
          src: "assets/images/b12-nondisjunction.svg",
          alt: "Sơ đồ rối loạn phân li nhiễm sắc thể ở giảm phân I và giảm phân II tạo giao tử lệch bội",
          legend: [
            { en: "Meiosis I nondisjunction", vi: "Không phân li ở giảm phân I tạo 2 giao tử n+1 và 2 giao tử n−1" },
            { en: "Meiosis II nondisjunction", vi: "Không phân li ở giảm phân II tạo 2 giao tử bình thường n, 1 giao tử n+1 và 1 giao tử n−1" }
          ]
        },
        traps: [
          "<strong>Nhìn từng cặp.</strong> 2n − 2 là thể không nếu thiếu cả một cặp, còn 2n − 1 − 1 là thể một kép nếu hai cặp cùng thiếu một chiếc. Tương tự, phân biệt thể bốn (2n + 2) với thể ba kép (2n + 1 + 1).",
          "<strong>Ở một tế bào sinh tinh XY</strong>, nếu X và Y không phân li ở lần I và lần II bình thường, chỉ tạo hai loại tinh trùng XY và O (không mang NST giới tính)."
        ]
      },
      {
        id: "b12-s4",
        title: "IV. Đa bội và cách tính số NST",
        lead: "Thể đa bội có từ ba bộ NST cơ bản. Hãy xác định các bộ có cùng nguồn hay đến từ các loài khác nhau.",
        points: [
          "<strong>Tự đa bội.</strong> Các bộ có cùng nguồn. Giao tử không giảm nhiễm 2n kết hợp với n cho 3n, với 2n cho 4n. Rối loạn phân bào ở hợp tử cũng có thể làm bộ NST tăng gấp đôi.",
          "<strong>Dị đa bội.</strong> Các bộ có nguồn gốc từ những loài khác nhau. Lai xa AA × BB cho AB thường bất thụ. Nhân đôi thành AABB giúp NST có chiếc tương đồng để bắt cặp, có thể khôi phục khả năng sinh sản.",
          "<strong>Vì sao dưa hấu ít hạt?</strong> Lai cây tứ bội và lưỡng bội có thể cho cây tam bội. Ba chiếc trong mỗi nhóm khó phân li đều nên ít giao tử hữu thụ.",
          "<strong>Tính nhanh.</strong> Ở củ cải 2n = 18, thể ba có 19 NST, tam bội có 27 NST. Khi đã nhân đôi và đang ở kì giữa nguyên phân, số chromatid gấp đôi số NST."
        ],
        image: {
          src: "assets/images/b12-ploidy.svg",
          alt: "Minh họa bộ nhiễm sắc thể đơn bội n, lưỡng bội 2n, tam bội 3n và tứ bội 4n",
          legend: [
            { en: "Haploid (n) / Diploid (2n)", vi: "Đơn bội (n) và lưỡng bội (2n) bình thường" },
            { en: "Triploid (3n) / Tetraploid (4n)", vi: "Tam bội 3n thường khó sinh sản hữu tính. Tứ bội 4n có thể tạo giao tử 2n" }
          ]
        },
        secondaryImage: {
          src: "assets/images/b12-watermelon-3n.jpg",
          alt: "Dưa hấu tam bội không hạt được tạo ra nhờ lai giữa cây tứ bội 4n và lưỡng bội 2n"
        },
        table: {
          headers: ["Tiêu chí", "Đột biến lệch bội", "Đột biến đa bội"],
          rows: [
            ["Phạm vi biến đổi", "Xảy ra ở 1 hoặc một vài cặp NST tương đồng", "Xảy ra ở toàn bộ các cặp NST (≥ 3n)"],
            ["Các dạng chính", "Thể một (2n−1), thể ba (2n+1), thể không (2n−2), thể bốn (2n+2)", "Tự đa bội lẻ hoặc chẵn, dị đa bội như thể song lưỡng bội AABB"],
            ["Khả năng sinh sản", "Có thể giảm sức sống hoặc khả năng sinh sản", "3n thường bất thụ, 4n và song lưỡng bội có thể hữu thụ"],
            ["Mức độ phổ biến", "Gặp ở cả thực vật và động vật (kể cả người)", "Phổ biến ở thực vật, rất hiếm gặp ở động vật bậc cao"]
          ]
        },
        widgetId: "b12-ploidy-lab"
      },
      {
        id: "b12-s5",
        title: "V. Vai trò của đột biến và mối quan hệ giữa di truyền với biến dị",
        lead: "Di truyền giúp các thế hệ kế tiếp nhận thông tin từ thế hệ trước. Biến dị tạo nên sự khác nhau giữa con với bố mẹ và giữa các cá thể.",
        points: [
          "<strong>Trong tiến hoá.</strong> Lặp đoạn tạo thêm bản sao gene có thể tích luỹ biến đổi và đảm nhiệm chức năng mới. Lai xa và đa bội hoá có thể góp phần hình thành loài, nhất là ở thực vật.",
          "<strong>Trong nghiên cứu.</strong> So sánh các đoạn bị mất với sự thay đổi tính trạng giúp xác định vùng có thể chứa gene. Đảo và chuyển đoạn giúp nghiên cứu tác động của vị trí lên biểu hiện gene.",
          "<strong>Trong chọn giống.</strong> Một số cây đa bội có cơ quan sinh dưỡng lớn. Lúa mì bánh mì mang sáu bộ cơ bản AABBDD, mỗi bộ có 7 NST nên tổng là 42.",
          "<strong>Qua các thế hệ.</strong> Đột biến và sự tổ hợp lại các allele tạo biến dị di truyền. Di truyền giúp duy trì những biến dị ấy, cung cấp nguyên liệu cho chọn lọc. Thay đổi kiểu hình chỉ do môi trường không đồng nghĩa với thay đổi kiểu gene."
        ],
        figure: "wheat"
      }
    ]
  },
  {
    id: "b13",
    code: "Bài 13",
    title: "Di truyền học người và di truyền y học",
    pages: "SGK tr. 68–74 · Chương 2: Di truyền nhiễm sắc thể",
    summary: "Đọc phả hệ để nhận ra quy luật, xem NST đồ để tìm bất thường lớn và dùng thông tin phân tử để giải thích bệnh do gene. Tư vấn di truyền giúp gia đình hiểu kết quả và cân nhắc lựa chọn.",
    objectives: [
      "Đọc nhanh sơ đồ phả hệ qua 3 bước: xác định trội/lặn, NST thường/NST giới tính X hay Y, và tính xác suất sinh con.",
      "Phân biệt bệnh di truyền phân tử (hồng cầu hình liềm, PKU, bạch tạng) với bệnh/hội chứng đột biến NST (Down, Turner, Klinefelter).",
      "Phân biệt sàng lọc với chẩn đoán, giải thích vai trò của tư vấn di truyền và nêu bốn hướng tiếp cận của liệu pháp gene."
    ],
    sections: [
      {
        id: "b13-s1",
        title: "I. Di truyền học người và di truyền y học",
        lead: "Ở người, khoảng cách thế hệ dài, số con mỗi gia đình thường ít. Vì lí do đạo đức, không thể bố trí các phép lai thực nghiệm như ở ruồi giấm.",
        points: [
          "<strong>Di truyền học người</strong> tìm hiểu sự di truyền, biến dị và quan hệ giữa kiểu gene, môi trường với tính trạng.",
          "<strong>Di truyền y học</strong> ứng dụng các quy luật ấy để giải thích cơ chế bệnh, dự đoán nguy cơ, hỗ trợ chẩn đoán, phòng ngừa và điều trị.",
          "<strong>Ví dụ.</strong> Biến thể ở gene HBB làm thay đổi chuỗi β của hemoglobin. Trong bệnh hồng cầu hình liềm, HbS có thể kết tập khi thiếu oxy và làm hồng cầu biến dạng. Đây là bệnh ở cấp phân tử."
        ],
        image: {
          src: "assets/images/b13-pedigree-nih.svg",
          alt: "Kí hiệu chuẩn của sơ đồ phả hệ quốc tế theo NIH BioArt",
          legend: [
            { en: "Square / Circle", vi: "Hình vuông là nam giới; hình tròn là nữ giới (xếp theo thứ tự từ anh/chị cả bên trái)" },
            { en: "Horizontal & Vertical lines", vi: "Đường ngang nối vợ chồng; đường dọc đi xuống các con cùng thế hệ" },
            { en: "Shaded vs Unshaded", vi: "Kí hiệu tô đậm là người mắc bệnh hoặc mang tính trạng đang nghiên cứu" }
          ]
        },
        table: {
          headers: ["Phương pháp", "Mục đích chính", "Cách tiến hành", "Ví dụ điển hình"],
          rows: [
            ["Nghiên cứu phả hệ", "Xác định gene trội/lặn, nằm trên NST thường hay giới tính", "Theo dõi tính trạng qua nhiều thế hệ trong dòng họ", "Bạch tạng (lặn thường); mù màu, máu khó đông (lặn trên X)"],
            ["Nghiên cứu tế bào học (NST)", "Phát hiện đột biến số lượng và cấu trúc NST", "Quan sát NST co xoắn ở kì giữa nguyên phân, ghép các cặp và so với bộ chuẩn", "Phát hiện hội chứng Down, Turner, Klinefelter, chuyển đoạn"],
            ["Nghiên cứu trẻ đồng sinh", "Đánh giá vai trò của kiểu gene so với môi trường", "So sánh trẻ đồng sinh cùng trứng và khác trứng sống cùng/khác môi trường", "Nhóm máu do kiểu gene quyết định; chiều cao, trí tuệ chịu ảnh hưởng cả hai"],
            ["Nghiên cứu phân tử", "Xác định đột biến ở cấp độ DNA/gene/protein", "Phân tích trình tự DNA hoặc sản phẩm của gene", "Chẩn đoán hồng cầu hình liềm, PKU, xác định gene ung thư"],
            ["Nghiên cứu quần thể", "Ước tính tần số allele và kiểu gene trong quần thể", "Áp dụng định luật Hardy–Weinberg trên dữ liệu quần thể", "Dự báo tỉ lệ người dị hợp mang gene bệnh bạch tạng, tan máu bẩm sinh"]
          ]
        }
      },
      {
        id: "b13-s2",
        title: "II. Lập phả hệ và tính xác suất",
        lead: "Chọn một tính trạng, ghi nhận người biểu hiện trong từng thế hệ rồi vẽ từ trên xuống. Vuông chỉ nam, tròn chỉ nữ. Tô đậm người biểu hiện, đánh số thế hệ I, II, III và cá thể 1, 2, 3.",
        points: [
          "<strong>1. Xét trội hay lặn.</strong> Trong mô hình một gene, trội hoàn toàn, biểu hiện đầy đủ và không có đột biến mới, bố mẹ không mắc sinh con mắc gợi ý lặn. Hai bố mẹ mắc sinh con không mắc gợi ý trội.",
          "<strong>2. Xét vị trí.</strong> Bố truyền X cho mọi con gái và Y cho mọi con trai. Bố không mắc có con gái mắc loại trừ lặn trên X. Bố mắc có con gái không mắc loại trừ trội trên X.",
          "<strong>3. Chọn đúng mẫu số.</strong> Với bệnh lặn trên NST thường, bố mẹ Aa × Aa cho ¼ AA, ½ Aa và ¼ aa. Biết con không mắc thì loại aa, còn ⅓ AA và ⅔ Aa. Xác suất người con đó truyền a là ⅔ × ½ = ⅓.",
          "<strong>Giới hạn.</strong> Ít thế hệ hoặc ít con có thể khiến nhiều quy luật cùng phù hợp. Không kết luận liên kết X chỉ vì thấy nhiều nam mắc hơn."
        ],
        image: {
          src: "assets/images/b13-autosomal-recessive.svg",
          alt: "Sơ đồ di truyền bệnh do gene lặn nằm trên nhiễm sắc thể thường từ bố mẹ dị hợp",
          legend: [
            { en: "Unaffected carrier parents", vi: "Cả bố và mẹ bình thường đều mang 1 allele lặn gây bệnh (Aa)" },
            { en: "Affected 25% / Carrier 50% / Unaffected 25%", vi: "25% aa mắc bệnh, 50% Aa không mắc nhưng mang allele bệnh, 25% AA không mang allele bệnh" }
          ]
        },
        widgetId: "b13-pedigree-tree"
      },
      {
        id: "b13-s3",
        title: "III. NST đồ, tư vấn và sàng lọc",
        lead: "Phả hệ cho biết tình trạng trong gia đình. NST đồ cho thấy số lượng và những thay đổi hình thái đủ lớn. Thông tin phân tử và sinh hoá giúp giải thích những trường hợp cần xem xét từng gene.",
        points: [
          "<strong>Đọc NST đồ.</strong> Ở kì giữa nguyên phân, NST co xoắn rõ. Ghép NST theo kích thước, vị trí tâm động và kiểu băng. Đếm từng nhóm từ 1 đến 22 rồi đọc NST giới tính. Dạng ba NST 21 tự do có 47 chiếc. Down do chuyển đoạn có thể chỉ có 46.",
          "<strong>Y học tư vấn.</strong> Dựa vào phả hệ, quy luật di truyền, đặc điểm quần thể và xét nghiệm để giải thích nguy cơ. Người có tiền sử bệnh trong gia đình, cặp đôi trước hôn nhân hoặc dự định sinh con, người mang thai và người bệnh đều có thể cần tư vấn.",
          "<strong>Sàng lọc trước sinh</strong> như NIPT chỉ ước tính nguy cơ. <strong>Chẩn đoán</strong> một số bất thường có thể dựa vào xét nghiệm trên mẫu dịch ối hoặc gai nhau. Việc lựa chọn cần có tư vấn chuyên môn và tôn trọng quyết định của gia đình.",
          "<strong>Sàng lọc sơ sinh.</strong> Ở PKU điển hình, hoạt tính enzyme PAH giảm khiến phenylalanine tích luỹ. Phát hiện và can thiệp sớm có thể giảm hậu quả mà không thay đổi kiểu gene."
        ],
        image: {
          src: "assets/images/b13-down-karyotype.png",
          alt: "Bộ nhiễm sắc thể đồ của người mắc hội chứng Down có 3 nhiễm sắc thể ở cặp số 21",
          legend: [
            { en: "Trisomy 21 (47, +21)", vi: "Cặp NST số 21 có 3 chiếc thay vì 2 chiếc bình thường" },
            { en: "XY / XX", vi: "Cặp NST giới tính xếp riêng ở góc cuối bên phải" }
          ]
        },
        secondaryImage: {
          src: "assets/images/b13-amniocentesis.png",
          alt: "Chọc ối để lấy mẫu phục vụ xét nghiệm chẩn đoán trước sinh"
        },
        tertiaryImage: {
          src: "assets/images/b13-down-maternal-age.png",
          alt: "Đồ thị nguy cơ sinh con mắc hội chứng Down tăng nhanh theo tuổi của mẹ"
        },
        quaternaryImage: {
          src: "assets/images/b13-karyotype-normal.jpg",
          alt: "Bộ nhiễm sắc thể đồ bình thường ở nam giới 46,XY dùng để đối chứng"
        }
      },
      {
        id: "b13-s4",
        title: "IV. Liệu pháp gene và giới hạn ứng dụng",
        lead: "Liệu pháp gene tác động lên vật chất di truyền hoặc sự biểu hiện gene trong tế bào nhằm điều trị bệnh.",
        points: [
          "<strong>Bốn hướng tiếp cận.</strong> Bổ sung bản sao gene có chức năng, ức chế hoạt động có hại, chỉnh sửa DNA hoặc hỗ trợ loại bỏ tế bào bệnh.",
          "<strong>Hai cách tiếp cận tế bào.</strong> In vivo tác động trực tiếp trong cơ thể. Ex vivo tác động lên tế bào người bệnh ở ngoài cơ thể rồi đưa trở lại. Hiệu quả và thời gian duy trì phụ thuộc từng liệu pháp.",
          "<strong>Thành tựu.</strong> Bổ sung RPE65 có thể cải thiện chức năng thị giác trong một số bệnh võng mạc do biến thể ở cả hai bản sao gene này. Liệu pháp gene cũng được nghiên cứu và ứng dụng trong suy giảm miễn dịch nặng do thiếu ADA.",
          "<strong>Hồng cầu hình liềm.</strong> Một ví dụ đã được phê duyệt là Casgevy. Chỉnh sửa bằng CRISPR–Cas9 ở tế bào gốc tạo máu giúp tăng hemoglobin thai (HbF), giảm sự biến dạng hồng cầu.",
          "<strong>Rào cản.</strong> Cần kiểm soát tác động ngoài đích, hiệu quả lâu dài và chi phí. Bảo mật, đồng thuận, công bằng và ảnh hưởng tới thế hệ sau là các vấn đề đạo đức quan trọng."
        ],
        image: {
          src: "assets/images/b13-gene-therapy.jpg",
          alt: "Quy trình liệu pháp gene ex vivo sử dụng thể truyền virus đưa gene lành vào tế bào bệnh nhân",
          legend: [
            { en: "Viral vector + Normal gene", vi: "Thể truyền mang bản sao gene có chức năng" },
            { en: "Patient cells → Re-infusion", vi: "Tế bào người bệnh được chỉnh sửa, nuôi tăng sinh rồi truyền lại vào cơ thể" }
          ]
        },
        secondaryImage: {
          src: "assets/images/b13-crispr.png",
          alt: "Cơ chế phức hợp CRISPR-Cas9 nhận diện và cắt sửa trình tự DNA mục tiêu"
        },
        traps: ["<strong>Phân biệt.</strong> Thay đổi chỉ ở tế bào soma thường không truyền cho con. Can thiệp có khả năng truyền qua dòng sinh dục đặt ra vấn đề đạo đức khác. Một liệu pháp được phê duyệt cho bệnh cụ thể không đồng nghĩa mọi bệnh di truyền đều có thể chữa khỏi."]
      }
    ]
  }
];
