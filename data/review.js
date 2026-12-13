// Giữ nguyên dữ liệu gốc của Bài 12 và 13. Ghép gợi ý và mục ôn theo mã câu.
(() => {
  "use strict";
  const links = Object.create(null);
  function group(prefix, rows) {
    rows.forEach(([section, hint], i) => {
      const id = prefix + "-" + String(i+1).padStart(2,"0");
      links[id] = {target: prefix.slice(0,3) + "-s" + section, hint};
    });
  }
  group("b12-mcq",[
    [1,"Tách biến đổi bên trong NST khỏi thay đổi số lượng NST."],
    [1,"Kiểm tra số bản sao từng gene trước và sau biến đổi."],
    [1,"Xét sự thay đổi ở cấp đoạn NST thay vì một cặp nucleotide."],
    [1,"Xem đoạn mang gene có chuyển sang một NST khác hay không."],
    [1,"Khoanh hai đầu đoạn đổi vị trí, rồi so thứ tự các chữ ở giữa."],
    [2,"Nhớ đặc điểm hình thái được dùng để nhận biết đột biến Bar."],
    [2,"Liên hệ tên NST bất thường với ví dụ ở mục hậu quả của chuyển đoạn."],
    [1,"Lần theo điểm nối mới của hai dãy chữ, chú ý cả hai tâm động."],
    [2,"Đối chiếu cả số NST lẫn lượng DNA. Hai đại lượng này có thể thay đổi khác nhau."],
    [1,"Xem mỗi biến đổi sẽ làm tăng, giảm hay sắp xếp lại số bản sao của đoạn."],
    [5,"Lưu ý từ phủ định. Phân biệt hậu quả với vai trò trong chọn giống."],
    [3,"Tách thay đổi ở từng cặp khỏi thay đổi ở toàn bộ các bộ NST."],
    [3,"Xác định cặp NST thường liên quan trước khi xét số bản sao."],
    [3,"Kiểm tra cả loại NST bị thay đổi lẫn giới tính nêu trong đề."],
    [3,"Theo dõi hai cực tế bào khi chỉ một NST kép không phân li."],
    [3,"Phân biệt đột biến xảy ra ở một dòng tế bào với ở toàn cơ thể."],
    [3,"Liệt kê các loại giao tử theo số NST giới tính nhận được."],
    [4,"Phân biệt sự nhân đôi vật chất di truyền và sự phân chia về hai cực."],
    [4,"Xét riêng kích thước tế bào, số bộ NST và khả năng sinh sản."],
    [4,"Theo dõi nguồn gốc của từng bộ NST từ các loài bố mẹ."]
  ]);
  group("b12-tf",[[1,"Gạch dưới đoạn bị tác động. So số gene, chiều đọc và vị trí tâm động."],[4,"Xét riêng nguồn gốc các bộ NST và tính chẵn lẻ của số bộ."]]);
  group("b12-sa",[
    [1,"Gạch từng dạng có làm tăng hoặc mất vật chất di truyền."],
    [1,"Phân loại theo cách một đoạn thay đổi, tránh đếm lặp các dạng phụ."],
    [3,"Chuyển từ tên dạng lệch bội sang biểu thức chứa 2n."],
    [4,"Tìm n trước rồi nhân với số bộ của thể được hỏi."],
    [3,"Xem có bao nhiêu cách chọn cặp NST bị ảnh hưởng."],
    [3,"Tính số NST trước nguyên phân rồi chú ý thời điểm tâm động phân chia."]
  ]);
  group("b13-mcq",[
    [1,"Xác định đối tượng và phạm vi nghiên cứu."],[1,"Phân biệt nghiên cứu quy luật với ứng dụng vào y học."],
    [2,"Xét thông tin giữa các thế hệ được thể hiện trên sơ đồ."],[3,"Xác định cấp độ quan sát của phương pháp."],
    [1,"Chú ý từ SAI và phạm vi kết luận có thể rút ra."],[3,"Tách biến đổi cấp độ gene khỏi biến đổi nhìn thấy trên NST đồ."],
    [3,"Đối chiếu kí hiệu thể ba với cặp NST được nêu trong bài."],[3,"Tách tổng số NST khỏi tổng số bản sao vật chất di truyền của một vùng."],
    [3,"Đếm số NST thường và số NST giới tính riêng."],[1,"Phân biệt cấp độ phân tử và cấp độ NST."],
    [1,"Nhớ mối liên hệ giữa enzyme, chuyển hoá và kiểu hình trong ví dụ PKU."],[1,"Lần theo chuỗi từ biến đổi gene đến protein và hình dạng tế bào."],
    [1,"Phân biệt gene tham gia điều hoà với phiên bản bị biến đổi của gene ấy."],[1,"Tìm nhận định khái quát quá mức về cơ chế và di truyền."],
    [2,"Xác định loại DNA đang xét trước khi áp dụng quy luật truyền qua các thế hệ."],
    [2,"Tách tính trạng trên NST thường khỏi tính trạng liên kết X."],[2,"Viết riêng con trai nhận gì từ mẹ và gì từ bố."],
    [2,"Xác định tổ hợp allele cùng nằm trên mỗi NST X trước khi tính."],
    [2,"Xét hai tính trạng riêng rồi ghép các xác suất phù hợp với yêu cầu."],[2,"Với từng cặp allele, tìm xác suất kiểu hình cần xét rồi ghép kết quả."]
  ]);
  group("b13-tf",[[1,"Đối chiếu từng phát biểu với mối quan hệ giữa gene, enzyme và chuyển hoá."],[2,"Kiểm tra giả thiết di truyền với từng người trong gia đình."]]);
  group("b13-sa",[
    [2,"Phân loại theo vị trí gene trước khi đếm."],[2,"Lập ô lai từ hai bố mẹ dị hợp."],[2,"Lần theo NST X của người con trai đã biết."],
    [2,"Phân biệt xác suất trong số con trai với xác suất trên mọi lần sinh."],[1,"Đánh giá từng ý độc lập rồi đếm các ý thoả mãn."],
    [2,"Dùng người con đầu để suy ra kiểu gene của bố mẹ trước khi tính cho lần sinh tiếp theo."]
  ]);
  group("b13-extra-i-ii-mcq",[
    [1,"Đối chiếu phạm vi nghiên cứu với mục tiêu dự phòng và điều trị."],[1,"Phân biệt kiến thức nền với ứng dụng của kiến thức đó."],
    [1,"Xét đặc điểm thế hệ và giới hạn nghiên cứu trên người."],[2,"Đọc hình dạng và phần tô màu theo hai quy ước riêng."],
    [2,"Tìm người được chú ý đầu tiên trong gia đình."],[2,"Chú ý phương pháp đã dùng để theo dõi tính trạng qua các thế hệ."],
    [2,"Xem loại thông tin nào không thể suy ra chỉ từ quan hệ họ hàng."],[3,"Liên hệ mức độ co xoắn của NST với khả năng quan sát."],
    [3,"So sánh kích thước, hình dạng và vị trí tâm động."],[3,"Xem phương pháp quan sát được biến đổi ở cấp độ nào."]
  ]);
  group("b13-extra-i-ii-tf",[[1,"Tách đối tượng, mục tiêu và ứng dụng của mỗi lĩnh vực."],[2,"Đọc quan hệ giữa người biểu hiện tính trạng và bố mẹ họ."],[3,"So sánh từng nhận định với giới hạn thông tin thu được trên NST đồ."]]);
  group("b13-extra-iii-iv-mcq",[
    [3,"Xác định mục đích của việc cung cấp thông tin cho gia đình."],[3,"Chú ý từ phủ định và vai trò của từng loại dữ liệu."],
    [3,"Xét khả năng hai người có cùng tổ tiên cùng mang một allele hiếm."],[3,"Phân biệt nguồn thông tin cần phân tích với kết quả cần rút ra."],
    [3,"Đối chiếu thời điểm của hai phương pháp trong dữ kiện đề."],[4,"Xác định cấp độ của đối tượng được tác động."],
    [4,"Phân biệt ý nghĩa của các khái niệm ngoài cơ thể và trong cơ thể."],[4,"Xét đặc điểm duy trì một dòng tế bào theo thời gian."],
    [4,"Đối chiếu cơ quan được nhắc tới với các ví dụ trong bài."],[4,"Phân biệt khái niệm chỉnh sửa gene với các phương pháp khác."]
  ]);
  group("b13-extra-iii-iv-tf",[[3,"Nhận diện mục đích và giới hạn của phương pháp được minh hoạ."],[4,"Phân biệt hai hướng tiếp cận theo nơi diễn ra tác động."],[2,"Xác định người chắc chắn mang allele lặn trước khi tính xác suất."]]);
  window.BIO12_REVIEW = {
    links, causes:["Hổng lý thuyết","Nhầm điều kiện-ngoại lệ","Đọc sót dữ kiện","Tính nhầm"]
  };
})();
