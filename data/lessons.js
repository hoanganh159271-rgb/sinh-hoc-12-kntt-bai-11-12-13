window.BIO12_LESSONS = [
  {
    id: "b11",
    code: "Bài 11",
    title: "Liên kết gene và hoán vị gene",
    pages: "SGK tr. 54–59 · Chương 2: Di truyền nhiễm sắc thể",
    summary: "Hai gene cùng nằm trên một nhiễm sắc thể (NST) thường di truyền cùng nhau. Muốn tìm tổ hợp mới, hãy viết giao tử của F₁ rồi so với hai tổ hợp gốc.",
    objectives: [
      "Phân biệt phân li độc lập, liên kết hoàn toàn và liên kết không hoàn toàn qua phép lai phân tích.",
      "Viết đúng kiểu gene liên kết trên cùng cặp NST (dị hợp đều và dị hợp chéo) và tính nhanh tỉ lệ 4 loại giao tử theo f.",
      "Giải thích cơ sở tế bào học của trao đổi chéo ở kì đầu giảm phân I và ý nghĩa của bản đồ di truyền (đơn vị cM)."
    ],
    sections: [
      {
        id: "b11-s1",
        title: "I. Liên kết gene và phép lai phân tích",
        lead: "Mỗi gene có một vị trí xác định trên NST, gọi là locus. Các gene trên cùng NST tạo thành một nhóm liên kết.",
        points: [
          "<strong>Hai dòng thuần.</strong> Thân xám, cánh dài (BV/BV) × thân đen, cánh cụt (bv/bv) cho toàn bộ F₁ xám, dài (BV/bv). B và V là hai allele trội.",
          "<strong>Lai phân tích.</strong> Đem ruồi đực F₁ lai với ruồi cái bv/bv. Mẹ chỉ cho bv nên kiểu hình đời con cho biết loại giao tử của bố.",
          "<strong>Kết quả.</strong> ½ xám dài và ½ đen cụt. Bố chỉ tạo BV và bv vì hai NST tương đồng phân li mà không trao đổi đoạn giữa hai gene.",
          "<strong>Ý nghĩa.</strong> Liên kết hạn chế biến dị tổ hợp, giúp duy trì các tổ hợp allele có lợi. Trong chọn giống, một chỉ thị phân tử gần gene mục tiêu giúp nhận biết cá thể có khả năng mang allele cần chọn."
        ],
        image: {
          src: "assets/images/b11-drosophila.jpg",
          alt: "Ruồi giấm Drosophila melanogaster là đối tượng thí nghiệm của Thomas Hunt Morgan",
          legend: [
            { en: "Drosophila melanogaster", vi: "Ruồi giấm: vòng đời ngắn (~10–14 ngày), đẻ nhiều, 2n = 8 (4 cặp NST) dễ quan sát" },
            { en: "B / b và V / v", vi: "Cặp gene quy định màu thân (xám/đen) và kích thước cánh (dài/cụt) cùng nằm trên 1 cặp NST thường" }
          ]
        },
        traps: [
          "<strong>Đếm nhóm liên kết.</strong> Thông thường số nhóm bằng n. Ruồi giấm có 2n = 8 nên tính 4 nhóm. Nếu đề yêu cầu đếm riêng vùng không tương đồng của X và Y hoặc Z và W, hãy tính riêng từng NST giới tính.",
          "<strong>Đừng suy rộng từ ruồi giấm.</strong> Con đực của loài này không có hoán vị gene trong giảm phân bình thường. Ở nhiều loài khác, hoán vị có thể xảy ra ở cả hai giới."
        ]
      },
      {
        id: "b11-s2",
        title: "II. Hoán vị gene và cơ sở tế bào học",
        lead: "Ở kì đầu giảm phân I, hai chromatid không chị em của cặp NST kép tương đồng có thể trao đổi các đoạn tương ứng, tạo tổ hợp allele mới.",
        points: [
          "<strong>Đổi giới tính của F₁.</strong> Ruồi cái BV/bv × ruồi đực bv/bv cho 965 xám dài, 944 đen cụt, 206 xám cụt và 185 đen dài. Hai nhóm sau nhận Bv hoặc bV từ mẹ.",
          "<strong>Tính f.</strong> Lấy số con tái tổ hợp chia tổng số con lai phân tích khi các kiểu gene có sức sống như nhau. (206 + 185)/2 300 × 100% = <strong>17%</strong>.",
          "<strong>Chia đều mỗi cặp.</strong> Khi viết f theo phần trăm, mỗi giao tử gốc chiếm (100% − f)/2, mỗi giao tử hoán vị chiếm f/2. Tỉ lệ kì vọng lần lượt là 41,5% và 8,5% mỗi loại.",
          "<strong>Nhận diện pha.</strong> AB/ab là dị hợp đều, cho hai loại gốc AB và ab. Ab/aB là dị hợp chéo, cho hai loại gốc Ab và aB. Đổi pha thì hai nhóm gốc và hoán vị đổi vai trò."
        ],
        image: {
          src: "assets/images/b11-crossing-over.svg",
          alt: "Sơ đồ trao đổi chéo giữa hai chromatid khác nguồn gốc ở kì đầu giảm phân I",
          legend: [
            { en: "Homologous chromosomes", vi: "Cặp NST kép tương đồng tiếp hợp" },
            { en: "Chiasma / Crossover", vi: "Điểm bắt chéo trao đổi đoạn giữa 2 chromatid không chị em" },
            { en: "Recombinant chromatids", vi: "2 chromatid tái tổ hợp (Ab, aB) bên cạnh 2 chromatid không hoán vị (AB, ab)" }
          ]
        },
        widgetId: "b11-gamete-lab"
      },
      {
        id: "b11-s3",
        title: "III. Mendel, Morgan và bản đồ di truyền",
        lead: "Morgan bổ sung cơ sở tế bào học cho quy luật của Mendel. Cặp allele vẫn phân li, còn sự phân li giữa các cặp gene phụ thuộc vị trí của chúng trên NST.",
        points: [
          "<strong>Bản đồ liên kết</strong> cho biết thứ tự và khoảng cách tương đối giữa các locus, đo bằng centiMorgan (cM). Trên đoạn ngắn, 1% tái tổ hợp tương ứng xấp xỉ 1 cM.",
          "<strong>Bản đồ vật lí</strong> cho biết khoảng cách theo số cặp nucleotide (bp, kb, Mb). Tần suất trao đổi chéo không đồng đều nên không thể dùng một hệ số chung để đổi cM sang bp.",
          "<strong>Ứng dụng.</strong> Dự đoán tổ hợp allele khi chọn giống, định vị gene liên quan bệnh và so sánh các vùng tương đồng ở các loài.",
          "<strong>Đọc bảng.</strong> Xét phép lai phân tích cơ thể dị hợp hai cặp gene, trội hoàn toàn, các nhóm con có sức sống ngang nhau. Cột cuối xét 0 &lt; f &lt; 50%."
        ],
        image: {
          src: "assets/images/b11-linked-vs-unlinked.svg",
          alt: "So sánh gene nằm trên các NST khác nhau phân li độc lập và gene liên kết trên cùng một NST",
          legend: [
            { en: "Unlinked genes", vi: "Các gene nằm trên 2 cặp NST khác nhau phân li độc lập (Mendel)" },
            { en: "Linked genes", vi: "Các gene nằm trên cùng 1 NST tạo thành nhóm gene liên kết (Morgan)" }
          ]
        },
        table: {
          headers: ["Tiêu chí so sánh", "Phân li độc lập (Mendel)", "Liên kết hoàn toàn (Morgan)", "Hoán vị gene (Morgan)"],
          rows: [
            ["Vị trí cặp gene", "Trên 2 cặp NST khác nhau", "Trên cùng 1 cặp NST", "Trên cùng 1 cặp NST"],
            [
              "Viết kiểu gene dị hợp 2 cặp",
              "AaBb",
              "<span class=\"geno\"><span>AB</span><span>ab</span></span> hoặc <span class=\"geno\"><span>Ab</span><span>aB</span></span>",
              "<span class=\"geno\"><span>AB</span><span>ab</span></span> hoặc <span class=\"geno\"><span>Ab</span><span>aB</span></span> (kèm f)"
            ],
            ["Giao tử (1 cơ thể dị hợp 2 cặp)", "4 loại bằng nhau (25% mỗi loại)", "2 loại liên kết bằng nhau (50%)", "Hai loại gốc, mỗi loại (1 − f)/2 và hai loại hoán vị, mỗi loại f/2 với f viết ở dạng thập phân"],
            ["Tỉ lệ kiểu hình lai phân tích F<sub>a</sub>", "1 : 1 : 1 : 1", "1 : 1", "Hai nhóm gốc lớn bằng nhau và hai nhóm tái tổ hợp nhỏ bằng nhau theo lí thuyết"],
            ["Biến dị tổ hợp", "Nhiều", "Hạn chế", "Tăng biến dị tổ hợp, lập bản đồ gene"]
          ]
        }
      },
      {
        id: "b11-s4",
        title: "IV. Đọc bản đồ và giải bài tập lai",
        lead: "Khoảng cách bản đồ có thể cộng qua các mốc trung gian. Tần số tái tổ hợp quan sát giữa hai điểm có giới hạn 50%.",
        points: [
          "<strong>Xếp thứ tự.</strong> Nếu AB = 6 cM, BC = 11 cM và AC = 17 cM thì B nằm giữa A và C. Nhiều lần trao đổi chéo có thể khôi phục tổ hợp ban đầu nên bản đồ dài hơn 50 cM vẫn hợp lí.",
          "<strong>Một tế bào sinh tinh dị hợp hai cặp gene liên kết.</strong> Không trao đổi giữa hai locus cho hai loại tinh trùng 1 : 1. Đúng một trao đổi chéo giữa chúng cho bốn loại 1 : 1 : 1 : 1.",
          "<strong>Một tế bào sinh trứng</strong> chỉ cho một trứng chức năng. Tỉ lệ dựa vào f của cả cơ thể chỉ có ý nghĩa khi xét nhiều lần giảm phân.",
          "<strong>Tự thụ phấn.</strong> Cà chua AB/ab liên kết hoàn toàn tạo ½ AB và ½ ab. F₂ có ¼ AB/AB, ½ AB/ab, ¼ ab/ab. Nếu A và B trội hoàn toàn, kiểu hình phân li 3 : 1."
        ],
        image: {
          src: "assets/images/b11-linkage-map.svg",
          alt: "Bản đồ liên kết gene trên nhiễm sắc thể ruồi giấm với đơn vị cM",
          legend: [
            { en: "Map units (cM)", vi: "Đơn vị cM cho biết khoảng cách trên bản đồ liên kết" },
            { en: "Gene order", vi: "Nếu khoảng cách AC = AB + BC thì gene B nằm giữa A và C" }
          ]
        },
        traps: [
          "<strong>Điều kiện dùng công thức.</strong> Hai bố mẹ đều dị hợp ở cả hai locus, mỗi gene quy định một tính trạng, trội hoàn toàn, phân li bình thường, thụ tinh ngẫu nhiên và sức sống ngang nhau. Đặt x = P(aabb) = P(ab từ bố) × P(ab từ mẹ). Khi đó P(A–B–) = 0,5 + x và P(A–bb) = P(aaB–) = 0,25 − x, vì P(aa) = P(bb) = ¼."
        ]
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
