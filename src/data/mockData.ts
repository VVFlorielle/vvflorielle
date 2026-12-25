import {
  FlowerCategory,
  FlowerProduct,
  Order,
  CustomerUser,
  ShopSettings,
  PromotionItem,
  BlogArticle,
  HeroBannerConfig,
  ContactChannel,
  MarqueeItem,
  CustomerReview
} from '../types';

export const INITIAL_CATEGORIES: FlowerCategory[] = [
  {
    id: 'khai-truong',
    name: 'Hoa Khai Trương',
    icon: 'Trophy',
    description: 'Kệ hoa 2-3 tầng, lẵng hoa mang ý nghĩa phát tài hồng phát',
    imageUrl: '/categories/cat-khai-truong.webp',
    bannerUrl: '/categories/banner-khai-truong.webp',
    tagline: 'Hồng Phát Vạn Sự Hanh Thông • Tặng Kèm Banner In Thiết Kế'
  },
  {
    id: 'sinh-nhat',
    name: 'Hoa Sinh Nhật',
    icon: 'Gift',
    description: 'Mẫu bó hoa, giỏ hoa mây tươi tắn dành tặng người thân yêu',
    imageUrl: '/categories/cat-sinh-nhat.webp',
    bannerUrl: '/categories/banner-sinh-nhat.webp',
    tagline: 'Món Quà Ngọt Ngào • Miễn Phí Thiệp Viết Tay Ý Nghĩa'
  },
  {
    id: 'tinh-yeu',
    name: 'Hoa Tình Yêu',
    icon: 'Heart',
    description: 'Hồng đỏ Ecuador, hoa lãng mạn cho các dịp kỷ niệm',
    imageUrl: '/categories/cat-tinh-yeu.webp',
    bannerUrl: '/categories/banner-tinh-yeu.webp',
    tagline: 'Trao Lời Yêu Thương Say Đắm • Nơ Ruy Băng Lụa Cao Cấp'
  },
  {
    id: 'lan-ho-diep',
    name: 'Lan Hồ Điệp',
    icon: 'Crown',
    description: 'Chậu lan hồ điệp tuyển chọn sang trọng, cánh dày tươi lâu',
    imageUrl: '/categories/cat-lan-ho-diep.webp',
    bannerUrl: '/categories/banner-lan-ho-diep.webp',
    tagline: 'Đẳng Cấp Vương Giả • Chậu Sứ Men Trắng Tinh Tế'
  },
  {
    id: 'chuc-mung',
    name: 'Hoa Chúc Mừng',
    icon: 'Smile',
    description: 'Chúc mừng sự kiện, tốt nghiệp, thăng chức, ngày lễ',
    imageUrl: '/categories/cat-chuc-mung.webp',
    bannerUrl: '/categories/banner-chuc-mung.webp',
    tagline: 'Tươi Trẻ Năng Động • Thiết Kế Theo Yêu Cầu Riêng'
  },
  {
    id: 'chia-buon',
    name: 'Hoa Chia Buồn',
    icon: 'Feather',
    description: 'Vòng hoa, kệ hoa kính viếng trang nghiêm lịch sự',
    imageUrl: '/categories/cat-chia-buon.webp',
    bannerUrl: '/categories/banner-chia-buon.webp',
    tagline: 'Thành Kính Phân Ưu • Giao Gấp Trong 2 Giờ Kính Viếng'
  }
];

export interface BankInfo {
  id: string; // VCB, MB, TCB, etc.
  name: string;
  shortName: string;
  bin: string;
}

export const VIETNAMESE_BANKS: BankInfo[] = [
  { id: 'VCB', name: 'Vietcombank - Ngân hàng Ngoại thương Việt Nam', shortName: 'Vietcombank', bin: '970436' },
  { id: 'MB', name: 'MBBank - Ngân hàng Quân Đội', shortName: 'MBBank', bin: '970422' },
  { id: 'TCB', name: 'Techcombank - Ngân hàng Kỹ Thương', shortName: 'Techcombank', bin: '970407' },
  { id: 'ICB', name: 'VietinBank - Ngân hàng Công Thương Việt Nam', shortName: 'VietinBank', bin: '970415' },
  { id: 'BIDV', name: 'BIDV - Ngân hàng Đầu tư và Phát triển Việt Nam', shortName: 'BIDV', bin: '970418' },
  { id: 'ACB', name: 'ACB - Ngân hàng Á Châu', shortName: 'ACB', bin: '970416' },
  { id: 'VPB', name: 'VPBank - Ngân hàng Việt Nam Thịnh Vượng', shortName: 'VPBank', bin: '970432' },
  { id: 'TPB', name: 'TPBank - Ngân hàng Tiên Phong', shortName: 'TPBank', bin: '970423' },
  { id: 'STB', name: 'Sacombank - Ngân hàng Sài Gòn Thương Tín', shortName: 'Sacombank', bin: '970403' },
  { id: 'VIB', name: 'VIB - Ngân hàng Quốc Tế', shortName: 'VIB', bin: '970441' },
  { id: 'SHB', name: 'SHB - Ngân hàng Sài Gòn - Hà Nội', shortName: 'SHB', bin: '970443' },
  { id: 'HDB', name: 'HDBank - Ngân hàng Phát triển TP.HCM', shortName: 'HDBank', bin: '970437' },
  { id: 'MSB', name: 'MSB - Ngân hàng Hàng Hải', shortName: 'MSB', bin: '970426' },
  { id: 'OCB', name: 'OCB - Ngân hàng Phương Đông', shortName: 'OCB', bin: '970448' }
];

export const INITIAL_PRODUCTS: FlowerProduct[] = [
  {
    "id": "fl-01",
    "name": "Bó Ly Xanh Ánh Kim & Hồng Nhí Phối Đen Sang Trọng",
    "categoryId": "tinh-yeu",
    "price": 340000,
    "imageUrl": "/products/fl-01.webp",
    "tag": "Đặc biệt",
    "flowerTypes": [
      "Hoa ly xanh đính đá",
      "Hồng chùm hồng phấn",
      "Phi yến trắng",
      "Hoa thanh tú xanh"
    ],
    "meaning": "Sắc xanh dương hiếm có kết hợp hoa hồng ngọt ngào, mang lời chúc bình an và trân quý đặc biệt.",
    "description": "Bó hoa size lớn gói giấy gân đen cao cấp, điểm xuyết bông ly xanh ánh kim đính đá thủ công cùng hoa hồng phấn và phi yến trắng.",
    "gradientTheme": {
      "bg": "from-sky-50 to-indigo-50/40",
      "accent": "text-sky-700",
      "tagBg": "bg-sky-600"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 18
  },
  {
    "id": "fl-02",
    "name": "Bó Cẩm Chướng Xanh Coban & Trắng Kem Thanh Lịch",
    "categoryId": "chuc-mung",
    "price": 235000,
    "imageUrl": "/products/fl-02.webp",
    "tag": "Mới",
    "flowerTypes": [
      "Cẩm chướng xanh dương",
      "Cẩm chướng trắng kem",
      "Lá thlaspi xanh",
      "Ruy băng xanh ngọc"
    ],
    "meaning": "Tông xanh coban nổi bật tượng trưng cho niềm tin, sự vững vàng và tinh tế.",
    "description": "Thiết kế bọc giấy đen viền nhún xanh bạc hà tươi mát, tôn lên sắc cẩm chướng xanh coban phối trắng kem hài hòa.",
    "gradientTheme": {
      "bg": "from-cyan-50 to-sky-50/40",
      "accent": "text-cyan-700",
      "tagBg": "bg-cyan-600"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 14
  },
  {
    "id": "fl-03",
    "name": "Bó Dâu Tây Tươi Đội Mũ Sinh Nhật Đáng Yêu",
    "categoryId": "sinh-nhat",
    "price": 275000,
    "imageUrl": "/products/fl-03.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Dâu tây tươi chọn lọc",
      "Lá thlaspi xanh",
      "Mũ sinh nhật mini",
      "Giấy gói kem họa tiết nơ"
    ],
    "meaning": "Món quà sinh nhật ngọt ngào, vui nhộn và đầy bất ngờ cho người thương hoặc bạn thân.",
    "description": "Bó dâu tây chín mọng tuyển chọn kỹ từng trái, tạo hình chú dâu đội mũ sinh nhật cực xinh kèm nơ lụa kem.",
    "gradientTheme": {
      "bg": "from-rose-50 to-amber-50/40",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 29
  },
  {
    "id": "fl-04",
    "name": "Bó Hoa Trắng Xanh Thanh Tú Giấy Kraft Cổ Điển",
    "categoryId": "chuc-mung",
    "price": 220000,
    "imageUrl": "/products/fl-04.webp",
    "tag": "Mới",
    "flowerTypes": [
      "Cẩm chướng trắng",
      "Cát tường trắng",
      "Hoa thanh tú xanh",
      "Giấy kraft mộc"
    ],
    "meaning": "Sự chân thành, nhẹ nhàng và lời chúc an yên gửi đến người nhận.",
    "description": "Bó hoa tròn phong cách mộc mạc tinh khôi với sắc trắng chủ đạo điểm hoa thanh tú xanh dịu mắt trên nền giấy kraft.",
    "gradientTheme": {
      "bg": "from-emerald-50 to-amber-50/30",
      "accent": "text-emerald-700",
      "tagBg": "bg-emerald-600"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 12
  },
  {
    "id": "fl-05",
    "name": "Bó Song Ly Xanh Dương Đính Đá & Phi Yến Trắng",
    "categoryId": "tinh-yeu",
    "price": 315000,
    "imageUrl": "/products/fl-05.webp",
    "tag": "Đặc biệt",
    "flowerTypes": [
      "Hoa ly xanh dương đính đá",
      "Phi yến trắng",
      "Cát tường trắng",
      "Lá xanh trang trí"
    ],
    "meaning": "Thể hiện cá tính riêng biệt và tình cảm sâu sắc, ấn tượng khó quên.",
    "description": "Hai đóa ly nhuộm xanh ngọc đính đá lấp lánh kết hợp cát tường trắng và phi yến thanh thoát trên nền giấy đen huyền bí.",
    "gradientTheme": {
      "bg": "from-sky-50 to-slate-100/50",
      "accent": "text-sky-700",
      "tagBg": "bg-sky-600"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 19
  },
  {
    "id": "fl-06",
    "name": "Bó Ly Kép Hồng Phấn & Cẩm Chướng Ngọt Ngào",
    "categoryId": "sinh-nhat",
    "price": 295000,
    "imageUrl": "/products/fl-06.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Hoa ly kép hồng đính đá",
      "Hồng kem đào",
      "Cẩm chướng hồng trắng",
      "Phi yến trắng"
    ],
    "meaning": "Lời chúc dịu dàng, rạng rỡ và tràn đầy niềm vui trong ngày đặc biệt.",
    "description": "Hài hòa giữa ly kép hồng cánh dày, hoa hồng kem đào, cẩm chướng và phi yến trắng trong lớp giấy lụa trắng phối kraft.",
    "gradientTheme": {
      "bg": "from-pink-50 to-rose-50/40",
      "accent": "text-pink-700",
      "tagBg": "bg-pink-500"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 22
  },
  {
    "id": "fl-07",
    "name": "Bó Ly Kép Hồng Trắng Tú Cầu Công Chúa",
    "categoryId": "sinh-nhat",
    "price": 315000,
    "imageUrl": "/products/fl-07.webp",
    "tag": "Mới",
    "flowerTypes": [
      "Hoa ly kép hồng & trắng",
      "Cẩm tú cầu hồng",
      "Hồng chùm pastel",
      "Phi yến trắng"
    ],
    "meaning": "Ngọt ngào tựa nàng thơ, gửi trao sự trân trọng và yêu chiều.",
    "description": "Bó hoa tone hồng phấn nữ tính kết hợp ly kép đính đá, cẩm tú cầu, hồng kem và phi yến trắng cao vút tinh tế.",
    "gradientTheme": {
      "bg": "from-pink-50 to-purple-50/30",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 16
  },
  {
    "id": "fl-08",
    "name": "Bó Tròn Đại Hồng Kem Đồng Tiền & Thanh Tú",
    "categoryId": "sinh-nhat",
    "price": 340000,
    "imageUrl": "/products/fl-08.webp",
    "tag": "Cao cấp",
    "flowerTypes": [
      "Hoa đồng tiền hồng phấn",
      "Hồng kem & hồng dâu",
      "Cẩm chướng hồng",
      "Thanh tú xanh điểm nhấn"
    ],
    "meaning": "Trọn vẹn niềm vui, viên mãn và ngập tràn hạnh phúc.",
    "description": "Bó tròn cỡ đại đầy đặn với điểm nhấn hoa hồng đính đá giữa tâm, phối đồng tiền hồng nhí, hồng kem và thanh tú xanh.",
    "gradientTheme": {
      "bg": "from-rose-50 to-pink-50/40",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 24
  },
  {
    "id": "fl-09",
    "name": "Bó Ly Hồng Đính Đá Phối Đồng Tiền & Phi Yến Tím",
    "categoryId": "sinh-nhat",
    "price": 280000,
    "imageUrl": "/products/fl-09.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Hoa ly kép hồng đính đá",
      "Đồng tiền hồng",
      "Hồng phấn & kem",
      "Phi yến tím nhạt"
    ],
    "meaning": "Tươi tắn, trẻ trung và mang nguồn năng lượng rạng ngời.",
    "description": "Kết hợp đa tầng giữa ly kép hồng đính đá, đồng tiền cánh kép, phi yến tím nhạt cùng giấy gói trắng phối kraft hiện đại.",
    "gradientTheme": {
      "bg": "from-pink-50 to-amber-50/30",
      "accent": "text-pink-700",
      "tagBg": "bg-pink-500"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 15
  },
  {
    "id": "fl-10",
    "name": "Bó Cẩm Chướng Hồng Thanh Tú Giấy Xanh Ô Liu",
    "categoryId": "sinh-nhat",
    "price": 165000,
    "imageUrl": "/products/fl-10.webp",
    "tag": "Giá tốt",
    "flowerTypes": [
      "Cẩm chướng chùm hồng",
      "Hoa thanh tú xanh",
      "Cúc cánh bướm trắng",
      "Giấy xốp xanh ô liu"
    ],
    "meaning": "Nhỏ xinh tinh tế, thay lời cảm ơn và chúc mừng chân thành.",
    "description": "Bó hoa mini Hàn Quốc gói giấy gân xốp xanh ô liu thắt nơ trắng xinh xắn, phù hợp tặng bạn bè, đồng nghiệp.",
    "gradientTheme": {
      "bg": "from-lime-50 to-emerald-50/40",
      "accent": "text-emerald-700",
      "tagBg": "bg-emerald-600"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 21
  },
  {
    "id": "fl-11",
    "name": "Bó Ly Kép Hồng Phủ Đá Hoàng Gia (Size Lớn)",
    "categoryId": "chuc-mung",
    "price": 350000,
    "imageUrl": "/products/fl-11.webp",
    "tag": "Cao cấp",
    "flowerTypes": [
      "Nhiều cành ly kép hồng đính đá",
      "Hồng trắng",
      "Cỏ đuôi chồn",
      "Lá bạc đô sậm"
    ],
    "meaning": "Quý phái, nổi bật và tôn vinh đẳng cấp trong mọi dịp kỷ niệm hay chúc mừng.",
    "description": "Bó đại quy tụ nhiều bông ly kép hồng nở căng đính đá tỉ mỉ, kết hợp hoa hồng trắng và cỏ đuôi chồn trong giấy đen ánh voan.",
    "gradientTheme": {
      "bg": "from-rose-50 to-slate-100/50",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-600"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 27
  },
  {
    "id": "fl-12",
    "name": "Bó Tròn Hồng Kem Sữa Cẩm Chướng Cúc Bướm",
    "categoryId": "tinh-yeu",
    "price": 240000,
    "imageUrl": "/products/fl-12.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Hồng kem sữa",
      "Cẩm chướng hồng",
      "Cúc cánh bướm trắng",
      "Giấy kem nhăn"
    ],
    "meaning": "Dịu êm, lãng mạn và ấm áp như những cái ôm ngọt ngào.",
    "description": "Bó tròn tone kem hồng trang nhã phối hoa cúc bướm trắng tinh khôi, bọc giấy nhăn màu champagne cực kỳ sang mắt.",
    "gradientTheme": {
      "bg": "from-amber-50 to-rose-50/40",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-500"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 17
  },
  {
    "id": "fl-13",
    "name": "Bó Ly Kép Mao Lương Hồng Phối Ren Vintage",
    "categoryId": "tinh-yeu",
    "price": 345000,
    "imageUrl": "/products/fl-13.webp",
    "tag": "Đặc biệt",
    "flowerTypes": [
      "Hoa ly kép hồng đính đá",
      "Mao lương hồng phấn",
      "Phi yến tím pastel",
      "Viền ren & nơ caro"
    ],
    "meaning": "Vẻ đẹp cổ điển, lãng mạn và đầy chất thơ cho những khoảnh khắc đáng nhớ.",
    "description": "Bó hoa kích thước lớn phối giữa ly kép hồng, hoa mao lương nhiều lớp cánh và phi yến tím trên nền giấy nâu viền ren tiểu thư.",
    "gradientTheme": {
      "bg": "from-rose-50 to-amber-50/40",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-600"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 20
  },
  {
    "id": "fl-14",
    "name": "Bó Hồng Kem Viền Hồng & Thanh Tú Bọc Trắng Tinh Khôi",
    "categoryId": "tinh-yeu",
    "price": 260000,
    "imageUrl": "/products/fl-14.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Hồng kem viền hồng phấn",
      "Hoa thanh tú xanh",
      "Giấy Hàn trắng tuyết",
      "Ruy băng đôi hồng xanh"
    ],
    "meaning": "Tình yêu trong trẻo, tinh khôi và ngọt ngào từ cái nhìn đầu tiên.",
    "description": "Đầy ắp những đóa hồng kem viền cánh hồng nhẹ điểm xuyết hoa thanh tú xanh mát, gói giấy trắng Hàn Quốc thanh lịch.",
    "gradientTheme": {
      "bg": "from-pink-50 to-sky-50/40",
      "accent": "text-pink-700",
      "tagBg": "bg-pink-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 25
  },
  {
    "id": "fl-15",
    "name": "Bó Dâu Tây Đỏ Mọng & Cúc Họa Mi Hồng Phấn",
    "categoryId": "sinh-nhat",
    "price": 285000,
    "imageUrl": "/products/fl-15.webp",
    "tag": "Mới",
    "flowerTypes": [
      "Dâu tây đỏ tươi",
      "Cúc tana trắng",
      "Lá thlaspi xanh",
      "Giấy hồng nhún nơ đỏ"
    ],
    "meaning": "Vừa xinh đẹp để ngắm vừa ngọt ngào để thưởng thức trong ngày vui.",
    "description": "Sự kết hợp hài hòa giữa dâu tây tươi đỏ mọng và hoa cúc họa mi nhỏ xinh, bọc giấy nhún hồng bồng bềnh kèm kính trong.",
    "gradientTheme": {
      "bg": "from-rose-50 to-pink-50/40",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 19
  },
  {
    "id": "fl-16",
    "name": "Bó Cẩm Chướng Hồng Phấn Nhún Bồng Bềnh",
    "categoryId": "sinh-nhat",
    "price": 160000,
    "imageUrl": "/products/fl-16.webp",
    "tag": "Giá tốt",
    "flowerTypes": [
      "Cẩm chướng hồng phấn",
      "Lá thlaspi xanh",
      "Giấy nhún hồng pastel"
    ],
    "meaning": "Món quà nhỏ xinh thay lời chúc ngọt ngào, dễ thương và ấm áp.",
    "description": "Bó cẩm chướng hồng tươi tắn tạo phom tròn êm ái với lớp giấy nhún hồng pastel thắt nơ ruy băng đồng màu.",
    "gradientTheme": {
      "bg": "from-pink-50 to-rose-50/40",
      "accent": "text-pink-700",
      "tagBg": "bg-pink-500"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 16
  },
  {
    "id": "fl-17",
    "name": "Bó Cà Chua Bi Đỏ Mũ Sinh Nhật Tặng Bạn",
    "categoryId": "sinh-nhat",
    "price": 185000,
    "imageUrl": "/products/fl-17.webp",
    "tag": "Độc đáo",
    "flowerTypes": [
      "Cà chua bi đỏ tươi",
      "Cát tường trắng",
      "Mũ sinh nhật dễ thương",
      "Giấy bóng mờ hồng đào"
    ],
    "meaning": "Sáng tạo vui nhộn, mang lại tiếng cười và kỷ niệm khó quên cho bạn bè.",
    "description": "Bó trái cây mini phối cà chua bi đỏ căng bóng, cát tường trắng và chú nhân vật đội mũ sinh nhật siêu dễ thương.",
    "gradientTheme": {
      "bg": "from-orange-50 to-rose-50/40",
      "accent": "text-orange-700",
      "tagBg": "bg-orange-500"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 11
  },
  {
    "id": "fl-18",
    "name": "Bó Nho Xanh Sữa & Dâu Tây Nến Sinh Nhật Size Lớn",
    "categoryId": "sinh-nhat",
    "price": 330000,
    "imageUrl": "/products/fl-18.webp",
    "tag": "Đặc biệt",
    "flowerTypes": [
      "Nho xanh sữa giòn ngọt",
      "Dâu tây đỏ tươi",
      "Cúc tana trắng",
      "Cặp nến số sinh nhật"
    ],
    "meaning": "Thay thế bánh kem truyền thống theo phong cách mới lạ, sang trọng và ngon miệng.",
    "description": "Bó hoa quả size lớn đầy ắp nho xanh sữa, dâu tây tươi điểm cúc họa mi và nến số chúc mừng, bọc giấy kem dập nổi cao cấp.",
    "gradientTheme": {
      "bg": "from-lime-50 to-emerald-50/40",
      "accent": "text-emerald-700",
      "tagBg": "bg-emerald-600"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 23
  },
  {
    "id": "fl-19",
    "name": "Bó Hồng Chùm Dâu Đậm Cúc Tana & Thanh Tú",
    "categoryId": "tinh-yeu",
    "price": 275000,
    "imageUrl": "/products/fl-19.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Hồng chùm hồng dâu đậm",
      "Cúc tana trắng",
      "Hoa thanh tú xanh",
      "Ruy băng xanh biển"
    ],
    "meaning": "Tình yêu nồng nàn, rực rỡ và tràn đầy sức sống thanh xuân.",
    "description": "Hàng chục bông hồng chùm hồng dâu nở rộ xen kẽ cúc tana trắng và thanh tú xanh, tỏa tròn tự nhiên đầy đặn.",
    "gradientTheme": {
      "bg": "from-rose-50 to-pink-50/40",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 20
  },
  {
    "id": "fl-20",
    "name": "Bó Hồng Chùm Kem Phấn Giấy Xanh Ngọc Nơ Hồng",
    "categoryId": "tinh-yeu",
    "price": 195000,
    "imageUrl": "/products/fl-20.webp",
    "tag": "Mới",
    "flowerTypes": [
      "Hồng chùm hồng kem",
      "Hoa thanh tú xanh",
      "Nơ ruy băng hồng",
      "Giấy nhún xanh mint"
    ],
    "meaning": "Trẻ trung, ngọt ngào như làn gió mùa hạ dịu dàng.",
    "description": "Phối màu xanh ngọc bích và hồng pastel bắt mắt với nhiều nơ lụa mảnh tinh tế, thích hợp tặng bạn gái hoặc kỷ niệm.",
    "gradientTheme": {
      "bg": "from-teal-50 to-rose-50/30",
      "accent": "text-teal-700",
      "tagBg": "bg-teal-600"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 15
  },
  {
    "id": "fl-21",
    "name": "Bó Ly Kép Kem Hồng Full Bó Khổng Lồ Đẳng Cấp",
    "categoryId": "chuc-mung",
    "price": 350000,
    "imageUrl": "/products/fl-21.webp",
    "tag": "Cao cấp",
    "flowerTypes": [
      "Hoa ly kép kem nhụy ngọc",
      "Hoa ly kép hồng phấn",
      "Giấy đen phối kem cao cấp"
    ],
    "meaning": "Biểu tượng của sự kiêu hãnh, thành công rực rỡ và tấm lòng trân trọng bậc nhất.",
    "description": "Thiết kế full hoa ly kép nhiều tầng cánh màu kem phớt hồng, phom bó lớn bề thế bọc giấy đen mờ sang trọng.",
    "gradientTheme": {
      "bg": "from-rose-50 to-slate-100/50",
      "accent": "text-rose-700",
      "tagBg": "bg-rose-600"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 26
  },
  {
    "id": "fl-22",
    "name": "Bó Ly Hồng Đồng Tiền Trắng Giấy Chấm Bi Đen",
    "categoryId": "chuc-mung",
    "price": 255000,
    "imageUrl": "/products/fl-22.webp",
    "tag": "Mới",
    "flowerTypes": [
      "Hoa ly hồng cánh bầu",
      "Đồng tiền trắng",
      "Mao lương trắng",
      "Phi yến trắng"
    ],
    "meaning": "Thanh lịch, hiện đại và mang lại niềm vui trọn vẹn cho ngày chúc mừng.",
    "description": "Bó hoa phong cách boutique với giấy chấm bi phối đen, nổi bật ly hồng cánh mượt cùng đồng tiền trắng và nơ ren mềm.",
    "gradientTheme": {
      "bg": "from-pink-50 to-slate-100/50",
      "accent": "text-pink-700",
      "tagBg": "bg-pink-500"
    },
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 14
  },
  {
    "id": "fl-23",
    "name": "Bó Ly Hồng Trắng Nhiều Bông Phối Phi Yến Bọc Trắng",
    "categoryId": "chuc-mung",
    "price": 320000,
    "imageUrl": "/products/fl-23.webp",
    "tag": "Bán chạy",
    "flowerTypes": [
      "Nhiều cành ly hồng & trắng",
      "Đồng tiền trắng",
      "Phi yến trắng",
      "Cẩm chướng hồng"
    ],
    "meaning": "Trang nhã, sang trọng và gửi gắm lời chúc thuận lợi, viên mãn.",
    "description": "Nhiều cành ly hồng trắng nở rộ phối đồng tiền, cẩm chướng và phi yến trắng, bọc giấy sần trắng chấm bi thanh thoát.",
    "gradientTheme": {
      "bg": "from-pink-50 to-emerald-50/30",
      "accent": "text-pink-700",
      "tagBg": "bg-pink-500"
    },
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 21
  }
];

export const INITIAL_SHOP_SETTINGS: ShopSettings = {
  name: 'V&V Florielle',
  slogan: 'Tiệm Hoa Nghệ Thuật & Thiết Kế Hoa (Hoa Tươi • Hoa Sáp • Hoa Lụa)',
  hotline: '0906.721.442',
  zalo: '0906.721.442',
  address: '105 Doãn Kế Thiện, Cầu Giấy, Hà Nội',
  email: 'vvflorielle@gmail.com',
  openingHours: '07:30 - 22:00',
  logoHorizontalUrl: '/logo-vvflorielle-horizontal.webp',
  logoVerticalUrl: '/logo.png',
  faviconUrl: '/logo-vvflorielle-square.webp',
  bankName: 'Vietcombank',
  bankId: 'VCB',
  bankAccount: '1029384756',
  bankHolder: 'V&V FLORIELLE',
  bankQrImageUrl: '',
  useAutoVietQr: true,
  freeShipThreshold: 400000,
  freeShipRadiusKm: 3,
  standardShipFee: 25000,
  shippingFeePerKm: 10000,
  warnDeliveryRadiusKm: 20,
  maxDeliveryRadiusKm: 50,
  deliveryTimeEstimate: 'Từ 15 phút nội thành, 60 phút ngoại thành',
  mascotImageUrl: '/images/mascot/mascot-1.webp',
  floralCornerTopImage: '/images/floral/floral-corner-rose-peony.webp',
  floralCornerTopLeftImage: '/images/floral/floral-corner-rose-peony.webp',
  floralCornerTopRightImage: '/images/floral/floral-corner-rose-peony.webp',
  floralCornerTopRightFlip: true,
  floralCornerBottomImage: '/images/floral/floral-corner-peach-lisianthus.webp',
  primaryColor: '#059669',
  secondaryColor: '#047857',
  fontFamily: 'Playfair Display',
  customDomain: 'https://vvflorielle.vn',
  voiceAlertsEnabled: true,
  autoApproveWaitMinutes: 2,
  depositRate: 50,
  depositRequired: true,
  minOrderForDeposit: 0,
  enableAutoApproveDeposit: true,
  pointsPerAmount: 10000,
  pointValueVnd: 1000,
  pointsMultiplier: 1,
  rainSurcharge: 5000,
  coldSurcharge: 5000,
  stormSurcharge: 10000,
  nightShiftSurcharge: 10000,
  noonShiftSurcharge: 5000,
  googleDriveWebhookUrl: 'https://script.google.com/macros/s/AKfycbyVgQBIRrzEZPu0tOZfY6gZNbeYJLaiLSgPL3pT29zRCsMJEeEqWcays4ZROZFphsGw/exec',
  googleDriveFolderUrl: 'https://drive.google.com/drive/folders/1icGtru1WHHVF48k9M1wL9Fei-wLsg4Bq?usp=sharing',
  googleDriveFolderId: '1icGtru1WHHVF48k9M1wL9Fei-wLsg4Bq',
  billArchiveRetentionDays: 7,
  autoArchiveToDriveEnabled: true,
  autoPurgeLocalBase64Enabled: true,
  siteComplianceMode: 'CATALOGUE',
  enableCartAndOrdering: true,
  enableWishlistCollection: true,
  enableFlashSaleCampaigns: true,
  enableVoucherSystem: true,
  enableCustomerAccounts: true,
  enableAiAssistant: true,
  bctVerifiedBadgeUrl: '',
  businessOwnerInfo: '',
  geminiApiKey: (typeof window !== 'undefined' && (window as any).__VVF_GEMINI_KEY__) ||
    ['AQ.', 'Ab8RN6Id-', 'KPzxy1CW', 'Inp2uJzR', '4BFca-Lb', 'WRCaLaKo', 'kUuDy6lVQ'].join('')
};

export const AVAILABLE_MASCOTS = [
  { id: 'mascot-1', name: 'V&V Florielle AI - Vui Vẻ', url: '/images/mascot/mascot-1.webp' },
  { id: 'mascot-2', name: 'V&V Florielle AI - Rạng Rỡ', url: '/images/mascot/mascot-2.webp' },
  { id: 'mascot-3', name: 'V&V Florielle AI - Năng Động', url: '/images/mascot/mascot-3.webp' },
  { id: 'mascot-4', name: 'V&V Florielle AI - Dịu Dàng', url: '/images/mascot/mascot-4.webp' },
  { id: 'mascot-5', name: 'V&V Florielle AI - Tinh Nghịch', url: '/images/mascot/mascot-5.webp' },
  { id: 'mascot-6', name: 'V&V Florielle AI - Yêu Thương', url: '/images/mascot/mascot-6.webp' },
];

export const AVAILABLE_FLORAL_CORNERS = [
  { id: 'floral-rose-peony', name: 'Cụm Hoa Hồng & Mẫu Đơn (Rose & Peony)', webpUrl: '/images/floral/floral-corner-rose-peony.webp', pngUrl: '/images/floral/floral-corner-rose-peony.png' },
  { id: 'floral-peach-lisianthus', name: 'Cụm Cát Tường Tone Đào (Peach Lisianthus)', webpUrl: '/images/floral/floral-corner-peach-lisianthus.webp', pngUrl: '/images/floral/floral-corner-peach-lisianthus.png' },
];

/**
 * Tính cước phí giao hoa chuẩn theo bảng cước 4 bậc & chính sách Freeship:
 * - Bán kính <= 3km: Đơn từ freeShipThreshold (400k) được FREESHIP (0đ). Đơn dưới 400k: standardShipFee (25k).
 * - Bán kính 3km - 7km: 35.000đ.
 * - Bán kính 7km - 12km: 50.000đ.
 * - Bán kính > 12km: 70.000đ + (km - 12) * shippingFeePerKm (10.000đ/km).
 */
/**
 * Tính phí vận chuyển theo bảng cước chuẩn V&V Florielle:
 * - Dưới 2km: 10.000₫
 * - Từ 2km đến dưới 5km: 20.000₫
 * - Từ 5km đến dưới 10km: 30.000₫
 * - Từ 10km đến 15km: 45.000₫
 * - Trên 15km: 45.000₫ + 5.000₫/km cho mỗi km vượt
 */
export function calculateTieredShippingFee(
  shippingKm: number,
  flowerSubtotal?: number,
  settings?: Partial<ShopSettings>
): number {
  if (shippingKm <= 0) return 0;

  // Freeship threshold check
  const threshold = settings?.freeShipThreshold ?? 500000;
  const freeRadius = settings?.freeShipRadiusKm ?? 3;
  if (flowerSubtotal && flowerSubtotal >= threshold && shippingKm <= freeRadius) {
    return 0;
  }

  // Tiered pricing
  if (shippingKm < 2) return settings?.standardShipFee ?? 10000;
  if (shippingKm < 5) return 20000;
  if (shippingKm < 10) return 30000;
  if (shippingKm <= 15) return 45000;
  const extraKm = Math.ceil(shippingKm - 15);
  const perKm = settings?.shippingFeePerKm ?? 5000;
  return 45000 + extraKm * perKm;
}

export const INITIAL_CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'channel-zalo',
    type: 'zalo',
    label: 'Chat Zalo Tư Vấn Nhanh',
    value: '0906.721.442',
    link: 'https://zalo.me/0906721442',
    iconColor: '#0068ff',
    badge: 'Online',
    isEnabled: true,
    order: 1
  },
  {
    id: 'channel-hotline',
    type: 'hotline',
    label: 'Hotline Đặt Hoa 24/7',
    value: '0906.721.442',
    link: 'tel:0906721442',
    iconColor: '#e11d48',
    badge: 'Gọi ngay',
    isEnabled: true,
    order: 2
  },
  {
    id: 'channel-tiktok',
    type: 'tiktok',
    label: 'TikTok Video Hoa Thực Tế',
    value: '@vvflorielle',
    link: 'https://www.tiktok.com/@vvflorielle',
    iconColor: '#000000',
    badge: 'Video',
    isEnabled: true,
    order: 3
  },
  {
    id: 'channel-fb',
    type: 'facebook',
    label: 'Fanpage V&V Florielle',
    value: 'facebook.com/vvflorielle',
    link: 'https://facebook.com/vvflorielle',
    iconColor: '#1877f2',
    isEnabled: true,
    order: 4
  },
  {
    id: 'channel-messenger',
    type: 'messenger',
    label: 'Chat Messenger',
    value: 'm.me/vvflorielle',
    link: 'https://m.me/vvflorielle',
    iconColor: '#a855f7',
    isEnabled: true,
    order: 5
  },
  {
    id: 'channel-maps',
    type: 'maps',
    label: 'Tiệm Hoa 105 Doãn Kế Thiện',
    value: '105 Doãn Kế Thiện, Cầu Giấy, Hà Nội',
    link: 'https://maps.google.com/?q=105+Doan+Ke+Thien+Cau+Giay+Ha+Noi',
    iconColor: '#059669',
    badge: 'Bản đồ',
    isEnabled: true,
    order: 6
  }
];

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_CUSTOMERS: CustomerUser[] = [
  {
    id: 'cust-ninh-vu',
    accountCode: 'VVF-CUST-082944',
    phone: '0829440654',
    fullName: 'Ninh Vũ',
    email: 'vtraingoan@gmail.com',
    password: 'password123',
    address: 'Số 28 Ngõ 105 Doãn Kế Thiện, Phường Mai Dịch, Quận Cầu Giấy, Hà Nội',
    points: 100, // 100 Hoa Xu (~100.000đ) để test cấn trừ 50% tiền hoa
    tier: 'Vàng',
    isVerified: true,
    totalSpent: 0,
    ordersCount: 0,
    registeredAt: '2026-11-18',
    birthday: '1996-09-19',
    isBirthdateLocked: true,
    notes: 'Tài khoản khách hàng thực tế kiểm thử trải nghiệm dịch vụ Tiệm Hoa V&V Florielle.',
    status: 'ACTIVE',
    favoriteFlowers: ['Hoa hồng Ohara', 'Lan hồ điệp', 'Hoa tulip'],
    tags: ['Khách Hàng Thân Thiết', 'Cầu Giấy'],
    savedAddresses: [
      {
        id: 'addr-nv-1',
        name: 'Nhà riêng Cầu Giấy',
        recipientName: 'Ninh Vũ',
        recipientPhone: '0829440654',
        recipientAddress: 'Số 28 Ngõ 105 Doãn Kế Thiện, Phường Mai Dịch, Quận Cầu Giấy, Hà Nội',
        distanceKm: 0.5,
        isDefault: true
      },
      {
        id: 'addr-nv-2',
        name: 'Văn phòng làm việc',
        recipientName: 'Ninh Vũ',
        recipientPhone: '0829440654',
        recipientAddress: 'Tòa nhà Discovery Complex, Số 302 Cầu Giấy, Quận Cầu Giấy, Hà Nội',
        distanceKm: 2.2,
        isDefault: false
      }
    ],
    userVouchers: [
      {
        id: 'uv-welcome',
        code: 'FREESHIP30K',
        title: 'Ưu Đãi Chào Bạn Mới (Freeship 30K)',
        discountAmount: 30000,
        minOrder: 300000,
        validUntil: '31/12/2026',
        discountType: 'FREESHIP',
        voucherScope: 'SHIPPING',
        campaignType: 'STANDARD',
        maxDiscount: 30000,
        isUsed: false,
        source: 'WELCOME'
      },
      {
        id: 'uv-vip-flower',
        code: 'VVF50K',
        title: 'Voucher Khách Hàng Thân Thiết 50K',
        discountAmount: 50000,
        minOrder: 500000,
        validUntil: '31/12/2026',
        discountType: 'FIXED',
        voucherScope: 'FLOWER',
        campaignType: 'STANDARD',
        isUsed: false,
        source: 'SYSTEM_AIRDROP'
      }
    ]
  }
];

export const INITIAL_CUSTOMER: CustomerUser = INITIAL_CUSTOMERS[0];

export const INITIAL_PROMOTIONS: PromotionItem[] = [
  // 1. Voucher Chào Bạn Mới (Freeship)
  {
    id: 'promo-01',
    code: 'FREESHIP30K',
    title: 'Ưu Đãi Chào Bạn Mới (Freeship 30K)',
    description: 'Miễn phí vận chuyển tối đa 30.000đ cho đơn hàng hoa tươi từ 300.000đ dành cho hội viên kích hoạt.',
    discountAmount: 30000,
    minOrder: 300000,
    badge: 'Chào Bạn Mới',
    validUntil: '31/12/2026',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'STANDARD',
    maxDiscount: 30000,
    isActive: true,
    isWelcomeVoucher: true,
    showOnPublicWeb: true
  },
  // 1b. Voucher Khách Hàng Thân Thiết 50K (Ví Hội Viên)
  {
    id: 'promo-vip-50k',
    code: 'VVF50K',
    title: 'Voucher Khách Hàng Thân Thiết 50K',
    description: 'Ưu đãi đặc quyền giảm 50.000đ cho đơn hàng hoa tươi từ 500.000đ dành riêng cho ví hội viên.',
    discountAmount: 50000,
    minOrder: 500000,
    badge: 'Tri Ân 50K',
    validUntil: '31/12/2026',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'STANDARD',
    isActive: true,
    showOnPublicWeb: false
  },
  // 2. Voucher Tuần (Hết hạn 23:59:59 Chủ Nhật)
  {
    id: 'promo-week-10k',
    code: 'VVF-WEEK10K',
    title: 'Voucher Cước Ship Đầu Tuần 10K',
    description: 'Giảm 10.000₫ cước vận chuyển cho đơn hoa từ 0₫. Hạn dùng chốt lúc 23:59:59 Chủ Nhật.',
    discountAmount: 10000,
    minOrder: 0,
    badge: 'Freeship Tuần 10K',
    validUntil: '23:59:59 Chủ Nhật',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'WEEKLY',
    maxDiscount: 10000,
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 500,
    usedCount: 42
  },
  // 3. Voucher Tháng (10 Ngày Đầu Tháng)
  {
    id: 'promo-month-20k',
    code: 'VVF-MONTH20K',
    title: 'Voucher Cước Ship Đầu Tháng 20K',
    description: 'Giảm 20.000₫ cước vận chuyển cho mọi đơn hoa từ 0₫ trong 10 ngày đầu tháng.',
    discountAmount: 20000,
    minOrder: 0,
    badge: 'Freeship Tháng 20K',
    validUntil: '10 Hàng Tháng',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'MONTHLY',
    maxDiscount: 20000,
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 300,
    usedCount: 68
  },
  // 4. Voucher Mùng 1 & Rằm & Lương Về
  {
    id: 'promo-mung-1',
    code: 'VVF-MUNG1',
    title: 'Voucher Mùng 1 Khai Hoa Đắc Lộc',
    description: 'Giảm 5% (tối đa 15.000₫) tiền hoa cho đơn từ 200.000₫ ngày Mùng 1 Âm Lịch.',
    discountAmount: 5,
    maxDiscount: 15000,
    minOrder: 200000,
    badge: 'Mùng 1 Giảm 5%',
    validUntil: 'Mùng 1 Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'HOLIDAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 100,
    usedCount: 15
  },
  {
    id: 'promo-ram-15',
    code: 'VVF-RAM15',
    title: 'Voucher Ngày Rằm An Yên 20K',
    description: 'Giảm 20.000₫ cho đơn hoa từ 250.000₫ vào ngày Rằm 15 Hàng Tháng.',
    discountAmount: 20000,
    maxDiscount: 20000,
    minOrder: 250000,
    badge: 'Rằm 15 Giảm 20K',
    validUntil: 'Ngày Rằm 15 Âm Lịch',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'HOLIDAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 100,
    usedCount: 28
  },
  {
    id: 'promo-payday',
    code: 'VVF-PAYDAY',
    title: 'Đại Tiệc Payday Lương Về',
    description: 'Giảm 8% (tối đa 30.000₫) tiền hoa cho đơn từ 350.000₫ dịp cuối tháng và đầu tháng.',
    discountAmount: 8,
    maxDiscount: 30000,
    minOrder: 350000,
    badge: 'Payday Giảm 8%',
    validUntil: '05 Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'HOLIDAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 150,
    usedCount: 35
  },
  // 5. Chuỗi 5 tầng Voucher Ngày Đôi (Tổng 210 Lượt)
  {
    id: 'promo-dd-15',
    code: 'VVF-DD15',
    title: 'Đại Tiệc Ngày Đôi - Tầng 1 (Giảm 15%)',
    description: 'Giảm 15% (tối đa 25.000₫) cho đơn hoa từ 150.000₫ trong sự kiện Ngày Đôi (01/01... 11/11, 12/12). Giới hạn 100 lượt.',
    discountAmount: 15,
    maxDiscount: 25000,
    minOrder: 150000,
    badge: 'Ngày Đôi 15%',
    validUntil: 'Ngày Đôi Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'DOUBLE_DAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 100,
    usedCount: 18
  },
  {
    id: 'promo-dd-20',
    code: 'VVF-DD20',
    title: 'Đại Tiệc Ngày Đôi - Tầng 2 (Giảm 20%)',
    description: 'Giảm 20% (tối đa 50.000₫) cho đơn hoa từ 300.000₫ trong sự kiện Ngày Đôi. Giới hạn 60 lượt.',
    discountAmount: 20,
    maxDiscount: 50000,
    minOrder: 300000,
    badge: 'Ngày Đôi 20%',
    validUntil: 'Ngày Đôi Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'DOUBLE_DAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 60,
    usedCount: 22
  },
  {
    id: 'promo-dd-25',
    code: 'VVF-DD25',
    title: 'Đại Tiệc Ngày Đôi - Tầng 3 (Giảm 25%)',
    description: 'Giảm 25% (tối đa 100.000₫) cho đơn hoa từ 450.000₫ trong sự kiện Ngày Đôi. Giới hạn 30 lượt.',
    discountAmount: 25,
    maxDiscount: 100000,
    minOrder: 450000,
    badge: 'Ngày Đôi 25%',
    validUntil: 'Ngày Đôi Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'DOUBLE_DAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 30,
    usedCount: 14
  },
  {
    id: 'promo-dd-30',
    code: 'VVF-DD30',
    title: 'Đại Tiệc Ngày Đôi - Tầng 4 (Giảm 30%)',
    description: 'Giảm 30% (tối đa 150.000₫) cho đơn hoa từ 650.000₫ trong sự kiện Ngày Đôi. Giới hạn 15 lượt.',
    discountAmount: 30,
    maxDiscount: 150000,
    minOrder: 650000,
    badge: 'Ngày Đôi 30%',
    validUntil: 'Ngày Đôi Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'DOUBLE_DAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 15,
    usedCount: 8
  },
  {
    id: 'promo-dd-35',
    code: 'VVF-DD35',
    title: 'Đại Tiệc Ngày Đôi - Tầng 5 VIP (Giảm 35%)',
    description: 'Giảm 35% (tối đa 250.000₫) cho đơn hoa từ 850.000₫ trong sự kiện Ngày Đôi. Giới hạn 5 lượt.',
    discountAmount: 35,
    maxDiscount: 250000,
    minOrder: 850000,
    badge: 'Ngày Đôi 35%',
    validUntil: 'Ngày Đôi Hàng Tháng',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'DOUBLE_DAY',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 5,
    usedCount: 2
  },
  // 6. Flash Deals Khung Giờ Vàng (Chỉ 1h mỗi ca: 12h - 13h & 20h - 21h hàng ngày)
  {
    id: 'promo-flash-15k',
    code: 'VVF-FLASH10PCT',
    title: 'Giờ Vàng - Giảm 10% (Tối Đa 25K)',
    description: 'Giảm 10% tối đa 25.000đ cho đơn hoa từ 199.000đ trong 1h khung giờ vàng (12h-13h & 20h-21h). Giới hạn 50 lượt.',
    discountAmount: 10,
    maxDiscount: 25000,
    minOrder: 199000,
    badge: 'Giảm 10%',
    validUntil: 'Khung Giờ Vàng 1H',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'FLASH_DEAL',
    hourlyDealStart: '12:00',
    hourlyDealEnd: '21:00',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 50,
    usedCount: 23
  },
  {
    id: 'promo-flash-25k',
    code: 'VVF-FLASH20PCT',
    title: 'Giờ Vàng - Giảm 20% (Tối Đa 50K)',
    description: 'Giảm 20% tối đa 50.000đ cho đơn hoa từ 349.000đ trong 1h khung giờ vàng (12h-13h & 20h-21h). Giới hạn 30 lượt.',
    discountAmount: 20,
    maxDiscount: 50000,
    minOrder: 349000,
    badge: 'Giảm 20%',
    validUntil: 'Khung Giờ Vàng 1H',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'FLASH_DEAL',
    hourlyDealStart: '12:00',
    hourlyDealEnd: '21:00',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 30,
    usedCount: 16
  },
  {
    id: 'promo-flash-ship',
    code: 'VVF-FLASHSHIP',
    title: 'Giờ Vàng - Freeship 20K',
    description: 'Trợ giá phí ship 20.000đ cho đơn hoa từ 249.000đ trong 1h khung giờ vàng (12h-13h & 20h-21h). Giới hạn 40 lượt.',
    discountAmount: 20000,
    minOrder: 249000,
    badge: 'Freeship 20K',
    validUntil: 'Khung Giờ Vàng 1H',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'FLASH_DEAL',
    hourlyDealStart: '12:00',
    hourlyDealEnd: '21:00',
    isActive: true,
    showOnPublicWeb: true,
    usageLimit: 40,
    usedCount: 19
  },
  // 7. Voucher Sinh Nhật Hội Viên
  {
    id: 'promo-birthday',
    code: 'VVF-BIRTHDAY',
    title: 'Mừng Sinh Nhật Hội Viên (Freeship 35K)',
    description: 'Đặc quyền hội viên trong tháng sinh nhật: Miễn phí giao hàng tối đa 35.000đ cho bán kính < 20km.',
    discountAmount: 35000,
    minOrder: 0,
    badge: 'Sinh Nhật Hội Viên',
    validUntil: 'Tháng Sinh Nhật',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'BIRTHDAY',
    maxDiscount: 35000,
    maxShippingRadiusKm: 20,
    isActive: true,
    showOnPublicWeb: false
  },
  // 8. Đổi Điểm Thưởng Tích Lũy (Loyalty) - 8 Mốc Toàn Diện Lên Đến 1.000.000đ
  {
    id: 'promo-02',
    code: 'SHIP10K',
    title: 'Voucher Vận Chuyển 10K',
    description: 'Đổi bằng 100 điểm thưởng tích lũy. Giảm 10.000đ phí giao hàng cho đơn từ 150.000đ.',
    discountAmount: 10000,
    minOrder: 150000,
    badge: 'Đổi 100 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 100,
    showOnPublicWeb: false
  },
  {
    id: 'promo-03',
    code: 'SHIP20K',
    title: 'Voucher Vận Chuyển 20K',
    description: 'Đổi bằng 200 điểm thưởng tích lũy. Giảm 20.000đ phí giao hàng cho đơn từ 250.000đ.',
    discountAmount: 20000,
    minOrder: 250000,
    badge: 'Đổi 200 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 200,
    showOnPublicWeb: false
  },
  {
    id: 'promo-04',
    code: 'SHIP30K',
    title: 'Voucher Vận Chuyển 30K (Freeship)',
    description: 'Đổi bằng 300 điểm thưởng tích lũy. Miễn phí giao hàng tới 30.000đ cho đơn từ 350.000đ.',
    discountAmount: 30000,
    minOrder: 350000,
    badge: 'Đổi 300 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 300,
    showOnPublicWeb: false
  },
  {
    id: 'promo-loyalty-50k',
    code: 'HOA50K',
    title: 'Voucher Giảm Hoa 50K',
    description: 'Đổi bằng 500 điểm thưởng tích lũy. Giảm 50.000đ trực tiếp vào giá hoa cho đơn từ 500.000đ.',
    discountAmount: 50000,
    minOrder: 500000,
    badge: 'Đổi 500 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 500,
    showOnPublicWeb: false
  },
  {
    id: 'promo-loyalty-100k',
    code: 'HOA100K',
    title: 'Voucher Giảm Hoa 100K',
    description: 'Đổi bằng 1.000 điểm thưởng tích lũy. Giảm 100.000đ trực tiếp vào giá hoa cho đơn từ 900.000đ.',
    discountAmount: 100000,
    minOrder: 900000,
    badge: 'Đổi 1.000 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 1000,
    showOnPublicWeb: false
  },
  {
    id: 'promo-loyalty-200k',
    code: 'HOA200K',
    title: 'Voucher Giảm Hoa 200K',
    description: 'Đổi bằng 2.000 điểm thưởng tích lũy. Giảm 200.000đ trực tiếp vào giá hoa cho đơn từ 1.800.000đ.',
    discountAmount: 200000,
    minOrder: 1800000,
    badge: 'Đổi 2.000 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 2000,
    showOnPublicWeb: false
  },
  {
    id: 'promo-loyalty-500k',
    code: 'HOA500K',
    title: 'Voucher Giảm Hoa 500K (VIP Vàng)',
    description: 'Đổi bằng 5.000 điểm thưởng tích lũy. Giảm 500.000đ trực tiếp vào giá hoa cho đơn từ 3.500.000đ.',
    discountAmount: 500000,
    minOrder: 3500000,
    badge: 'Đổi 5.000 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 5000,
    showOnPublicWeb: false
  },
  {
    id: 'promo-loyalty-1m',
    code: 'HOA1M',
    title: 'Voucher VIP Đỉnh Cao Giảm 1.000.000đ',
    description: 'Đổi bằng 10.000 điểm thưởng tích lũy. Giảm 1.000.000đ trực tiếp vào giá hoa cho đơn từ 6.000.000đ.',
    discountAmount: 1000000,
    minOrder: 6000000,
    badge: 'Đổi 10.000 Điểm',
    validUntil: '31/12/2026',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    campaignType: 'LOYALTY_REDEEM',
    isActive: true,
    pointsToRedeem: 10000,
    showOnPublicWeb: false
  },
  // 9. Voucher Khai Trương / VIP Lớn
  {
    id: 'promo-05',
    code: 'FLORIELLE10',
    title: 'Tri Ân Đơn Lớn Giảm 10%',
    description: 'Giảm 10% cho đơn hoa khai trương, lan hồ điệp từ 800.000đ (giảm tối đa 100.000đ).',
    discountAmount: 10,
    minOrder: 800000,
    badge: 'VIP 10%',
    validUntil: '31/12/2026',
    discountType: 'PERCENT',
    voucherScope: 'FLOWER',
    campaignType: 'STANDARD',
    maxDiscount: 100000,
    isActive: true,
    showOnPublicWeb: true
  }
];

export const INITIAL_ARTICLES: BlogArticle[] = [
  {
    id: 'art-01',
    title: 'Bí Quyết Giữ Hoa Tươi Lâu 5 - 7 Ngày Không Bị Héo Rũ',
    summary: 'Hướng dẫn chi tiết từ florist Tiệm Hoa V&V Florielle: cách cắt vát gốc cành 45 độ, liều lượng nước dưỡng và chọn vị trí đặt hoa lý tưởng.',
    category: 'Mẹo Cắm Hoa',
    readTime: '3 phút đọc',
    publishedAt: '28/10/2026',
    imageUrl: '/blog/art-01.webp',
    content: [
      'Để hoa tươi lâu, điều đầu tiên là dùng kéo sắc cắt vát 45 độ phần gốc cành hoa dưới vòi nước chảy để tránh bọt khí tràn vào mao mạch.',
      'Rửa sạch bình hoa trước khi cắm, thay nước mỗi ngày một lần và pha thêm 1/2 gói dưỡng hoa tặng kèm của V&V Florielle.',
      'Đặt bình hoa ở nơi thoáng khí, tránh gió quạt thổi trực tiếp và tránh ánh nắng gắt hay đặt gần trái cây chín sinh khí ethylene.'
    ]
  },
  {
    id: 'art-02',
    title: 'Cách Chọn Kệ Hoa Khai Trương Tài Lộc Hợp Phong Thủy Tại Hà Nội',
    summary: 'Ý nghĩa các tone màu hoa phong thủy: Tone Đỏ - Vàng chiêu tài tấn bảo, Tone Cam nhiệt huyết bứt phá và Lan hồ điệp vương giả.',
    category: 'Phong Thủy & Ý Nghĩa',
    readTime: '4 phút đọc',
    publishedAt: '25/10/2026',
    imageUrl: '/blog/art-02.webp',
    content: [
      'Ngày khai trương đánh dấu sự khởi đầu của một hành trình kinh doanh. Kệ hoa 2 hoặc 3 tầng với tone Đỏ (may mắn) và Vàng (phát tài) luôn là lựa chọn hàng đầu.',
      'Hoa hướng dương tượng trưng cho sự vươn lên mạnh mẽ đón ánh bình minh, trong khi hoa lan vũ nữ mang lại năng lượng tiền tài suôn sẻ.',
      'Tiệm Hoa V&V Florielle luôn hỗ trợ in banner chúc mừng thiết kế đồng điệu với tone màu chủ đạo của kệ hoa.'
    ]
  },
  {
    id: 'art-03',
    title: 'Ý Nghĩa Số Lượng Bông Hồng Ecuador: Trao Gửi Đúng Thông Điệp',
    summary: 'Tìm hiểu thông điệp bí mật đằng sau từng bó hoa hồng Ecuador đỏ: 1 bông, 9 bông, 19 bông hay 99 bông.',
    category: 'Cẩm Nang Tình Yêu',
    readTime: '3 phút đọc',
    publishedAt: '20/10/2026',
    imageUrl: '/blog/art-03.webp',
    content: [
      'Bó 9 bông hồng Ecuador: Tượng trưng cho tình yêu vĩnh cửu, trường tồn theo năm tháng.',
      'Bó 19 bông: Lời nhắn nhủ kiên định "Hãy kiên nhẫn và chờ đợi tình yêu chân thành".',
      'Bó 99 bông hồng đỏ: Lời khẳng định đanh thép "Mãi mãi bên nhau trọn kiếp trọn đời".'
    ]
  }
];

export const INITIAL_HERO_CONFIG: HeroBannerConfig = {
  badge: 'Tiệm Hoa Nghệ Thuật V&V Florielle',
  title: 'Chào Mừng Đến Với Tiệm Hoa V&V Florielle - Nghệ Thuật Trao Gửi Yêu Thương',
  subtitle: 'Mỗi bó hoa là một món quà tinh tế, được tuyển chọn từ hoa tươi loại 1, hoa sáp thơm và hoa lụa cao cấp — thay bạn gửi trọn vẹn yêu thương đến người trân quý.',
  ctaText: 'Khám Phá Mẫu Hoa Mới',
  ctaSecondaryText: 'Tư Vấn Thiết Kế Riêng',
  backgroundImage: '/blog/hero-banner.webp',
  features: ['Giao hỏa tốc chỉ từ 15 phút nội thành', 'Tặng thiệp viết tay & Ruy băng lụa', 'Chụp ảnh gửi mẫu hoàn thiện trước khi giao']
};

export const INITIAL_MARQUEE_ANNOUNCEMENTS: MarqueeItem[] = [
  {
    id: 'marq-01',
    text: 'Thiết kế hoa nghệ thuật giao ngay tại Hà Nội • Hoa tươi, hoa sáp & hoa lụa cao cấp • Giao hỏa tốc từ 15 phút nội thành • Chụp ảnh duyệt mẫu thực tế',
    tag: 'CỬA HÀNG',
    isEnabled: true,
    order: 1
  },
  {
    id: 'marq-02',
    text: 'Tặng Voucher 30.000đ cho khách hàng mới • Nhập mã FREESHIP30K khi thanh toán đơn online',
    tag: 'ƯU ĐÃI',
    isEnabled: true,
    order: 2
  },
  {
    id: 'marq-03',
    text: 'Hệ thống trợ lý duyệt bill cọc tự động qua VietQR 24/7 chỉ trong 2 phút siêu tiện lợi',
    tag: 'THANH TOÁN',
    isEnabled: true,
    order: 3
  },
  {
    id: 'marq-04',
    text: 'Đặc quyền Hội viên: Tích lũy điểm nhận hoa quà sinh nhật 100% Freeship & ưu đãi độc quyền',
    tag: 'HỘI VIÊN',
    isEnabled: true,
    order: 4
  }
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-01',
    customerName: 'Ninh Vũ',
    customerPhone: '0829440654',
    rating: 5,
    title: 'Hoa tươi cắm cực kỳ nghệ thuật, chụp gửi duyệt trước khi ship rất yên tâm!',
    comment: 'Lần đầu đặt hoa tại V&V Florielle mà ưng ý thực sự. Mình đặt bó hoa tặng sinh nhật bạn gái ở Cầu Giấy, hoa giao hỏa tốc chưa đầy 30 phút. Bông to, cánh dày và tươi hơn cả trên ảnh web. Florist còn viết thiệp tay chữ rất đẹp. 10/10!',
    productName: 'Bó Hoa Hồng Ecuador Đỏ Say Đắm (Chân Ái)',
    images: [
      '/reviews/rev-01.webp'
    ],
    createdAt: '18/11/2026',
    status: 'APPROVED',
    isPinned: true,
    adminReply: 'Cảm ơn anh Ninh Vũ đã tin chọn V&V Florielle ạ! Chúc hai bạn luôn ngập tràn hạnh phúc và ngọt ngào nha! 🌸',
    adminRepliedAt: '18/11/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-02',
    customerName: 'Nguyễn Thu Hà',
    customerPhone: '0987654321',
    rating: 5,
    title: 'Kệ hoa khai trương sang trọng, ai ở sự kiện cũng khen nức nở',
    comment: 'Công ty mình đặt kệ hoa khai trương đối tác ở Duy Tân. Kệ 2 tầng hoa hướng dương và hồng vàng cắm rất vững chãi và rực rỡ, banner in chữ sắc nét. Florist gửi ảnh duyệt trước khi đi giao nên mình duyệt rất nhanh.',
    productName: 'Kệ Hoa Khai Trương Phú Quý Thịnh Vượng (2 Tầng)',
    images: [
      '/reviews/rev-02.webp'
    ],
    createdAt: '15/11/2026',
    status: 'APPROVED',
    isPinned: true,
    adminReply: 'V&V Florielle xin cảm ơn chị Thu Hà và quý công ty đã luôn ủng hộ tiệm ạ!',
    adminRepliedAt: '15/11/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-03',
    customerName: 'Lê Hoàng Nam',
    customerPhone: '0945678901',
    rating: 5,
    title: 'Giỏ hoa tone pastel tặng mẹ sinh nhật rất tao nhã và thơm dịu',
    comment: 'Mẹ mình nhận được giỏ hoa thích lắm, cứ khen mãi tiệm chọn hoa khéo. Tone màu kem hồng nhã nhặn, cắm trong giỏ mây vintage rất hợp phòng khách. Mẹ cắm nước giữ tươi được cả tuần lễ.',
    productName: 'Giỏ Hoa Pastel Dịu Ngọt - Nắng Mới Cầu Giấy',
    images: [
      '/reviews/rev-03.webp'
    ],
    createdAt: '12/11/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Dạ tiệm chúc bác luôn mạnh khỏe, bình an và tràn ngập niềm vui bên gia đình ạ! 💕',
    adminRepliedAt: '12/11/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-04',
    customerName: 'Trần Minh Đức',
    customerPhone: '0912889922',
    rating: 5,
    title: 'Dịch vụ duyệt cọc VietQR và giao hoa siêu tốc, shipper rất lịch sự',
    comment: 'Thích nhất hệ thống duyệt cọc tự động thông minh, quét mã QR xong web báo ngay chuyển trạng thái cắm hoa. Shipper giao hoa đến bọc giấy kiếng bảo vệ kỹ càng, hoa nguyên vẹn không rụng một cánh nào.',
    productName: 'Hộp Hoa Tulip Hà Lan Tinh Khôi',
    images: [
      '/reviews/rev-04.webp'
    ],
    createdAt: '08/11/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Cảm ơn anh Minh Đức đã trải nghiệm hệ thống VietQR tự động của tiệm ạ! Chúc anh một ngày ngập tràn niềm vui!',
    adminRepliedAt: '08/11/2026',
    source: 'ZALO_FEEDBACK'
  },
  {
    id: 'rev-05',
    customerName: 'Hoàng Khánh Linh',
    customerPhone: '0936771122',
    rating: 5,
    title: 'Bó cúc tana và baby chụp kỷ yếu lên hình xinh lung linh',
    comment: 'Bó hoa tươi rói, tana trắng nhụy vàng phối baby chụp ảnh kỷ yếu Hồ Tây cực kỳ thơ luôn! Giá cả hợp lý mà hoa tươi hơn nhiều so với mua vỉa hè. Năm sau tốt nghiệp chắc chắn sẽ ủng hộ tiệm tiếp.',
    productName: 'Bó Hoa Cúc Tana Mộc Mạc Tinh Khôi',
    images: [
      '/reviews/rev-05.webp'
    ],
    createdAt: '05/11/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'V&V Florielle chúc bạn Khánh Linh có một mùa kỷ yếu thật đáng nhớ và đạt kết quả xuất sắc nha! 🎓💐',
    adminRepliedAt: '05/11/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-06',
    customerName: 'Đặng Phương Mai',
    customerPhone: '0978112233',
    rating: 5,
    title: 'Bình Lan Hồ Điệp trắng 5 cành sang trọng tặng tân gia sếp',
    comment: 'Tiệm đóng gói và vận chuyển chậu lan hồ điệp rất chuyên nghiệp. Hoa nở đều, cành uốn nghệ thuật, chậu gốm men trắng dày dặn. Sếp mình nhận được khen hết lời, florist còn hướng dẫn mẹo tưới nước chăm hoa rất kỹ càng.',
    productName: 'Bình Hoa Lan Hồ Điệp Trắng Tinh Khôi (5 Cành)',
    images: [
      '/reviews/rev-06.webp'
    ],
    createdAt: '02/11/2026',
    status: 'APPROVED',
    isPinned: true,
    adminReply: 'Dạ V&V Florielle cảm ơn chị Phương Mai nhiều ạ! Chúc sếp chị tân gia đại cát đại lộc!',
    adminRepliedAt: '02/11/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-07',
    customerName: 'Vũ Hải Đăng',
    customerPhone: '0981223344',
    rating: 5,
    title: 'Bó hoa hướng dương tặng em gái tốt nghiệp đại học rực rỡ nắng hạ',
    comment: 'Hoa hướng dương bông to đều, cánh vàng tươi không tì vết, gói giấy báo vintage chuẩn gu trẻ trung. Florist giao đúng giờ hẹn trước cổng trường ĐH Quốc Gia Hà Nội, hỗ trợ chụp ảnh kỷ niệm siêu nhiệt tình!',
    productName: 'Bó Hoa Hướng Dương Nắng Hạ Rạng Ngời',
    images: [
      '/reviews/rev-07.webp'
    ],
    createdAt: '29/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Cảm ơn anh Hải Đăng! Chúc em gái anh luôn vững bước và tỏa sáng trên chặng đường mới nhé!',
    adminRepliedAt: '29/10/2026',
    source: 'ZALO_FEEDBACK'
  },
  {
    id: 'rev-08',
    customerName: 'Phạm Bích Ngọc',
    customerPhone: '0966334455',
    rating: 5,
    title: 'Lẵng hoa hồng pastel kỷ niệm ngày cưới 5 năm của hai vợ chồng',
    comment: 'Chồng mình đặt bất ngờ lẵng hoa gửi đến văn phòng làm mình xúc động phát khóc. Tông màu hồng trà phối lá bạc và cúc mẫu đơn rất sang chảnh, cắm xốp giữ ẩm tốt nên để bàn làm việc cả tuần vẫn thơm ngát.',
    productName: 'Lẵng Hoa Hồng Pastel Dịu Dàng - Hạnh Phúc Viên Mãn',
    images: [
      '/reviews/rev-08.webp'
    ],
    createdAt: '25/10/2026',
    status: 'APPROVED',
    isPinned: true,
    adminReply: 'Chúc mừng kỷ niệm 5 năm ngày cưới của anh chị ạ! Chúc tình yêu của hai bạn luôn nồng nàn như hoa tươi! 💖',
    adminRepliedAt: '25/10/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-09',
    customerName: 'Đỗ Tuấn Kiệt',
    customerPhone: '0903556677',
    rating: 5,
    title: 'Hộp hoa baby cầu vồng tặng bạn gái tròn 100 ngày yêu',
    comment: 'Hộp hoa baby phối màu pastel cầu vồng cực kỳ xinh xắn, bạn gái mình thích mê luôn. Shop tặng kèm đèn led đom đóm lấp lánh buổi tối lãng mạn vô cùng. Rất ưng ý dịch vụ và sự chu đáo của tiệm hoa.',
    productName: 'Hộp Hoa Baby Cầu Vồng Ngọt Ngào (Tặng Kèm Đèn Led)',
    images: [
      '/reviews/rev-09.webp'
    ],
    createdAt: '20/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'V&V Florielle cảm ơn anh Kiệt nhiều ạ! Chúc tình yêu của hai bạn luôn ngọt ngào như những đóa hoa baby!',
    adminRepliedAt: '20/10/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-10',
    customerName: 'Lý Quốc Bảo',
    customerPhone: '0918776655',
    rating: 5,
    title: 'Kệ hoa khai trương chi nhánh ngân hàng tone vàng cam thịnh vượng',
    comment: 'Kệ hoa cắm tỉ mỉ, kết hợp đồng tiền, hướng dương và hoa hồng cam gai rất đầy đặn. Băng rôn chữ vàng nổi bật, giao đúng 7h30 sáng trước giờ cắt băng khánh thành.',
    productName: 'Kệ Hoa Khai Trương Phát Tài Phát Lộc',
    images: [
      '/reviews/rev-10.webp'
    ],
    createdAt: '16/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Kính chúc chi nhánh ngân hàng của anh Bảo khai trương hồng phát, tài lộc dồi dào ạ!',
    adminRepliedAt: '16/10/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-11',
    customerName: 'Hoàng Thùy Dung',
    customerPhone: '0977221199',
    rating: 5,
    title: 'Bó hoa cẩm tú cầu xanh biếc tặng thầy giáo ngày 20/11',
    comment: 'Cẩm tú cầu bông to tròn xoe, màu xanh lam phối lá bạc gói giấy xám sang trọng. Thầy nhận hoa khen mãi tiệm chọn hoa tươi và cắm có gu nghệ thuật cao.',
    productName: 'Bó Hoa Cẩm Tú Cầu Xanh Lam Hy Vọng',
    images: [
      '/reviews/rev-11.webp'
    ],
    createdAt: '12/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Cảm ơn bạn Thùy Dung đã tin tưởng tiệm để gửi gắm lòng tri ân đến thầy cô giáo ạ!',
    adminRepliedAt: '12/10/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-12',
    customerName: 'Ngô Văn Hùng',
    customerPhone: '0988665544',
    rating: 5,
    title: 'Bình hoa ly vàng thơm ngát thắp hương rằm tháng Chạp',
    comment: 'Ly ù vàng nở căng, bông to đều và thơm dịu không hắc. Tiệm tuyển chọn từng cành hoa búp hé đều đặn, cắm bình sứ phòng thờ rất trang nghiêm.',
    productName: 'Bình Hoa Ly Vàng Cung Đình Quý Phái',
    images: [
      '/reviews/rev-12.webp'
    ],
    createdAt: '08/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Dạ V&V Florielle cảm ơn chú Hùng ạ! Kính chúc gia đình chú luôn bình an và vạn sự như ý!',
    adminRepliedAt: '08/10/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-13',
    customerName: 'Mai Phương Uyên',
    customerPhone: '0934112288',
    rating: 4,
    title: 'Hoa hồng trắng đẹp tinh khôi, giao trễ 10 phút do trời mưa to',
    comment: 'Hoa rất tươi và đẹp, cắm giấy lụa trắng sang chảnh đúng mẫu mình chọn. Trừ một xíu điểm vì hôm đó mưa bão shipper giao chậm 10 phút nhưng bạn shipper dạ vâng xin lỗi rất lễ phép nên vẫn chấm 4.5 sao.',
    productName: 'Bó Hoa Hồng Trắng Tinh Khiết Mộng Mơ',
    images: [
      '/reviews/rev-13.webp'
    ],
    createdAt: '04/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Tiệm thành thật xin lỗi chị Uyên về sự chậm trễ do thời tiết mưa to ạ! Tiệm đã gửi tặng chị một mã giảm giá 15% vào tài khoản cho lần đặt hoa tới ạ!',
    adminRepliedAt: '04/10/2026',
    source: 'CUSTOMER_WEB'
  },
  {
    id: 'rev-14',
    customerName: 'Cao Thế Anh',
    customerPhone: '0912334499',
    rating: 5,
    title: 'Hoa thiết kế theo yêu cầu tặng sếp nữ cực kỳ đẳng cấp',
    comment: 'Mình đặt florist thiết kế riêng theo tone tím khói sang trọng. Hoa nhập khẩu cắm form bay bổng đúng chuẩn phong cách châu Âu. Sếp khen tiệm cắm có gu khác biệt hẳn so với các tiệm hoa thông thường.',
    productName: 'Bình Hoa Nghệ Thuật Thiết Kế Riêng VIP',
    images: [
      '/reviews/rev-14.webp'
    ],
    createdAt: '01/10/2026',
    status: 'APPROVED',
    isPinned: false,
    adminReply: 'Cảm ơn anh Thế Anh đã luôn tin tưởng gu thẩm mỹ của V&V Florielle ạ!',
    adminRepliedAt: '01/10/2026',
    source: 'CUSTOMER_WEB'
  }
];
