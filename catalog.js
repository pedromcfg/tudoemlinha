/**
 * Catálogo Tudo em Linha - Coleções de crochet
 * Categorias = subpastas de img/roupa
 * Cada peça: nome + preço (extraído do nome do ficheiro)
 */
const CATALOG = [
  {
    id: 'acessorios',
    name: 'Acessórios',
    folder: 'acessorios',
    items: [
      { name: 'Aura Wrap', price: 12, image: 'Aura Wrap 12€.jpg' },
      { name: 'Glow Belt', price: 15, image: 'Glow Belt 15€.jpg' },
      { name: 'Summer Veil', price: 8, image: 'Summer Veil 8€.jpg' }
    ]
  },
  {
    id: 'atlantic-crochet-portugal',
    name: 'Atlantic Crochet (Portugal)',
    folder: 'Atlantic Crochet (Portugal)',
    items: [
      { name: 'Golden Coast', price: 30, image: 'Golden Coast 30.jpeg' },
      { name: 'Lisbon Sun', price: 45, image: 'Lisbon Sun 45€.jpeg' },
      { name: 'Lusitanian Glow', price: 25, image: 'Lusitanian Glow 25€.jpg' },
      { name: 'Portuguese Summer', price: 20, image: 'Portuguese Summer 20€.jpeg' }
    ]
  },
  {
    id: 'bikinis',
    name: 'Bikinis',
    folder: 'Bikinis',
    items: [
      { name: 'Glow Beach Top', price: 27, image: 'Glow Beach Top 27€.jpg' },
      { name: 'Nómade Swim', price: 54, image: 'Nómade Swim 54€.jpg' },
      { name: 'Sienna Coast Top', price: 27, image: 'Sienna Coast Top 27€.jpg' },
      { name: 'Sun Kissed Set', price: 54, image: 'Sun Kissed Set 54€.jpg' },
      { name: 'Virella Swim', price: 54, image: 'Virella Swim 54€.jpg' }
    ]
  },
  {
    id: 'calcas',
    name: 'Calças',
    folder: 'Calças',
    items: [
      { name: 'Aria Pant', price: 55, image: 'Aria pant 55€.jpg' },
      { name: 'Luma Pant', price: 60, image: 'Luma Pant 60€.jpg' },
      { name: 'Noa Pant', price: 45, image: 'Noa Pant 45€.jpg' }
    ]
  },
  {
    id: 'calcoes',
    name: 'Calções',
    folder: 'Calções',
    items: [
      { name: 'Chill Short', price: 30, image: 'Chill Short 30€.jpg' },
      { name: 'Linea Short', price: 30, image: 'Linea Short 30€.jpg' },
      { name: 'Marea Short', price: 50, image: 'Marea Short 50€.jpg' },
      { name: 'River Short', price: 30, image: 'River Short 30€.jpg' }
    ]
  },
  {
    id: 'casa-de-banho',
    name: 'Casa – Casa de Banho',
    folder: 'casa decoração/Casa de Banho',
    items: [
      { name: 'Care Box', price: 20, image: 'Care Box 20€.jpg' },
      { name: 'KIt Storage Basket', price: 45, image: 'KIt Storage Basket 45€.jpg' },
      { name: 'Kit Vanity Organizer', price: 45, image: 'Kit Vanity Organizer 45€.jpg' },
      { name: 'Roll Holder', price: 14, image: 'Roll Holder 14€.jpg' },
      { name: 'Suporte Daily', price: 30, image: 'Suporte Daily 30€.jpg' },
      { name: 'Suporte Essence', price: 45, image: 'Suporte Essence 45€.jpg' },
      { name: 'Tissue Box', price: 20, image: 'Tissue Box 20€.jpg' }
    ]
  },
  {
    id: 'casa-cozinha',
    name: 'Casa – Cozinha',
    folder: 'casa decoração/cozinha',
    items: [
      { name: 'Core Base', price: 12.5, image: 'Core Base 12,50€.jpg' },
      { name: 'Cup Muse', price: 17, image: 'Cup Muse 17€.jpg' },
      { name: 'Cutlery Organizer', price: 25, image: 'Cutlery Organizer 25€.jpg' },
      { name: 'Element Kit Base', price: 50, image: 'Element Kit Base 50€.jpg' },
      { name: 'Sip Cover', price: 15, image: 'Sip Cover 15€.jpg' },
      { name: 'Urban Sip', price: 17, image: 'Urban Sip 17€.jpg' },
      { name: 'Warme Base', price: 8, image: 'Warme Base 8€.jpg' }
    ]
  },
  {
    id: 'casa-exterior-varanda',
    name: 'Casa – Exterior e Varanda',
    folder: 'casa decoração/Exterior_varanda',
    items: [
      { name: 'Chill Chair', price: 35, image: 'Chill Chair 35€.jpg' },
      { name: 'Seat Puffy', price: 20, image: 'Seat Puffy 20€.jpg' },
      { name: 'Sleep Mode', price: 75, image: 'Sleep Mode 75€.jpg' },
      { name: 'Sleep Mode 2', price: 0, image: 'Sleep Mode2.jpg' },
      { name: 'Summer Tail', price: 90, image: 'Summer Tail 90€.jpg' }
    ]
  },
  {
    id: 'casa-sala',
    name: 'Casa – Sala',
    folder: 'casa decoração/Sala',
    items: [
      { name: 'Clould Pillow', price: 35, image: 'Clould Pillow 35€.jpg' },
      { name: 'Serene Pillow', price: 35, image: 'Serene Pillow 35€.jpg' }
    ]
  },
  {
    id: 'conjuntos',
    name: 'Conjuntos',
    folder: 'Conjuntos',
    items: [
      { name: 'Candy Wave Set', price: 70, image: 'Candy Wave Set 70€.jpg' },
      { name: 'Color Muse Set', price: 60, image: 'Color Muse 60€.jpg' },
      { name: 'Lolipop Set', price: 70, image: 'Lolipop Set 70€.jpg' },
      { name: 'Ocean Set', price: 75, image: 'Ocean Set 75€.jpg' },
      { name: 'Summer Lounge Set', price: 50, image: 'Summer Lounge Set 50€.jpg' },
      { name: 'Sweet Set', price: 70, image: 'Sweet Set 70€.jpg' },
      { name: 'Zahara Set', price: 70, image: 'Zahara Set 70€.jpg' }
    ]
  },
  {
    id: 'luxury-crochet',
    name: 'Luxury Crochet Collection - Golden Aura',
    folder: 'Luxury Crochet Collection-Golden Aura Ceochet',
    items: [
      { name: 'Azure Lagoon Dress', price: 145, image: 'Azure Lagoon Dress 145€.jpg' },
      { name: 'Coral Frame Dress', price: 145, image: 'Coral Frame Dress 145€.jpg' },
      { name: 'Emerald Whisper Dress', price: 180, image: 'Emerald Whisper Dress 180€.jpg' },
      { name: 'Golden Aura White Dress', price: 145, image: 'Golden Aura  White Dress 145€.jpg' },
      { name: 'Golden Aura Dress', price: 145, image: 'Golden Aura Dress 145€.jpg' },
      { name: 'Golden Petal Top', price: 85, image: 'Golden Petal Top 85€.jpg' },
      { name: 'Golsden Aura White Dress Details', price: 145, image: 'Golsden Aura White Dress Details 145€.jpg' },
      { name: 'Islad Shade', price: 100, image: 'Islad Shade 100€.jpg' },
      { name: 'Noir Blosson Dress', price: 160, image: 'Noir Blosson Dress 160€.jpg' },
      { name: 'Petal Shy Top', price: 85, image: 'Petal Shy Top 85€.jpg' },
      { name: 'Riviera Top', price: 60, image: 'Riviera Top 60€.jpg' },
      { name: 'Royal Weave Top', price: 75, image: 'Royal Weave Top 75€.jpg' },
      { name: 'Seafoam Set', price: 160, image: 'Seafoam Set 160€.jpg' },
      { name: 'Summer Bliss Top', price: 70, image: 'Summer Bliss Top 70€.jpg' },
      { name: 'The Artison Glow Dress', price: 180, image: 'The Artison Glow Dress 180€.jpg' },
      { name: 'Tropical Muse Top', price: 60, image: 'Tropical Muse Top 60€.jpg' },
      { name: 'Wildflower Dress', price: 180, image: 'Wildflower Dress 180€.jpg' }
    ]
  },
  {
    id: 'malas',
    name: 'Malas',
    folder: 'malas',
    items: [
      { name: 'Cala Mini', price: 20, image: 'Cala Mini 20€.jpg' },
      { name: 'Isla Carry', price: 45, image: 'Isla carry 45€.jpg' },
      { name: 'Palma Mini', price: 20, image: 'Palma Mini 20€.jpg' }
    ]
  },
  {
    id: 'organizadores-croche',
    name: 'Organizadores de Croché',
    folder: 'Organizadores de Croché',
    items: [
      { name: 'Artisan Roll', price: 25, image: 'Artisan Roll 25€.jpg' },
      { name: 'Maker Roll', price: 35, image: 'Maker Roll 35€.jpg' },
      { name: 'Studio Roll', price: 15, image: 'Studio Roll 15€.jpg' }
    ]
  },
  {
    id: 'sweats',
    name: 'Sweats',
    folder: 'Sweats',
    items: [
      { name: 'After Hours', price: 30, image: 'After Hours 30€.jpg' },
      { name: 'Emerald Ease', price: 17, image: 'Emerald Ease 17€.jpg' },
      { name: 'Ocean Depth', price: 15, image: 'Ocean Depth15€.jpg' },
      { name: 'Off Duty', price: 25, image: 'Off Duty 25€.jpg' },
      { name: 'Olive Form', price: 55, image: 'Olive Form 55€.jpg' },
      { name: 'Soft Power', price: 55, image: 'Soft Power 55€.jpg' },
      { name: 'Sun Color', price: 50, image: 'Sun Color 50€.jpg' },
      { name: 'Urban Muse', price: 50, image: 'Urban Muse 50€.jpg' }
    ]
  },
  {
    id: 'telemovel-fones',
    name: 'Telemóvel & Fones',
    folder: 'Telemovel & Fones',
    items: [
      { name: 'AirWrap', price: 12, image: 'AirWrap 12€.jpg' },
      { name: 'Core Sound', price: 7, image: 'Core Sound 7€.jpg' },
      { name: 'Daily Case', price: 12, image: 'Daily Case 12€.jpg' },
      { name: 'Form Cover', price: 12, image: 'Form Cover 12€.jpg' },
      { name: 'Layer Case', price: 25, image: 'Layer Case 25€.jpg' },
      { name: 'Mobile Wrap', price: 12, image: 'Mobile Wrap 12€.jpg' },
      { name: 'Protect Muse', price: 12, image: 'Protect Muse  12€.jpg' },
      { name: 'Pure Sheild', price: 12, image: 'Pure Sheild 12€.jpg' },
      { name: 'Touch Case', price: 15, image: 'Touch Case 15€.jpg' },
      { name: 'Wrap It', price: 10, image: 'Wrap It 10€.jpg' }
    ]
  },
  {
    id: 'tops',
    name: 'Tops',
    folder: 'tops',
    items: [
      { name: 'Colorwave Top', price: 35, image: 'Colorwave Top 35€.jpg' },
      { name: 'Cool State', price: 30, image: 'Cool State 30€.jpg' },
      { name: 'Glow Fade', price: 20, image: 'Glow Fade 20€.jpg' },
      { name: 'Safira Sun', price: 20, image: 'Safira Sun 20€.jpg' },
      { name: 'Sunlight Triangle', price: 30, image: 'Sunlight Triangle 30€.jpg' }
    ]
  },
  {
    id: 'tropical-crochet-brazil',
    name: 'Tropical Crochet (Brazil)',
    folder: 'Tropical Crochet (Brazil)',
    items: [
      { name: 'Bahia Breeze', price: 45, image: 'Bahia Breeze 45.jpg' },
      { name: 'Palm Paradise', price: 20, image: 'Palm Paradise 20€.jpg' },
      { name: 'Samba Sun', price: 25, image: 'Samba Sun 25€.jpg' },
      { name: 'Summer in Rio', price: 60, image: 'Summer in Rio 60€.jpg' },
      { name: 'Tropical Soul', price: 90, image: 'Tropical Soul 90€.jpg' }
    ]
  },
  {
    id: 'vestidos',
    name: 'Vestidos',
    folder: 'Vestidos',
    items: [
      { name: 'Bebel Dress', price: 65, image: 'Bebel dress 65€.jpg' },
      { name: 'Color Muse', price: 75, image: 'Color Muse 75€pg.jpeg' },
      { name: 'Honey Glow', price: 85, image: 'Honey Glow 85€.jpg' },
      { name: 'Papaya Club', price: 90, image: 'Papaya Club 90€.jpg' },
      { name: 'Sunset Flow', price: 95, image: 'Sunset Flow 95€.jpg' }
    ]
  },
  {
    id: 'crianca',
    name: 'Criança',
    folder: 'crianca',
    items: [
      { name: 'Coral Joy Dress', price: 35, image: 'Coral Joy Dress 35.jpg' },
      { name: 'Golden Sun Sweater', price: 40, image: 'Golden Sun Sweater 40.jpg' },
      { name: 'Happy Soul Sweater', price: 40, image: 'Happy Soul Sweater 40.jpg' },
      { name: 'Little Explore Dress', price: 30, image: 'Little Explore Dress 30.jpg' },
      { name: 'Little Shade Cap', price: 25, image: 'Little Shade Cap 25.jpg' },
      { name: 'Nini Bloom Top', price: 20, image: 'Nini Bloom Top 20.jpg' },
      { name: 'Ocean Breeze Sweater', price: 40, image: 'Ocean Breeze Sweater 40.jpg' },
      { name: 'Petal Set', price: 35, image: 'Petal Set 35.jpg' },
      { name: 'Stranberry Little Dress', price: 30, image: 'Stranberry Little Dress 30.jpg' },
      { name: 'Sunny Day Set', price: 35, image: 'Sunny Day Set 35.jpg' },
      { name: 'Sunshine Knit Sweater', price: 40, image: 'Sunshine Knit Sweater 40.jpg' },
      { name: 'Tiny Star Sweater', price: 40, image: 'Tiny Star Sweater 40.jpg' }
    ]
  },
  {
    id: 'homem-acessorios',
    name: 'Homem – Acessórios',
    folder: 'homem_artigos/Acesssórios',
    items: [
      { name: 'Obsidian Carry Bag', price: 30, image: 'Obsidian Carry Bag 30.jpg' },
      { name: 'Urban Style Bag', price: 25, image: 'Urban Style Bag 25.jpg' }
    ]
  },
  {
    id: 'homem-calcoes-calcas',
    name: 'Homem – Calções e Calças',
    folder: 'homem_artigos/Calções_Calças',
    items: [
      { name: 'Bronw Shorts Man', price: 50, image: 'Bronw Shorts Man 50.jpg' },
      { name: 'Nautical Pants', price: 80, image: 'Nautical Pants 80.jpg' },
      { name: 'Shadow Line Pants', price: 70, image: 'Shadow Line Pants 70.jpg' }
    ]
  },
  {
    id: 'homem-chapeus',
    name: 'Homem – Chapéus',
    folder: 'homem_artigos/Chapeus',
    items: [
      { name: 'Coastal Panama Hat', price: 20, image: 'Coastal Panama Hat 20.jpg' },
      { name: 'Sunset Fedora Hat', price: 20, image: 'Sunset Fedora Hat 20.jpg' }
    ]
  },
  {
    id: 'homem-sweaters',
    name: 'Homem – Sweaters',
    folder: 'homem_artigos/Sweaters',
    items: [
      { name: 'Cobalt Horizon Shirt', price: 55, image: 'Cobalt Horizon Shirt 55.jpg' },
      { name: 'Lunar Light', price: 55, image: 'Lunar Light 55.jpg' },
      { name: 'Midnight Shirt', price: 50, image: 'Midnight Shirt 50.jpg' },
      { name: 'Riviera Thread', price: 65, image: 'Riviera Thread 65.jpg' },
      { name: 'Sapphire Thread Shirt', price: 60, image: 'Sapphire Thread Shirt 60.jpg' },
      { name: 'TRopic Wave Sweater', price: 60, image: 'TRopic Wave Sweater 60.jpg' },
      { name: 'Urban Shadow', price: 50, image: 'Urban Shadow 50.jpg' }
    ]
  }
];
