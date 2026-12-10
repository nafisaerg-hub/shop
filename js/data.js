// Mahsulotlar ro'yxati. Har bir mahsulot: id, nomi, kategoriya, narx, tavsif va rasm.
const CATEGORIES = ['Barchasi', 'Elektronika', 'Kiyim', 'Uy', 'Sport', 'Aksessuar'];
const MAX_PRICE = 3500000;

const PRODUCTS = [
  {
    id: 1, name: 'Simsiz quloqchin Pro', category: 'Elektronika',
    price: 890000, oldPrice: 1150000, rating: 4.8, popular: true, emoji: '🎧',
    desc: 'Shovqinni to‘suvchi simsiz quloqchin. 30 soat batareya.',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 2, name: 'Smart soat Fit 3', category: 'Elektronika',
    price: 1250000, oldPrice: 1490000, rating: 4.6, popular: true, emoji: '⌚',
    desc: 'Yurak urishi, qadam va uyqu kuzatuvchi aqlli soat.',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 3, name: 'Mexanik klaviatura', category: 'Elektronika',
    price: 640000, rating: 4.7, popular: false, emoji: '⌨️',
    desc: 'Yumshoq va tez yozish uchun RGB yoritishli klaviatura.',
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 4, name: 'Portativ kolonka Mini', category: 'Elektronika',
    price: 450000, oldPrice: 520000, rating: 4.4, popular: false, emoji: '🔊',
    desc: 'Suvga chidamli, cho‘ntakka sig‘adigan kuchli ovoz.',
    img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 5, name: 'Fotoapparat X100', category: 'Elektronika',
    price: 3200000, rating: 4.9, popular: true, emoji: '📷',
    desc: 'Sayohat uchun ixcham, 24 MP rasm oladigan kamera.',
    img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 6, name: 'Kuzgi kurtka', category: 'Kiyim',
    price: 980000, oldPrice: 1200000, rating: 4.5, popular: true, emoji: '🧥',
    desc: 'Suv o‘tkazmaydigan yengil kurtka, iliq astar bilan.',
    img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 7, name: 'Pamukli futbolka', category: 'Kiyim',
    price: 129000, rating: 4.2, popular: false, emoji: '👕',
    desc: '100% paxta, yumshoq va nafas oladigan mato.',
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 8, name: 'Yengil krossovka', category: 'Sport',
    price: 720000, oldPrice: 850000, rating: 4.8, popular: true, emoji: '👟',
    desc: 'Yugurish uchun yengil taglik, kundalik kiyishga mos.',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 9, name: 'Sport sumkasi', category: 'Sport',
    price: 390000, rating: 4.3, popular: false, emoji: '🎒',
    desc: 'Sport zali uchun keng sumka, poyabzal bo‘limi bor.',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 10, name: 'Yoga gilamchasi', category: 'Sport',
    price: 280000, rating: 4.5, popular: false, emoji: '🧘',
    desc: 'Sirpanmaydigan yuzasi bor, yig‘ish uchun qulay.',
    img: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 11, name: 'Stol lampasi Loft', category: 'Uy',
    price: 420000, oldPrice: 490000, rating: 4.6, popular: false, emoji: '💡',
    desc: 'Issiq yorug‘lik, ish stolida ko‘zni charchatmaydi.',
    img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 12, name: 'Yumshoq kreslo', category: 'Uy',
    price: 1650000, rating: 4.7, popular: true, emoji: '🪑',
    desc: 'Zamonaviy dizayn, qulay o‘rindiq va mustahkam ramka.',
    img: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 13, name: 'Keramik krujka', category: 'Uy',
    price: 85000, rating: 4.1, popular: false, emoji: '☕',
    desc: 'Qo‘lda ishlangan krujka, 350 ml hajm.',
    img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 14, name: 'Quyosh ko‘zoynagi', category: 'Aksessuar',
    price: 350000, oldPrice: 430000, rating: 4.4, popular: false, emoji: '🕶️',
    desc: 'UV himoyasi, yengil plastik ramka.',
    img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=70&auto=format&fit=crop'
  },
  {
    id: 15, name: 'Yozgi yubka', category: 'Kiyim',
    price: 520000, rating: 4.5, popular: true, emoji: '👗',
    desc: 'Yengil mato, yozgi kunlar uchun qulay va chiroyli yubka.'
  }
];
