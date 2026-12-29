// Dự án mẫu: mỗi dự án trình bày cách một chiến dịch được vận hành từ đầu đến cuối,
// kèm bản demo chạy thật để chủ doanh nghiệp hình dung. Không ghi số liệu kết quả khi chưa có dữ liệu thật.

export interface SampleProjectPhase {
  name: string;
  time: string;
  goal: string;
  work: string[];
  deliverable: string;
}

export interface SampleProject {
  slug: string;
  client: string;
  title: string;
  industry: string;
  status: string;
  summary: string;
  cover: string;
  demoUrl?: string;
  /** Website thật đang chạy của doanh nghiệp (dự án tham khảo, không phải demo) */
  siteUrl?: string;
  /** Thông tin chung dạng nhãn + giá trị */
  facts?: { label: string; value: string }[];
  channels: string[];
  context: string[];
  goals: string[];
  /** Đổi tên hai khung Bối cảnh / Mục tiêu khi là dự án tham khảo */
  contextTitle?: string;
  goalsTitle?: string;
  phases?: SampleProjectPhase[];
  weekly?: { day: string; task: string }[];
  measure?: { what: string; why: string }[];
  roles?: { who: string; does: string[] }[];
  gallery: { src: string; caption: string }[];
  note: string;
}

export const sampleProjects: SampleProject[] = [
  {
    slug: "turn-apparel",
    client: "TURN Apparel",
    title: "TURN Apparel: website lookbook và chiến dịch “phối theo chủ đề”",
    industry: "Thời trang streetwear",
    status: "Concept đề xuất · Demo chạy thật",
    summary:
      "Thương hiệu streetwear mới vào Việt Nam: dựng website làm trung tâm thương hiệu, nội dung xoay quanh từng dịp mặc (đi học, đi cafe, dạo phố, đồ đôi, thể thao), rồi dùng dữ liệu để quyết định bước tiếp theo.",
    cover: "/du-an-mau/turn-apparel-hero.jpg",
    demoUrl: "/demo/turnapparel/",
    channels: ["Website", "Facebook", "Instagram", "TikTok", "Shopee / TikTok Shop"],
    context: [
      "Đã có hệ thống bán hàng (đơn, kho, gian hàng sàn) nhưng website chưa được tối ưu và chưa kể được câu chuyện thương hiệu.",
      "Mỗi kênh một kiểu hình ảnh, khách khó nhận ra cùng một thương hiệu.",
      "Thương hiệu mới nên chưa biết khách Việt quan tâm sản phẩm, màu, mức giá hay thông điệp nào.",
    ],
    goals: [
      "Khách vào web hiểu ngay TURN mặc thế nào, cho dịp nào, và mua ở đâu.",
      "Một bộ nhận diện thống nhất trên mọi kênh.",
      "Có dữ liệu thật để quyết định giai đoạn 2, không đoán.",
    ],
    phases: [
      {
        name: "Chọn gu và chuẩn hoá nhận diện",
        time: "Tuần 1–2",
        goal: "Thống nhất TURN trông và nói chuyện thế nào trước khi làm bất cứ thứ gì khác.",
        work: [
          "Lập bảng phong cách (style board): màu, chữ, kiểu ảnh, set outfit mẫu để chủ thương hiệu chọn.",
          "Chuẩn hoá logo, ảnh bìa, mẫu ảnh sản phẩm, giọng văn cho website, Facebook, Instagram, TikTok, sàn.",
        ],
        deliverable: "Bộ nhận diện dùng chung cho 5 kênh",
      },
      {
        name: "Website làm trung tâm thương hiệu",
        time: "Tuần 2–4",
        goal: "Biến website từ danh sách sản phẩm thành nơi khách được gợi ý cách mặc.",
        work: [
          "Trang chủ lookbook: menu chia theo dịp mặc, slider sản phẩm ngang, cột món phối cùng cuộn dọc.",
          "Mục hướng dẫn phối đồ: mỗi bước gắn sẵn sản phẩm và nút mua.",
          "Cây danh mục sản phẩm, SEO nền tảng, bảng size có gợi ý theo chiều cao, cân nặng.",
        ],
        deliverable: "Trang chủ demo chạy trên máy tính và điện thoại",
      },
      {
        name: "Mở kênh và nội dung mở màn",
        time: "Tuần 3–6",
        goal: "Bắt đầu xuất hiện đều đặn, mỗi bài đều dẫn về một sản phẩm cụ thể.",
        work: [
          "Mở shop liên kết với hệ thống bán hàng, đơn từ mọi kênh về một chỗ.",
          "Lịch đăng Facebook, Instagram theo chủ đề tuần: bài phối đồ, bài sản phẩm, video ngắn.",
          "Mỗi bài gắn link về đúng trang chủ đề trên web để đo được bài nào kéo khách.",
        ],
        deliverable: "Lịch nội dung tháng và các bài mở màn",
      },
      {
        name: "Cộng đồng và nội dung từ khách",
        time: "Tuần 5–8",
        goal: "Để khách mặc TURN tự kể chuyện, thương hiệu chỉ cần chọn lọc và lan toả.",
        work: [
          "Mục Cộng đồng trên web: khách đăng outfit, gắn món TURN đang mặc.",
          "Góc “Hỏi cách phối”: câu hỏi thật của khách thành chủ đề bài viết tiếp theo.",
        ],
        deliverable: "Quy trình nhận, duyệt và đăng lại outfit của khách",
      },
      {
        name: "Đo lường và quyết định giai đoạn 2",
        time: "Hằng tháng",
        goal: "Chỉ mở rộng phần nào dữ liệu cho thấy hiệu quả.",
        work: [
          "Theo dõi tìm kiếm, nội dung, hành vi trên web và phản hồi khách.",
          "Báo cáo tháng bằng ngôn ngữ dễ hiểu: chủ đề nào, sản phẩm nào, kênh nào đang được quan tâm.",
        ],
        deliverable: "Báo cáo tháng và đề xuất giai đoạn 2",
      },
    ],
    weekly: [
      { day: "Thứ Hai", task: "Chốt chủ đề tuần (ví dụ: Đi học) và 3–5 món chủ lực" },
      { day: "Thứ Ba", task: "Đăng bài phối đồ, gắn link trang chủ đề trên web" },
      { day: "Thứ Năm", task: "Đăng video ngắn hoặc bài sản phẩm, trả lời câu hỏi cách phối" },
      { day: "Thứ Sáu", task: "Chọn và đăng lại outfit của khách trong mục Cộng đồng" },
      { day: "Chủ Nhật", task: "Đọc số liệu tuần, ghi lại chủ đề và sản phẩm được quan tâm" },
    ],
    measure: [
      { what: "Chủ đề nào được xem nhiều", why: "Biết dịp mặc nào nên làm thêm nội dung và nhập thêm hàng" },
      { what: "Sản phẩm được bấm, thả tim, thêm vào giỏ", why: "Chọn món chủ lực cho quảng cáo khi có ngân sách" },
      { what: "Bài đăng nào kéo khách về web", why: "Bỏ dạng bài không hiệu quả, nhân bản dạng bài tốt" },
      { what: "Câu hỏi và phản hồi của khách", why: "Lấy chính lời khách làm chủ đề và thông điệp" },
    ],
    roles: [
      { who: "Chủ thương hiệu quyết định", does: ["Sản phẩm, định vị, giá", "Ngân sách quảng cáo", "Duyệt nội dung trước khi đăng"] },
      { who: "Duy Web thực hiện", does: ["Website và trải nghiệm mua", "Nhận diện và nội dung trên các kênh", "Đo lường và báo cáo hằng tháng"] },
    ],
    gallery: [
      { src: "/du-an-mau/turn-apparel-hero.jpg", caption: "Trang chủ: menu theo dịp mặc, slider sản phẩm và cột món phối cùng" },
      { src: "/du-an-mau/turn-apparel-huong-dan.jpg", caption: "Hướng dẫn phối đồ: mỗi bước gắn sẵn sản phẩm" },
      { src: "/du-an-mau/turn-apparel-cong-dong.jpg", caption: "Cộng đồng: outfit của khách gắn món đang mặc" },
      { src: "/du-an-mau/turn-apparel-mobile.jpg", caption: "Bản điện thoại: cột sản phẩm chuyển thành dải lướt ngang" },
    ],
    note: "Bản demo concept. Giá, bài viết và tài khoản trong demo là dữ liệu minh hoạ, không phải kết quả thật.",
  },
  {
    slug: "vu-hung-hvac-me",
    client: "Vũ Hưng HVAC - M&E",
    title: "Vũ Hưng HVAC - M&E: website hồ sơ năng lực cho nhà thầu điều hòa và cơ điện",
    industry: "Thi công điều hòa không khí, cơ điện M&E",
    status: "Concept đề xuất · Demo chạy thật",
    summary:
      "Nhà thầu điều hòa VRV/VRF, Chiller, ống gió và cơ điện ở Củ Chi: dựng website hồ sơ năng lực để chủ đầu tư và nhà thầu chính tra tên là thấy pháp nhân, công trình thật có ảnh theo từng đợt và một đường gửi bản vẽ lấy báo giá.",
    cover: "/du-an-mau/vu-hung-hero.jpg",
    demoUrl: "/demo/vu-hung/",
    channels: ["Website", "Zalo", "Google Maps", "Facebook"],
    context: [
      "Khách phần lớn đến qua giới thiệu, mở link từ Zalo để kiểm tra trước khi giao việc, nhưng tra tên công ty chưa ra trang nào.",
      "Có công ty, logo, danh thiếp, mã số thuế và nhiều ảnh công trình thật, nhưng ảnh nằm rải rác trên Facebook cá nhân và Zalo.",
      "Chủ đầu tư nhà xưởng, tòa nhà cần thấy năng lực và cách làm việc, không chỉ danh sách dịch vụ.",
    ],
    goals: [
      "Người được giới thiệu mở web trên điện thoại trả lời được ngay: làm gì, đã làm gì, liên hệ thế nào.",
      "Gom ảnh công trình thật thành hồ sơ năng lực gửi được cho nhà thầu chính.",
      "Mỗi trang đều có đường gửi bản vẽ, gọi hoặc nhắn Zalo để nhận báo giá.",
    ],
    phases: [
      {
        name: "Câu chuyện và bố cục hồ sơ năng lực",
        time: "Tuần 1",
        goal: "Chốt một câu chuyện khách tự kiểm chứng được thay cho các chữ “uy tín, chất lượng”.",
        work: [
          "Câu chuyện “Thi công đúng bản vẽ, bàn giao từng đợt”: bản vẽ chia đợt, ảnh có ngày giờ, nghiệm thu từng đợt.",
          "Wireframe trên Figma, hai phương án để khách chọn: một bản nhiều hiệu ứng, một bản tập trung báo giá.",
        ],
        deliverable: "Wireframe 2 phương án và prototype bấm thử",
      },
      {
        name: "Giao diện và hiệu ứng",
        time: "Tuần 2–3",
        goal: "Màu theo logo, nền lưới bản vẽ và đường gió tạo chiều sâu, hiệu ứng nào cũng có việc của nó.",
        work: [
          "Trang chủ, Giới thiệu và pháp nhân, Dự án theo từng đợt, Bài báo giá mẫu, Khách hàng.",
          "Ảnh công trình thật chỉnh màu đồng bộ, gắn nhãn “Ảnh thật” và dấu giờ để khách phân biệt với ảnh mẫu trên mạng.",
          "Nút gọi, Zalo và form gửi bản vẽ luôn trong tầm tay trên điện thoại.",
        ],
        deliverable: "Bản demo 5 trang chạy trên máy tính và điện thoại",
      },
      {
        name: "Có mặt khi khách tra tên",
        time: "Tuần 3–4",
        goal: "Tra tên công ty hoặc “thi công điều hòa nhà xưởng Củ Chi” là ra đúng Vũ Hưng.",
        work: [
          "Hồ sơ Google Maps đúng địa chỉ, ảnh thật, giờ làm việc.",
          "SEO nền tảng cho trang dịch vụ và khu vực TP.HCM, Đồng Nai, An Giang.",
        ],
        deliverable: "Web lên tên miền riêng và hồ sơ Google Maps",
      },
      {
        name: "Bổ sung công trình hằng tháng",
        time: "Hằng tháng",
        goal: "Hồ sơ năng lực dày lên theo từng công trình, không phải làm lại.",
        work: [
          "Mỗi công trình xong: một bài dự án với ảnh theo đợt và thông số.",
          "Bài báo giá, kinh nghiệm viết từ câu hỏi thật của chủ đầu tư.",
        ],
        deliverable: "Bài dự án mới và báo cáo tháng",
      },
    ],
    weekly: [
      { day: "Thứ Hai", task: "Gom ảnh công trình tuần trước từ nhóm Zalo đội thi công" },
      { day: "Thứ Tư", task: "Đăng một bài dự án hoặc một đợt thi công lên web" },
      { day: "Thứ Sáu", task: "Chia sẻ bài lên Facebook, cập nhật ảnh lên Google Maps" },
      { day: "Chủ Nhật", task: "Xem lượt gọi, nhắn Zalo và bản vẽ gửi về trong tuần" },
    ],
    measure: [
      { what: "Số cuộc gọi, tin nhắn Zalo, bản vẽ gửi về", why: "Biết web có mang về việc thật hay không" },
      { what: "Trang dự án nào được xem nhiều", why: "Biết loại công trình nào khách quan tâm để làm thêm nội dung" },
      { what: "Từ khóa khách dùng khi tìm ra web", why: "Viết trang dịch vụ và khu vực đúng cách khách tìm" },
    ],
    roles: [
      { who: "Vũ Hưng cung cấp", does: ["Ảnh, thông số từng công trình", "Hồ sơ pháp lý, chứng chỉ", "Duyệt nội dung trước khi đăng"] },
      { who: "Duy Web thực hiện", does: ["Thiết kế và dựng website", "Chỉnh ảnh, viết bài dự án", "Google Maps, SEO và báo cáo hằng tháng"] },
    ],
    gallery: [
      { src: "/du-an-mau/vu-hung-hero.jpg", caption: "Trang chủ: banner ảnh công trình thật, thu nhỏ thành khung bo góc khi cuộn" },
      { src: "/du-an-mau/vu-hung-tien-do.jpg", caption: "Dự án theo từng đợt: ảnh có ngày giờ và trạng thái nghiệm thu" },
      { src: "/du-an-mau/vu-hung-anh-that.jpg", caption: "Ảnh công trình thật: chiller, VRV, tháp giải nhiệt, phòng sạch" },
      { src: "/du-an-mau/vu-hung-mobile.jpg", caption: "Bản điện thoại: nút gọi và Zalo luôn trong tầm tay" },
    ],
    note: "Bản demo concept. Ảnh là công trình thật của Vũ Hưng; số liệu [xx], tên khách và lời nhận xét trong demo là nội dung mẫu.",
  },
  {
    slug: "bifood",
    client: "Ngọc Nhân Bifood",
    title: "Ngọc Nhân Bifood: website bán hàng cho thương hiệu thức ăn chim cảnh và thú cưng",
    industry: "Thức ăn chim cảnh, thú cưng",
    status: "Tham khảo · Website đang chạy",
    summary:
      "Một thương hiệu đi lên từ cộng đồng chơi chim, giờ bán thêm thức ăn cho chó, mèo và cá cảnh. Website gom sản phẩm, bài kiến thức, đại lý và tin hội thi về một chỗ.",
    cover: "/du-an-mau/bifood-trang-chu.jpg",
    siteUrl: "https://bifood.com.vn/",
    channels: ["Website", "Facebook", "YouTube", "TikTok", "Zalo"],
    facts: [
      { label: "Người sáng lập", value: "Nghệ nhân Ngọc Nhân" },
      { label: "Thương hiệu", value: "Bifood (chim cảnh), Orio (chó, mèo, cá cảnh)" },
      { label: "Kinh nghiệm", value: "Hơn 15 năm" },
      { label: "Fanpage", value: "Hơn 23.000 người theo dõi" },
      { label: "TikTok", value: "Hơn 13.800 người theo dõi" },
      { label: "YouTube", value: "Hơn 8.550 người đăng ký" },
    ],
    contextTitle: "Trên website có gì",
    context: [
      "Sản phẩm chia theo loài: chim, chó mèo, cá cảnh. Riêng chim chia tiếp theo từng loại như chào mào, chòe, họa mi, cu gáy.",
      "Trang sản phẩm có giá, khối lượng, nút mua ngay và giỏ hàng.",
      "Blog kiến thức chăm chim, chó, mèo, viết theo câu hỏi người nuôi hay gặp.",
      "Danh sách đại lý, chính sách cho cộng tác viên giới thiệu sản phẩm.",
      "Tin hội thi chim và hướng dẫn thủ tục tổ chức.",
    ],
    goalsTitle: "Điểm đáng tham khảo",
    goals: [
      "Chia danh mục theo con vật khách đang nuôi, không theo tên nội bộ của sản phẩm.",
      "Có nội dung cho cộng đồng, nên người chơi chim có lý do ghé lại cả khi chưa cần mua.",
      "Thương hiệu mới (Orio) đứng cạnh thương hiệu đã quen (Bifood) trên cùng một website.",
      "Số điện thoại và nút chat luôn trong tầm tay ở mọi trang.",
    ],
    gallery: [
      { src: "/du-an-mau/bifood-trang-chu.jpg", caption: "Trang chủ: vào thẳng nhóm sản phẩm theo từng loài" },
      { src: "/du-an-mau/bifood-danh-muc.jpg", caption: "Danh mục thức ăn cho chim: ảnh, tên, giá và nút thêm vào giỏ" },
      { src: "/du-an-mau/bifood-san-pham.jpg", caption: "Trang sản phẩm: giá, khối lượng, mua ngay hoặc thêm vào giỏ" },
      { src: "/du-an-mau/bifood-blog.jpg", caption: "Blog kiến thức cho người nuôi chó, mèo, chim" },
    ],
    note: "Thông tin và số liệu theo bifood.com.vn công bố, xem ngày 29/12/2026.",
  },
  {
    slug: "dong-phuc-lam-anh",
    client: "Đồng Phục Lam Anh",
    title: "Đồng Phục Lam Anh: website giới thiệu mẫu cho xưởng may đồng phục",
    industry: "May đồng phục, bảo hộ lao động",
    status: "Tham khảo · Website đang chạy",
    summary:
      "Xưởng thiết kế và may đồng phục ở Long Thành, Đồng Nai. Website giúp công ty, nhà máy, trường học xem mẫu theo ngành rồi nhắn để được tư vấn.",
    cover: "/du-an-mau/lam-anh-trang-chu.jpg",
    siteUrl: "https://dongphuclamanh.com/",
    channels: ["Website", "Facebook", "Zalo"],
    facts: [
      { label: "Công ty", value: "Công ty TNHH Lam Anh Long Thành" },
      { label: "Khu vực", value: "Long Thành, Đồng Nai" },
      { label: "Khách chính", value: "Nhà máy, công ty, trường học" },
      { label: "Sản phẩm", value: "8 nhóm, từ áo polo tới đồ bảo hộ, phòng sạch" },
      { label: "Thời gian may", value: "Thường 7–15 ngày, tùy đơn" },
      { label: "Giờ mở cửa", value: "9:00–21:00 mỗi ngày" },
    ],
    contextTitle: "Trên website có gì",
    context: [
      "Mẫu chia theo nơi mặc: trường học, công ty và nhà máy, bảo hộ, phòng sạch, bếp và nhà hàng, y tế, thể thao.",
      "Hồ sơ năng lực xem ngay từ đầu trang.",
      "Trang giới thiệu nói rõ quy trình đặt may 5 bước và các loại vải thường dùng.",
      "Mẫu đã làm cho khách, kèm mô tả màu áo và vị trí logo.",
    ],
    goalsTitle: "Điểm đáng tham khảo",
    goals: [
      "Khách tìm theo ngành của mình, không cần biết tên loại vải hay kiểu áo.",
      "Trả lời sẵn câu hay hỏi trước khi đặt: may bao lâu, vải nào, chốt mẫu ra sao.",
      "Nói rõ đặt bổ sung được đúng mẫu cũ, điều nhà máy có công nhân mới rất cần.",
      "Nút hồ sơ năng lực và nút liên hệ luôn dễ thấy.",
    ],
    gallery: [
      { src: "/du-an-mau/lam-anh-trang-chu.jpg", caption: "Trang chủ: mẫu áo polo, hai nút xem sản phẩm và nhận tư vấn" },
      { src: "/du-an-mau/lam-anh-danh-muc.jpg", caption: "Danh mục áo polo: ảnh mẫu đồng bộ, dễ so sánh" },
    ],
    note: "Thông tin theo dongphuclamanh.com công bố, xem ngày 29/12/2026.",
  },
  {
    slug: "solar-an-vui",
    client: "Solar An Vui",
    title: "Solar An Vui: website tư vấn và lắp đặt điện mặt trời",
    industry: "Điện năng lượng mặt trời",
    status: "Tham khảo · Website đang chạy",
    summary:
      "Website của CB Energy về điện mặt trời cho gia đình, nhà xưởng và trang trại. Khách nhập tiền điện hằng tháng là ước tính được công suất và kinh phí.",
    cover: "/du-an-mau/solar-an-vui-trang-chu.jpg",
    siteUrl: "https://solaranvui.vn/",
    channels: ["Website", "Facebook", "TikTok", "Zalo"],
    facts: [
      { label: "Đơn vị", value: "CB Energy Technology" },
      { label: "Khách chính", value: "Gia đình, nhà xưởng, trang trại" },
      { label: "Giải pháp", value: "Hòa lưới, hybrid, có pin lưu trữ" },
      { label: "Dịch vụ", value: "Khảo sát, thiết kế, lắp đặt, bảo trì" },
      { label: "Thiết bị", value: "Tấm pin, biến tần, pin lưu trữ, máy bơm" },
      { label: "Ngôn ngữ", value: "Tiếng Việt, tiếng Anh" },
    ],
    contextTitle: "Trên website có gì",
    context: [
      "Công cụ dự toán kinh phí theo hóa đơn tiền điện.",
      "Giải pháp chia theo công suất, theo loại hệ và theo nơi lắp.",
      "Danh mục thiết bị chia theo hãng.",
      "Mục riêng cho máy bơm chạy năng lượng mặt trời, phục vụ tưới tiêu và trang trại.",
      "Trang dự án và blog giải thích cách chọn hệ.",
    ],
    goalsTitle: "Điểm đáng tham khảo",
    goals: [
      "Bắt đầu từ con số khách nào cũng biết là tiền điện mỗi tháng, thay vì hỏi công suất.",
      "Nút dự toán nằm ở đầu mọi trang.",
      "Tách rõ khách gia đình và khách doanh nghiệp vì nhu cầu khác nhau.",
      "Giải thích từng bước từ khảo sát tới nghiệm thu, hợp với món hàng giá trị lớn.",
    ],
    gallery: [
      { src: "/du-an-mau/solar-an-vui-trang-chu.jpg", caption: "Trang chủ: nói ngay việc đang làm, nút xem gói lắp đặt và số điện thoại" },
      { src: "/du-an-mau/solar-an-vui-du-toan.jpg", caption: "Công cụ dự toán: kéo hoặc nhập tiền điện để xem ước tính" },
    ],
    note: "Thông tin theo solaranvui.vn công bố, xem ngày 29/12/2026.",
  },
  {
    slug: "prohealthcare",
    client: "ProHealthcare Việt Nam",
    title: "ProHealthcare Việt Nam: website khóa học và đặt lịch chuyên gia",
    industry: "Đào tạo y khoa, dinh dưỡng",
    status: "Tham khảo · Website đang chạy",
    summary:
      "Đơn vị đào tạo dinh dưỡng và chăm sóc sức khỏe. Một website gom ba việc: học online, đặt lịch chuyên gia và mua sản phẩm chăm sóc sức khỏe.",
    cover: "/du-an-mau/prohealthcare-trang-chu.jpg",
    siteUrl: "https://prohealthcarevietnam.vn/",
    channels: ["Website", "Facebook", "TikTok", "Zalo"],
    facts: [
      { label: "Công ty", value: "Công ty TNHH ProHealthcare Việt Nam" },
      { label: "Địa chỉ", value: "228 Nguyễn Tri Phương, TP. Hồ Chí Minh" },
      { label: "Lĩnh vực", value: "Đào tạo y khoa, dinh dưỡng nhi khoa" },
      { label: "Người học", value: "Phụ huynh, nhân viên y tế, huấn luyện viên, nhà quản lý" },
      { label: "Dịch vụ", value: "Khóa học, đặt lịch chuyên gia, sản phẩm" },
      { label: "Cộng tác", value: "Có chương trình affiliate" },
    ],
    contextTitle: "Trên website có gì",
    context: [
      "Khóa học chia theo người học, có bộ lọc ngay trên trang.",
      "Đặt lịch với bác sĩ, coach và chuyên gia theo từng chuyên môn.",
      "Khu sản phẩm có giỏ hàng và tài khoản khách.",
      "Form đánh giá tăng trưởng của trẻ gửi tới bác sĩ.",
    ],
    goalsTitle: "Điểm đáng tham khảo",
    goals: [
      "Ba dịch vụ khác nhau nhưng mỗi dịch vụ có một lối vào riêng ngay trang chủ.",
      "Người học tự thấy mình trong menu: phụ huynh, nhân viên y tế hay nhà quản lý.",
      "Có bước nhẹ cho người chưa sẵn sàng mua: gửi thông tin để được đánh giá.",
      "Một bộ nhận diện xanh dương, xanh lá dùng thống nhất trên cả website.",
    ],
    gallery: [
      { src: "/du-an-mau/prohealthcare-trang-chu.jpg", caption: "Trang chủ: giới thiệu chương trình và nút liên hệ" },
      { src: "/du-an-mau/prohealthcare-dao-tao.jpg", caption: "Chương trình đào tạo: lọc theo đối tượng người học" },
    ],
    note: "Thông tin theo prohealthcarevietnam.vn công bố, xem ngày 29/12/2026.",
  },
];
