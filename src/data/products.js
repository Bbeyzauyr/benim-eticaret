export const categories = [
  { id: 'all', name: 'Tüm Ürünler' },
  { id: 'elbise', name: 'Elbiseler' },
  { id: 'ust-giyim', name: 'Üst Giyim' },
  { id: 'dis-giyim', name: 'Dış Giyim' },
  { id: 'triko', name: 'Triko & Örme' },
  { id: 'pantolon', name: 'Pantolonlar' },
  { id: 'aksesuar', name: 'Aksesuarlar' }
];

export const products = [
  {
    id: 'linen-dress',
    name: 'Keten Kruvaze Elbise',
    category: 'elbise',
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    reviewCount: 42,
    image: '/images/linen_dress.png',
    secondaryImage: '/images/hero_banner_1.png',
    description: 'Nefes alabilen %100 keten kumaştan üretilen, kruvaze kesim yazlık elbise.',
    details: 'Bu keten elbise, yaz günlerinde hem şık hem de konforlu olmanız için tasarlandı. Ayarlanabilir bağlama detayı ve rahat kesimi ile her bedene uyum sağlar. Doğal lifli yapısı sayesinde terletmez ve gün boyu ferah hissettirir.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Naturel Bej', hex: '#E6DFD3' },
      { name: 'Yumuşak Beyaz', hex: '#FFFFFF' }
    ],
    features: [
      '%100 Organik Keten',
      'Kruvaze yaka ve kuşak detayı',
      'Yan kısımlarda gizli cepler',
      'Hassas makine yıkama (30°C) önerilir'
    ],
    reviews: [
      { author: 'Selin Y.', rating: 5, date: '12 Haziran 2026', comment: 'Kumaşı o kadar yumuşak ki! Tam bedeninizi alabilirsiniz.' },
      { author: 'Merve K.', rating: 4, date: '18 Haziran 2026', comment: 'Çok şık bir duruşu var, sadece ütülerken biraz dikkat etmek gerekiyor keten olduğu için.' }
    ]
  },
  {
    id: 'trench-coat',
    name: 'Klasik Kruvaze Trençkot',
    category: 'dis-giyim',
    price: 3499,
    rating: 4.9,
    reviewCount: 28,
    image: '/images/trench_coat.png',
    secondaryImage: '/images/trench_coat.png',
    description: 'Suya dayanıklı pamuklu kumaş, ayarlanabilir bel kemeri ve klasik kruvaze yaka.',
    details: 'Mevsim geçişlerinin vazgeçilmez klasiği. Astarlı yapısı, rüzgar geçirmez gabardin dokusu ve zamansız tasarımıyla hem günlük hem de şık kombinlerinizin tamamlayıcısı olacak. Özel dikiş detayları ve omuz apoletleri ile zenginleştirilmiştir.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Klasik Bej', hex: '#D2C3A3' },
      { name: 'Kömür Siyahı', hex: '#1E1E1E' }
    ],
    features: [
      '%80 Pamuk, %20 Polyester',
      'Rüzgara ve hafif yağmura dayanıklı gabardin',
      'Tam astar kaplama',
      'Kuru temizleme önerilir'
    ],
    reviews: [
      { author: 'Ayşe G.', rating: 5, date: '2 Mayıs 2026', comment: 'Uzun zamandır böyle kaliteli bir trençkot arıyordum. Duruşu harika!' }
    ]
  },
  {
    id: 'silk-blouse',
    name: 'Premium İpek Bluz',
    category: 'ust-giyim',
    price: 1599,
    originalPrice: 1999,
    rating: 4.7,
    reviewCount: 19,
    image: '/images/silk_blouse.png',
    secondaryImage: '/images/silk_blouse.png',
    description: 'Dökümlü kesim, hafif saten bitişli, yumuşak dokulu ipek karışımlı şık bluz.',
    details: 'İpeksi dokusu ile cildinize zarif bir dokunuş yapacak bu bluz, gardırobunuzun en şık parçası olmaya aday. Dökümlü yaka kesimi ve kol detayları ile ofis şıklığından akşam davetlerine kadar her ana uyum sağlar.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Ekru', hex: '#FDFBF7' },
      { name: 'Gece Mavisi', hex: '#1A2A3A' }
    ],
    features: [
      '%60 İpek, %40 Viskon',
      'Hafif parlak saten doku',
      'Dökümlü V yaka tasarımı',
      'Elde yıkama veya kuru temizleme'
    ],
    reviews: [
      { author: 'Derya B.', rating: 5, date: '10 Temmuz 2026', comment: 'Rengi tam ekru, çok asil duruyor. Kumaşı şahane.' }
    ]
  },
  {
    id: 'knit-sweater',
    name: 'Örgü Triko Kazak',
    category: 'triko',
    price: 1299,
    rating: 4.6,
    reviewCount: 35,
    image: '/images/knit_sweater.png',
    secondaryImage: '/images/knit_sweater.png',
    description: 'Yumuşak pamuk karışımlı iplikten örülmüş, rahat kesim triko kazak.',
    details: 'Serin havalarda sıcak tutarken şıklığından ödün vermek istemeyenler için ideal. Geniş örgü dokusu ve düşüş kolları ile spor-şık bir silüet çizer. Geniş yaka kesimi sayesinde omuz detaylı kullanıma da uygundur.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Adaçayı Yeşili', hex: '#9BA898' },
      { name: 'Taş Rengi', hex: '#D2C3B2' }
    ],
    features: [
      '%50 Pamuk, %50 Akrilik yumuşak tuşeli iplik',
      'Düşük omuzlu, oversize kalıp',
      'Esnek ribana yaka ve manşetler',
      'Yatay sererek kurutma önerilir'
    ],
    reviews: [
      { author: 'Buse T.', rating: 4, date: '30 Mart 2026', comment: 'Rengi harika bir adaçayı tonu. Yumuşacık, hiç batma yapmıyor.' }
    ]
  },
  {
    id: 'linen-trousers',
    name: 'Yüksek Bel Keten Pantolon',
    category: 'pantolon',
    price: 1499,
    rating: 4.5,
    reviewCount: 50,
    image: '/images/linen_trousers.png',
    secondaryImage: '/images/linen_trousers.png',
    description: 'Geniş paça, yüksek bel ve belde elastik bant detaylı rahat keten pantolon.',
    details: 'Yaz kombinlerinin vazgeçilmez konforu. Yüksek bel kesimi bacak boyunu uzun gösterirken, geniş paçası rahat hareket etmenizi sağlar. Hem topuklu sandaletlerle hem de spor ayakkabılarla harika kombinlenir.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Terrakotta', hex: '#C67A60' },
      { name: 'Naturel Bej', hex: '#E6DFD3' },
      { name: 'Gece Siyahı', hex: '#1E1E1E' }
    ],
    features: [
      '%100 Doğal Keten kumaş',
      'Yüksek bel, arkası lastikli kemer',
      'Çift yan cep ve dekoratif arka cepler',
      'Düz, geniş paça kesimi'
    ],
    reviews: [
      { author: 'Zeynep A.', rating: 5, date: '15 Haziran 2026', comment: 'Kiremit rengi tam göründüğü gibi, çok canlı. Aşırı rahat bir pantolon.' }
    ]
  },
  {
    id: 'leather-bag',
    name: 'Cognac Deri Omuz Çantası',
    category: 'aksesuar',
    price: 2199,
    originalPrice: 2799,
    rating: 4.9,
    reviewCount: 15,
    image: '/images/leather_bag.png',
    secondaryImage: '/images/leather_bag.png',
    description: 'Birinci sınıf hakiki deri, mıknatıslı kapak ve ayarlanabilir askılı omuz çantası.',
    details: 'Zamansız bir tasarım ve zanaatkar işçiliği. Günlük ihtiyaçlarınızı rahatça sığdırabileceğiniz iç hacme sahiptir. İster omuzda ister çapraz olarak kullanabileceğiniz askı mekanizması mevcuttur.',
    sizes: ['Standart'],
    colors: [
      { name: 'Konyak Kahve', hex: '#8E5A36' },
      { name: 'Klasik Siyah', hex: '#1E1E1E' }
    ],
    features: [
      '%100 Hakiki Sığır Derisi',
      'Altın renkli metal aksesuarlar',
      'Fermuarlı iç bölme ve telefon gözü',
      'Özel koruma kılıfı ile birlikte gelir'
    ],
    reviews: [
      { author: 'Gizem Ö.', rating: 5, date: '5 Temmuz 2026', comment: 'Deri kokusu ve yumuşaklığı kalitesini belli ediyor. Çok memnun kaldım.' }
    ]
  }
];

export const promoCodes = {
  'LIBRE10': 0.10, // %10 indirim
  'WELCOME15': 0.15, // %15 indirim
  'SUMMER20': 0.20 // %20 indirim
};
