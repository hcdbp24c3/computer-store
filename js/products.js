const products = [
  {
    id: 1,
    name: "Laptop Gaming Apex X15 Pro",
    category: "laptop",
    price: 69990000,
    rating: 4.9,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
    featured: true,
    badge: "Bán Chạy Nhất",
    specs: {
      cpu: "Intel Core Ultra 9",
      gpu: "NVIDIA RTX 4090 16GB",
      ram: "32GB DDR5 5600MHz",
      storage: "2TB NVMe PCIe 4.0 SSD"
    },
    description: "Cỗ máy chiến game di động tối thượng. Được trang bị bộ vi xử lý Intel Core Ultra tăng cường AI mới nhất và card đồ họa RTX 4090 mạnh mẽ nhất, thiết kế dành riêng cho game thủ chuyên nghiệp và người sáng tạo nội dung."
  },
  {
    id: 2,
    name: "Máy tính tản nhiệt nước Apex Chronos R9",
    category: "desktop",
    price: 109990000,
    rating: 5.0,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=600&q=80",
    featured: true,
    badge: "Flagship Đỉnh Cao",
    specs: {
      cpu: "AMD Ryzen 9 7950X3D",
      gpu: "NVIDIA RTX 4090 24GB",
      ram: "64GB DDR5 6000MHz",
      storage: "4TB Dual NVMe SSD"
    },
    description: "Hiệu năng không giới hạn. Bộ tản nhiệt nước Custom độc bản bên trong vỏ case bể cá tuyệt đẹp, mang sức mạnh của bộ vi xử lý chơi game nhanh nhất thế giới cho các tác vụ đồ họa siêu nặng."
  },
  {
    id: 3,
    name: "Bàn phím cơ cơ học Apex KeyForge",
    category: "accessories",
    price: 4500000,
    rating: 4.8,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80",
    featured: true,
    badge: "Khuyên Dùng",
    specs: {
      switches: "Custom Linear Speed Switches",
      layout: "75% Gasket Mounted",
      connectivity: "3 Chế Độ (2.4G/BT/Dây)",
      keycaps: "Double-shot PBT Cherry Profile"
    },
    description: "Giấc mơ của mọi game thủ và lập trình viên. Switches linear đã được lubed sẵn đặt trên tấm đệm Gasket mềm mại mang lại âm thanh 'thock' trầm ấm và tốc độ phản hồi tức thì."
  },
  {
    id: 4,
    name: "Ultrabook Siêu Mỏng Aether Air 14",
    category: "laptop",
    price: 24990000,
    rating: 4.6,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Siêu Mỏng Nhẹ",
    specs: {
      cpu: "AMD Ryzen 7 7840U",
      gpu: "AMD Radeon 780M (Tích hợp)",
      ram: "16GB LPDDR5X",
      storage: "512GB PCIe 4.0 SSD"
    },
    description: "Sang trọng, mỏng nhẹ và thời lượng pin cực khủng lên tới 16 tiếng. Màn hình OLED 2.8K 120Hz rực rỡ, là lựa chọn lý tưởng cho doanh nhân và lập trình viên di chuyển nhiều."
  },
  {
    id: 5,
    name: "Laptop Hai Màn Hình Zephyrus Duo 16",
    category: "laptop",
    price: 84990000,
    rating: 4.7,
    reviews: 37,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Sáng Tạo Độc Đáo",
    specs: {
      cpu: "AMD Ryzen 9 7945HX",
      gpu: "NVIDIA RTX 4080 12GB",
      ram: "32GB DDR5 4800MHz",
      storage: "2TB PCIe 4.0 SSD"
    },
    description: "Mở rộng không gian làm việc với màn hình cảm ứng phụ tự động nâng góc nghiêng độc đáo. Ho hảo cho các streamer, biên tập viên video chuyên nghiệp và lập trình viên đa nhiệm."
  },
  {
    id: 6,
    name: "Máy Tính Mini Aether Workstation",
    category: "desktop",
    price: 36990000,
    rating: 4.5,
    reviews: 51,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Nhỏ Gọn Mạnh Mẽ",
    specs: {
      cpu: "Intel Core i7-14700",
      gpu: "NVIDIA RTX 4060 Ti 8GB",
      ram: "32GB DDR5 Kênh Đôi",
      storage: "1TB PCIe 4.0 SSD"
    },
    description: "Hiệu suất máy trạm cực cao được đóng gói gọn gàng trong vỏ case Mini-ITX siêu nhỏ chỉ 8 lít. Tiết kiệm không gian bàn làm việc nhưng vẫn đáp ứng tốt đồ họa 3D và dựng hình."
  },
  {
    id: 7,
    name: "PC Gaming Quốc Dân Void Core i5",
    category: "desktop",
    price: 19990000,
    rating: 4.4,
    reviews: 104,
    image: "https://images.unsplash.com/photo-1555532538-dcdbd01d373d?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "P/P Cực Tốt",
    specs: {
      cpu: "Intel Core i5-13400F",
      gpu: "NVIDIA RTX 4060 8GB",
      ram: "16GB DDR4 3200MHz",
      storage: "1TB NVMe M.2 SSD"
    },
    description: "Sự lựa chọn hoàn hảo để bắt đầu hành trình gaming. Chạy mượt mà mọi tựa game AAA hiện tại ở độ phân giải 1080p với công nghệ siêu lấy mẫu DLSS 3 tiên tiến."
  },
  {
    id: 8,
    name: "Chuột Gaming Không Dây Aether Glide",
    category: "accessories",
    price: 2390000,
    rating: 4.8,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Siêu Nhẹ",
    specs: {
      weight: "54 grams Siêu Nhẹ",
      sensor: "PAW3395 26,000 DPI",
      polling: "Tần số phản hồi 8,000Hz",
      switches: "Optical Clickers (Tuổi thọ 100M)"
    },
    description: "Được thiết kế cho thi đấu eSports đỉnh cao. Trọng lượng siêu nhẹ chỉ 54g không cần đục lỗ, mang lại sự linh hoạt tối đa cho những pha vẩy chuột tốc độ cao."
  },
  {
    id: 9,
    name: "Tai Nghe Không Dây Apex Pulse Pro ANC",
    category: "accessories",
    price: 5990000,
    rating: 4.7,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Âm Thanh Vòm",
    specs: {
      drivers: "50mm Graphene Màng Loa",
      anc: "Chống Ồn Chủ Động Hybrid",
      mic: "Mic Rời Chuẩn Phát Thanh",
      battery: "Lên tới 60 Giờ sử dụng"
    },
    description: "Đắm chìm vào thế giới game với âm thanh vòm định vị không gian siêu thực. Màng loa Graphene 50mm tái tạo âm thanh chuẩn hi-res sắc nét cùng mic khử ồn chất lượng cao."
  },
  {
    id: 10,
    name: "Màn Hình Gaming Aether Vision 27 Inch",
    category: "accessories",
    price: 9500000,
    rating: 4.9,
    reviews: 132,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Tần Số Quét Cao",
    specs: {
      panel: "27\" Fast IPS 1440p WQHD",
      refresh: "Tần số quét 240Hz cực đỉnh",
      response: "Tốc độ phản hồi 1ms GtG",
      hdr: "Chứng nhận VESA DisplayHDR 600"
    },
    description: "Màu sắc rực rỡ kết hợp với tốc độ phản hồi chớp nhoáng. Màn hình Fast IPS 240Hz 2K đem lại lợi thế tuyệt đối cho các game bắn súng góc nhìn thứ nhất."
  },
  {
    id: 11,
    name: "Laptop Gaming Acer Predator Helios 16",
    category: "laptop",
    price: 52990000,
    rating: 4.8,
    reviews: 79,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
    featured: true,
    badge: "Bán Chạy",
    specs: {
      cpu: "Intel Core i9-14900HX",
      gpu: "NVIDIA RTX 4080 12GB",
      ram: "32GB DDR5 5600MHz",
      storage: "1TB NVMe PCIe Gen4"
    },
    description: "Trải nghiệm sức mạnh vô song của Predator Helios 16. Hệ thống tản nhiệt quạt kim loại AeroBlade 3D thế hệ thứ 5 giúp giữ nhiệt độ mát mẻ ngay cả khi tải nặng nhất."
  },
  {
    id: 12,
    name: "PC Gaming Đồ Họa Apex Omega R7",
    category: "desktop",
    price: 29990000,
    rating: 4.6,
    reviews: 43,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Cực Hot",
    specs: {
      cpu: "AMD Ryzen 7 7700X",
      gpu: "NVIDIA RTX 4070 Super 12GB",
      ram: "32GB DDR5 Dual Channel",
      storage: "1TB SSD NVMe Gen4"
    },
    description: "Sự kết hợp hoàn hảo giữa hiệu năng xử lý đa nhân của Ryzen 7 và khả năng ray-tracing tối tân của RTX 4070 Super. Đáp ứng trọn vẹn cả nhu cầu gaming lẫn đồ họa sáng tạo."
  },
  {
    id: 13,
    name: "Tai Nghe Chuyên Game HyperX Cloud III",
    category: "accessories",
    price: 1850000,
    rating: 4.7,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Huyền Thoại",
    specs: {
      drivers: "53mm Angled Drivers",
      connectivity: "Jack 3.5mm / USB-C / USB-A",
      cushions: "Đệm cao su non signature",
      microphone: "Mic khử tiếng ồn siêu rõ"
    },
    description: "Kế thừa dòng tai nghe gaming huyền thoại thế giới với sự thoải mái tối đa nhờ đệm tai bằng mút hoạt tính cao cấp và âm thanh định vị game FPS cực kỳ chính xác."
  },
  {
    id: 14,
    name: "Chuột Không Dây Logitech G Pro X Superlight 2",
    category: "accessories",
    price: 3690000,
    rating: 4.9,
    reviews: 412,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    featured: true,
    badge: "Esports Chuẩn",
    specs: {
      weight: "60 grams Siêu Nhẹ",
      sensor: "Sensor HERO 2 tiên tiến",
      switches: "LIGHTFORCE Hybrid độc quyền",
      polling: "Tốc độ phản hồi 2,000Hz"
    },
    description: "Vũ khí tối thượng của các game thủ chuyên nghiệp trên toàn thế giới. Trọng lượng siêu nhẹ kết hợp cùng cảm biến HERO 2 cho độ chính xác đến từng pixel đơn lẻ."
  },
  {
    id: 15,
    name: "Bàn Điều Khiển Livestream Elgato Stream Deck MK.2",
    category: "accessories",
    price: 3890000,
    rating: 4.8,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Streamer Lựa Chọn",
    specs: {
      keys: "15 Phím LCD lập trình được",
      stand: "Chân đế nghiêng 45 độ rời",
      connection: "Cáp USB-C to USB-A rời",
      software: "Tương thích OBS, Streamlabs"
    },
    description: "Kiểm soát toàn bộ buổi phát sóng trực tiếp, phòng thu âm nhạc hay hệ thống phần mềm chỉ bằng một nút bấm. 15 phím LCD thông minh tự do thay đổi biểu tượng."
  },
  {
    id: 16,
    name: "Màn Hình Di Động Kép Mobile Pixels Trio",
    category: "accessories",
    price: 8990000,
    rating: 4.5,
    reviews: 24,
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Đa Nhiệm Di Động",
    specs: {
      panel: "Kép 12.5\" IPS Full HD",
      rotation: "Xoay lật 270 độ linh hoạt",
      weight: "Chỉ nặng 800 grams siêu nhẹ",
      power: "Cấp nguồn trực tiếp qua USB-C"
    },
    description: "Bộ mở rộng 2 màn hình phụ gắn trực tiếp vào nắp lưng laptop của bạn. Giải phóng không gian đa nhiệm làm việc văn phòng, lập trình hay thiết kế mọi lúc mọi nơi."
  },
  {
    id: 17,
    name: "Bộ Nhớ RAM Corsair Vengeance RGB 32GB DDR5",
    category: "accessories",
    price: 3200000,
    rating: 4.8,
    reviews: 185,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "RGB Cực Đẹp",
    specs: {
      capacity: "32GB (2 x 16GB) Kênh Đôi",
      speed: "Tốc độ bus 5600MHz cực nhanh",
      ic: "Hand-sorted chip nhớ cao cấp",
      lighting: "LED RGB đa vùng tùy chỉnh"
    },
    description: "Tối ưu hóa băng thông xử lý của hệ thống Intel/AMD thế hệ mới. Hệ thống LED RGB lộng lẫy đồng bộ hóa thông qua phần mềm iCUE độc quyền của Corsair."
  },
  {
    id: 18,
    name: "Card Đồ Họa ASUS ROG Strix RTX 4080 Super",
    category: "accessories",
    price: 32500000,
    rating: 4.9,
    reviews: 73,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80",
    featured: true,
    badge: "Linh Kiện Khủng",
    specs: {
      vram: "16GB GDDR6X 256-bit",
      fans: "3 Quạt công nghệ Axial-tech",
      clock: "Tần số OC lên tới 2670MHz",
      backplate: "Khung kim loại gia cường lực"
    },
    description: "Phiên bản thiết kế tản nhiệt đỉnh cao nhất của dòng RTX 4080 Super. Khả năng ép xung đỉnh cao, duy trì sự mát mẻ tuyệt đối và thiết kế đậm chất gaming ROG."
  },
  {
    id: 19,
    name: "Tản Nhiệt Nước AIO NZXT Kraken Elite 360",
    category: "accessories",
    price: 7890000,
    rating: 4.9,
    reviews: 102,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Màn Hình LCD",
    specs: {
      radiator: "Kích thước 360mm nhôm",
      pump: "Bơm Asetek thế hệ thứ 7",
      screen: "LCD 2.36\" sắc nét hiển thị GIF",
      fans: "3 Quạt static-pressure F120"
    },
    description: "Tản nhiệt nước AIO cao cấp bậc nhất với màn hình LCD hiển thị nhiệt độ hệ thống thời gian thực hoặc tệp tin GIF động cá nhân hóa cực kỳ ấn tượng."
  },
  {
    id: 20,
    name: "Ghế Gaming Công Thái Học Apex Throne",
    category: "accessories",
    price: 9990000,
    rating: 4.7,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80",
    featured: false,
    badge: "Chống Đau Lưng",
    specs: {
      frame: "Khung hợp kim thép siêu cường",
      material: "Da PU kháng nước lỗ thở khí",
      recline: "Ngả lưng tối đa 165 độ",
      armrests: "Bệ kê tay 4D tùy chỉnh đa hướng"
    },
    description: "Đảm bảo tư thế ngồi chuẩn y khoa cho những trận đấu kéo dài hàng giờ liền. Khung nâng đỡ cột sống thông minh kết hợp chất liệu đệm mút đúc mật độ cao êm ái."
  }
];

// Programmatically generate another 100 high-fidelity products to reach exactly 120 items!
(function generateAdditionalProducts() {
  const categories = ['laptop', 'desktop', 'components', 'accessories'];
  const specsTemplates = {
    laptop: [
      { cpu: "Intel Core i7-14700HX", gpu: "NVIDIA RTX 4070 8GB", ram: "16GB DDR5 5200MHz", storage: "1TB NVMe PCIe 4.0 SSD" },
      { cpu: "AMD Ryzen 9 7845HX", gpu: "NVIDIA RTX 4080 12GB", ram: "32GB DDR5 5600MHz", storage: "2TB NVMe PCIe 4.0 SSD" },
      { cpu: "Intel Core i5-13500H", gpu: "Intel Iris Xe Graphics", ram: "16GB LPDDR5", storage: "512GB NVMe PCIe 4.0 SSD" },
      { cpu: "AMD Ryzen 7 8840HS", gpu: "AMD Radeon 780M", ram: "16GB DDR5", storage: "1TB PCIe 4.0 SSD" }
    ],
    desktop: [
      { cpu: "Intel Core i7-14700K", gpu: "NVIDIA RTX 4070 Ti Super", ram: "32GB DDR5 Kênh Đôi", storage: "2TB PCIe 4.0 SSD" },
      { cpu: "AMD Ryzen 7 7800X3D", gpu: "NVIDIA RTX 4080 Super", ram: "32GB DDR5 6000MHz", storage: "2TB PCIe 4.0 SSD" },
      { cpu: "Intel Core i9-14900KS", gpu: "NVIDIA RTX 4090 24GB", ram: "64GB DDR5 6400MHz", storage: "4TB Dual NVMe SSD" },
      { cpu: "AMD Ryzen 5 7600", gpu: "NVIDIA RTX 4060 Ti 8GB", ram: "16GB DDR5 5200MHz", storage: "1TB NVMe SSD" }
    ],
    components: [
      { cpu: "Intel Core Ultra 9 185H", cores: "16 Nhân 22 Luồng", clock: "5.1GHz AI Boost", power: "45W TDP Base" },
      { cpu: "AMD Ryzen 9 7950X3D", cores: "16 Nhân 32 Luồng", clock: "5.7GHz 3D V-Cache", power: "120W TDP" },
      { cpu: "Intel Core i9-14900KS", cores: "24 Nhân 32 Luồng", clock: "6.2GHz cực đỉnh", power: "150W TDP Base" },
      { gpu: "NVIDIA RTX 4090 24GB", vram: "24GB GDDR6X", clock: "2.52GHz OC Mode", power: "450W TDP Limit" },
      { gpu: "NVIDIA RTX 4080 Super", vram: "16GB GDDR6X", clock: "2.55GHz OC Edition", power: "320W TDP" },
      { ram: "Corsair Dominator Titanium 96GB", capacity: "96GB (2 x 48GB)", speed: "6000MHz DDR5 CL30", ic: "Hynix A-die Cao Cấp" },
      { ram: "Trident Z5 Neo RGB 64GB DDR5", capacity: "64GB (2 x 32GB)", speed: "6400MHz DDR5 CL32", ic: "Hand-selected DRAM ICs" },
      { psu: "ASUS ROG Thor 1200W Platinum II", power: "Công suất 1200 Watts", efficiency: "80 Plus Platinum II", lighting: "Màn hình OLED LiveDash" },
      { psu: "Corsair RM1000x 1000W Gold", power: "Công suất 1000 Watts", efficiency: "80 Plus Gold Certified", lighting: "Quạt đệm từ ML 135mm" },
      { storage: "Samsung 990 Pro 2TB SSD", speed: "Đọc 7450MB/s - Ghi 6900MB/s", capacity: "Dung lượng 2TB M.2", connection: "PCIe Gen 4.0 x4" },
      { storage: "WD Black SN850X 1TB SSD", speed: "Đọc 7300MB/s - Ghi 6300MB/s", capacity: "Dung lượng 1TB M.2", connection: "PCIe Gen 4.0 x4" }
    ],
    accessories: [
      { switches: "Tactile Brown Switches", layout: "80% TKL Layout", connectivity: "Cáp USB-C tháo rời", keycaps: "PBT Double-Shot" },
      { weight: "63 grams Cực Nhẹ", sensor: "Sensor Hero 25K", switches: "LIGHTFORCE Clickers", polling: "Tần số phản hồi 1,000Hz" },
      { drivers: "40mm Dynamic Drivers", connectivity: "Không dây 2.4GHz / Bluetooth", battery: "Lên tới 40 Giờ", anc: "Chống ồn thụ động" },
      { panel: "32\" Fast IPS Curved 1440p", refresh: "Tần số quét 144Hz", response: "Tốc độ phản hồi 1ms GtG", hdr: "DisplayHDR 400" }
    ]
  };
 
  const imagesTemplates = {
    laptop: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80"
    ],
    desktop: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1555532538-dcdbd01d373d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=600&q=80"
    ],
    components: [
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80", // GPU
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=600&q=80", // RAM
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80", // Radiator
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",  // CPU
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80"   // SSD
    ],
    accessories: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
    ]
  };
 
  const adjs = ["Vanguard", "Titan", "Phantom", "Raptor", "Aether", "Horizon", "Eclipse", "Overlord", "Stealth", "Specter"];
  const nouns = {
    laptop: ["X14 Ultra", "Pro X16", "Zenith Duo", "Predator Aero", "Neo Stream"],
    desktop: ["Omega Liquid", "Chronos Mini", "Void Master", "Asylum Reactor", "Predator Rig"],
    components: ["Core Ultra 9 185H", "Ryzen 9 7950X3D", "RTX 4090 Dual", "Trident Z5 Neo RAM", "ROG Thor 1200W PSU", "RTX 4080 Super GPU", "Dominator 96GB RAM", "Corsair RM1000x PSU", "Samsung 990 Pro SSD", "WD Black SN850X SSD"],
    accessories: ["Keypad Lite", "Hyper Mouse", "Pulse Headset", "Vision Curved", "Glow Mousepad"]
  };
 
  const badges = ["Giá Tốt", "Bán Chạy", "Hiệu Năng Cao", "Mới Về", "Độc Quyền", "Custom Đỉnh", "Esports", "Limited Edition"];
 
  for (let i = 21; i <= 120; i++) {
    const category = categories[i % categories.length];
    const specList = specsTemplates[category];
    const spec = specList[i % specList.length];
    
    const adj = adjs[i % adjs.length];
    const nounList = nouns[category];
    const noun = nounList[i % nounList.length];
    
    let name = "";
    let image = "";

    if (category === 'laptop') {
      name = `Laptop Gaming Apex ${adj} ${noun} #${i}`;
      const laptopImgs = [
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80"
      ];
      image = laptopImgs[i % laptopImgs.length];
    } else if (category === 'desktop') {
      name = `Máy tính nước Apex ${adj} ${noun} #${i}`;
      const desktopImgs = [
        "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1555532538-dcdbd01d373d?auto=format&fit=crop&w=600&q=80"
      ];
      image = desktopImgs[i % desktopImgs.length];
    } else if (category === 'components') {
      if (spec.cpu) {
        name = `Vi xử lý ${spec.cpu} (Thế hệ mới) #${i}`;
        const cpuImgs = [
          "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
        ];
        image = cpuImgs[i % cpuImgs.length];
      } else if (spec.gpu) {
        name = `Card đồ họa ${spec.gpu} (Flagship) #${i}`;
        const gpuImgs = [
          "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
        ];
        image = gpuImgs[i % gpuImgs.length];
      } else if (spec.ram) {
        name = `Bộ nhớ RAM ${spec.ram} (Kênh đôi) #${i}`;
        const ramImgs = [
          "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80"
        ];
        image = ramImgs[i % ramImgs.length];
      } else if (spec.psu) {
        name = `Bộ nguồn máy tính ${spec.psu} #${i}`;
        const psuImgs = [
          "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1616070829579-ec19d677fa2b?auto=format&fit=crop&w=600&q=80"
        ];
        image = psuImgs[i % psuImgs.length];
      } else {
        name = `Ổ cứng SSD ${spec.storage} #${i}`;
        const ssdImgs = [
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1600541519463-ebec21008064?auto=format&fit=crop&w=600&q=80"
        ];
        image = ssdImgs[i % ssdImgs.length];
      }
    } else { // accessories
      if (spec.switches) {
        name = `Bàn phím cơ Apex ${adj} Keyboard #${i}`;
        const kbImgs = [
          "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
        ];
        image = kbImgs[i % kbImgs.length];
      } else if (spec.sensor) {
        name = `Chuột không dây Apex ${adj} Mouse #${i}`;
        const mouseImgs = [
          "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80"
        ];
        image = mouseImgs[i % mouseImgs.length];
      } else if (spec.drivers) {
        name = `Tai nghe chụp tai Apex ${adj} Headset #${i}`;
        const hsImgs = [
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80"
        ];
        image = hsImgs[i % hsImgs.length];
      } else {
        name = `Màn hình gaming Apex ${adj} Display #${i}`;
        const monImgs = [
          "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80"
        ];
        image = monImgs[i % monImgs.length];
      }
    }

    const badge = badges[i % badges.length];
    
    let price = 0;
    if (category === 'laptop') {
      price = 15000000 + (i * 470000) % 65000000;
    } else if (category === 'desktop') {
      price = 12000000 + (i * 750000) % 95000000;
    } else if (category === 'components') {
      price = 1500000 + (i * 680000) % 38000000;
    } else {
      price = 850000 + (i * 95000) % 9500000;
    }
 
    // Round price to nearest 90,000₫
    price = Math.round(price / 10000) * 10000 - 10000;
    if (price < 500000) price = 890000;
 
    const rating = parseFloat((4.2 + (i * 0.03) % 0.8).toFixed(1));
    const reviews = 10 + (i * 7) % 350;
    
    const description = `Dòng sản phẩm cao cấp thế hệ mới ${name}. Thiết kế tinh tế kết hợp phần cứng tối tân được kiểm tra và tối ưu kỹ lưỡng mang lại trải nghiệm hoàn hảo cho cả tác vụ nặng lẫn giải trí đỉnh cao.`;
 
    products.push({
      id: i,
      name,
      category,
      price,
      rating,
      reviews,
      image,
      featured: i % 7 === 0,
      badge,
      specs: spec,
      description
    });
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
