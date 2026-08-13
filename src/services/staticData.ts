export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  abv?: string;
  tags?: string[];
  gradientClass?: string;
  sphereColor?: string;
  bgColor?: string;
  categoryText?: string;
  emoji?: string;
  horizontalTags?: string[];
}

export const staticProducts: Product[] = [
  {
    id: '1',
    name: 'Kem Vải Rosé',
    description: 'Hoa nhẹ và tinh tế. Vải Bắc Giang chín mọng, lên men lạnh thành rượu rosé tinh tế, tay khuấy vào nền kem đặc trưng. Hương hoa, sủi nhẹ và đậm chất Việt Nam.',
    price: 150000,
    abv: '6.5% Cồn',
    tags: ['Rượu Vải Rosé', 'Xuất Xứ Bắc Giang', 'Lên Men Lạnh 72h', 'Không Phụ Gia'],
    horizontalTags: ['Rượu Vải Rosé', 'Vải Bắc Giang', 'Kem Tươi Nguyên Chất'],
    gradientClass: 'from-pink-300 to-rose-600',
    sphereColor: '#fecfef',
    bgColor: 'bg-pink-200',
    categoryText: 'RƯỢU VẢI ROSÉ',
    emoji: '🍓'
  },
  {
    id: '2',
    name: 'Kem Thanh Long Lên Men',
    description: 'Đậm đà và rực rỡ. Thanh long ruột đỏ Long An lên men thành rượu vang magenta sâu.',
    price: 160000,
    abv: '5.5% Cồn',
    tags: ['Rượu Thanh Long', 'Xuất Xứ Long An', 'Lên Men Tự Nhiên', 'Màu Tự Nhiên'],
    horizontalTags: ['Rượu Thanh Long', 'Thanh Long Long An', 'Lên Men Tự Nhiên'],
    gradientClass: 'from-fuchsia-400 to-fuchsia-900',
    sphereColor: '#e0c3fc',
    bgColor: 'bg-fuchsia-300',
    categoryText: 'RƯỢU THANH LONG',
    emoji: '🐉'
  },
  {
    id: '3',
    name: 'Kem Xoài Ferment',
    description: 'Nhiệt đới và phong phú. Xoài cát Hòa Lộc Cần Thơ lên men chậm 5 ngày.',
    price: 140000,
    abv: '7% Cồn',
    tags: ['Rượu Mật Xoài', 'Xuất Xứ Cần Thơ', 'Lên Men 5 Ngày', 'Đậm Vị Xoài'],
    horizontalTags: ['Rượu Mật Xoài', 'Xoài Cần Thơ', 'Lên Men 5 Ngày'],
    gradientClass: 'from-yellow-400 to-orange-600',
    sphereColor: '#f6d365',
    bgColor: 'bg-yellow-200',
    categoryText: 'RƯỢU MẬT XOÀI',
    emoji: '🥭'
  },
  {
    id: '4',
    name: 'Kem Chanh Dây Cocktail',
    description: 'Chua dịu, kỳ lạ và nhiều tầng hương. Chanh dây Gia Lai lên men cùng hoa cơm cháy.',
    price: 165000,
    abv: '8% Cồn',
    tags: ['Rượu Chanh Dây', 'Xuất Xứ Gia Lai', 'Hoa Cơm Cháy', 'Nồng Độ Cao'],
    horizontalTags: ['Rượu Chanh Dây Elderflower', 'Chanh Dây Gia Lai', 'Hoa Cơm Cháy'],
    gradientClass: 'from-orange-400 to-purple-900',
    sphereColor: '#ffb199',
    bgColor: 'bg-orange-200',
    categoryText: 'RƯỢU CHANH DÂY',
    emoji: '🌸'
  }
];

export const features = [
  {
    id: '1',
    title: 'Nguyên Liệu Chọn Lọc',
    description: 'Tuyển chọn những loại trái cây tươi ngon nhất, kết hợp cùng nguồn sữa cao cấp để tạo nên nền gelato hoàn hảo.'
  },
  {
    id: '2',
    title: 'Gelato Thủ Công',
    description: 'Từng mẻ kem được chế biến thủ công mỗi ngày với tình yêu và sự tỉ mỉ, đảm bảo độ mềm mịn đặc trưng.'
  },
  {
    id: '3',
    title: 'Hương Vị Sáng Tạo',
    description: 'Những nốt hương trái cây lên men được tính toán cẩn thận để làm nền tôn vinh hương vị kem gelato.'
  }
];

export const brandStory = {
  title: 'Câu Chuyện Creamtail',
  content: 'Creamtail ra đời từ niềm đam mê kết hợp sự mềm mịn, đậm đà của gelato truyền thống với những nốt hương phá cách của trái cây lên men. Không phải là một ly cocktail, không mang cảm giác của quầy bar sầm uất — Creamtail là sự tĩnh lặng tinh tế, nơi kem gelato luôn là nhân vật chính. Rượu vang trái cây chỉ đóng vai trò như một nốt trầm nhẹ nhàng, khơi gợi và nâng tầm trải nghiệm thưởng thức của bạn.',
};

export const socialLinks = {
  facebook: 'https://www.facebook.com/profile.php?id=61590631528206',
  instagram: 'https://www.instagram.com/creamtail.vn/',
  tiktok: 'https://www.tiktok.com/@creamtail_',
};

export const navigationLinks = [
  { label: 'Trang Chủ', path: '/' },
  { label: 'Giới Thiệu', path: '/about' },
  { label: 'Về Chúng Tôi', path: '/story' },
  { label: 'Sản Phẩm', path: '/products' },
  { label: 'Liên Hệ', path: '/contact' },
];
