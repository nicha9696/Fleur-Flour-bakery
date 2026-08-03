/* ================================================================
   FLEUR & FLOUR — main.js
   Self-contained. No imports. No dependencies.
   ================================================================ */

'use strict';

/* ================================================================
   PRODUCT DATA MODEL
   price is always a number (satang-free, in Thai Baht).
   category must exactly match one of the CATEGORY_MAP keys.
   stock = 0 means sold out.
================================================================ */

const PRODUCTS = [

 

  /* ── BREAD ── */
  {
    id: 1,
    category: 'Bread',
    image:"pics/Sourdough Miche.webp",
    name: 'Sourdough Miche',
    description: 'Heritage grain, 20-hour cold ferment. Crackling crust, open tangy crumb.',
    price: 150,
    unit: 'per loaf',
    stock: 12,
    featured: true,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },
  {
    id: 2,
    category: 'Bread',
    name: 'Baguette Tradition',
    description: 'Stone-deck baked with slow-fermented poolish. Thin crackling crust, chewy open crumb.',
    image: 'pics/BAGUETTETRADITION.jpeg',
    price: 150,
    unit: 'each',
    stock: 30,
    featured: false,
    bestseller: true,
    badge: '',
    badgeType: '',
  },
  {
    id: 3,
    category: 'Bread',
    name: 'Rye & Caraway',
    description: 'Dense, moist rye loaf with toasted caraway seeds. Earthy, complex, long-lasting.',
    image: 'pics/hq720.jpg',
    price: 190,
    unit: 'per loaf',
    stock: 8,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

   {
    id: 3,
    category: 'Bread',
    name: 'Sourdough Bread',
    description: 'Heritage grain, 20-hour cold ferment. Crackling crust, open tangy crumb.',
    image: 'pics/images (2).jpg',
    price: 190,
    unit: 'per loaf',
    stock: 8,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 29,
    category: 'Bread',
    name: 'bread slice',
    description: 'bread slice soft and fluffy.',
    image: 'pics/breadslice.jpg',
    price: 170,
    unit: 'per loaf',
    stock: 8,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 54,
    category: 'Bread',
    name: 'English Muffin',
    description: 'soft and fluffy English muffin.',
    image: 'pics/English Muffins.jpg',
    price: 60,
    unit: 'per piece',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 55,
    category: 'Bread',
    name: 'Bagel',
    description: 'soft and fluffy Bagel.',
    image: 'pics/Bagel.jpg',
    price: 60,
    unit: 'per piece',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 55,
    category: 'Bread',
    name: 'Whole Wheat Bread',
    description: 'soft and fluffy Whole Wheat Bread.',
    image: 'pics/whole weat bread.jpg',
    price: 150,
    unit: 'per loaf',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 56,
    category: 'Bread',
    name: 'Buttery Vegan Brioche',
    description: 'A delicious vegan brioche with a rich, buttery flavor.',
    image: 'pics/buttery-vegan-brioche-2.jpg',
    price: 170,
    unit: 'per loaf',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 57,
    category: 'Bread',
    name: 'Challah',
    description: 'A traditional braided bread with a sweet, slightly spiced flavor.',
    image: 'pics/Challah.jpg',
    price: 180,
    unit: 'per loaf',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 57,
    category: 'Bread',
    name: 'Challah Rolls',
    description: 'A traditional  braided bread rolls with a sweet, slightly spiced flavor.',
    image: 'pics/challah rolls2.jpg',
    price: 60,
    unit: 'per piece',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  
  {
    id: 57,
    category: 'Bread',
    name: 'broetchen',
    description: 'A traditional German bread roll.',
    image: 'pics/broetchen-perfekt-wie-vom-baecker.webp',
    price: 80,
    unit: 'per piece',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },

  {
    id: 58,
    category: 'Bread',
    name: 'Zopf',
    description: 'A traditional Swiss braided bread.',
    image: 'pics/Zopf_Poetic_Road_Final-scaled.webp',
    price: 140,
    unit: 'per loaf',
    stock: 110,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },



  /* ── PASTRIES ── */
  {
    id: 4,
    category: 'Pastries',
    name: 'Beurre Croissant',
    description: 'Classic French laminated dough, AOP butter, 27 golden layers.',
    image: 'pics/Beurre Croissant.png',
    price: 95,
    unit: 'each',
    stock: 24,
    featured: true,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },

{
    id: 31,
    category: 'Pastries',
    name: 'Almond Croissants',
    description: 'Flaky, buttery croissants filled with almond paste.',
    image: 'pics/almond-croissants-recipe.jpg',
    price: 80,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 31,
    category: 'Pastries',
    name: 'Macadamia Caramel Croissants',
    description: 'Macadamia nuts and caramel filling in a flaky, buttery croissant.',
    image: 'pics/croissant-macadamia-caramel-croissant.webp',
    price: 120,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 5,
    category: 'Pastries',
    name: 'Kouign-Amann',
    description: 'Breton butter cake. Deeply caramelised, layered, impossible to resist.',
    image: 'pics/KouignAmann_Feature.webp',
    price: 80,
    unit: 'each',
    stock: 10,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },
  {
    id: 6,
    category: 'Pastries',
    name: 'Pain au Chocolat',
    description: 'Two batons of Valrhona dark chocolate enclosed in perfectly laminated dough.',
    image: 'pics/Pain_au-Chocolat_grande.webp',
    price: 60,
    unit: 'each',
    stock: 18,
    featured: false,
    bestseller: true,
    badge: '',
    badgeType: '',
  },
  {
    id: 7,
    category: 'Pastries',
    name: 'Paris-Brest',
    description: 'Choux ring filled with pralinée mousseline and roasted hazelnuts.',
    image: 'pics/Paris-Brest519JBv2-696x557.jpg',
    price: 220,
    unit: 'per slice',
    stock: 6,
    featured: true,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },



  {
    id: 32,
    category: 'Pastries',
    name: 'Cinnamon Rolls',
    description: 'Spiced cinnamon rolls with a sweet glaze.',
    image: 'pics/Cinnamon-Rolls-sq.jpg',
    price: 120,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 53,
    category: 'Pastries',
    name: 'Brownie Chocolate',
    description: 'Delicious chocolate brownies with a rich, fudgy center.',
    image: 'pics/brownie-chocolat-recette-lilie-bakery.webp',
    price: 40,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 36,
    category: 'Pastries',
    name: 'Frust and Cream cheese danish',
    description: 'A delightful danish with a fruity filling and creamy cheese.',
    image: 'pics/Frust and Cream cheese.jpg',
    price: 70,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 47,
    category: 'Pastries',
    name: 'Frust and Cream cheese puff pastry',
    description: 'A delightful puff pastry with a fruity filling and creamy cheese.',
    image: 'pics/puff pastry fruit.jpg',
    price: 70,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

    {
    id: 47,
    category: 'Pastries',
    name: 'Frust and Cream cheese mini tarts',
    description: 'Delightful mini tarts with a fruity filling and creamy cheese.',
    image: 'pics/FRUIT-AND-CREAM-MINI-TARTS-e1631832964963.jpg',
    price: 70,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 52,
    category: 'Pastries',
    name: 'Vanilla funfetti Cupcakes',
    description: 'Vanilla funfetti cupcakes with a rich, fudgy center.',
    image: 'pics/Vanilla-Cupcakes-on-stand.webp',
    price: 60,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 48,
    category: 'Pastries',
    name: 'Vegan Chocolate Muffins',
    description: 'Delicious vegan chocolate muffins with a rich, fudgy center.',
    image: 'pics/vegan-chocolate-muffins-1.jpg',
    price: 60,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 49,
    category: 'Pastries',
    name: 'Strawberry Muffins',
    description: 'Delicious strawberry muffins with a rich, fudgy center.',
    image: 'pics/strawberry muffin23.jpg',
    price: 60,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 50,
    category: 'Pastries',
    name: 'Blueberry Muffins',
    description: 'Delicious blueberry muffins with a rich, fudgy center.',
    image: 'pics/KEY-IMAGE_Easy-Blueberry-Muffins-11-min-scaled.jpg',
    price: 60,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 51,
    category: 'Pastries',
    name: 'Vanilla Cupcakes with Vanilla Swiss Meringue Buttercream',
    description: 'Vanilla cupcakes with a light and airy vanilla Swiss meringue buttercream.',
    image: 'pics/Vanilla-Cupcakes-with-Vanilla-Swiss-Meringue-SQ.webp',
    price: 60,
    unit: 'per piece',
    stock: 100,
    featured: true,
    bestseller: false,
    
  },

  /* ── CAKES ── */
{
    id: 38,
    category: 'Cakes',
    name: 'Banana Cake',
    description: 'A delicious banana cake with a moist texture and sweet flavor.',
    image: 'pics/Banana-cake.jpg',
    price: 50,
    unit: 'per slice',
    stock: 9,
    featured: true,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

{
    id: 57,
    category: 'Cakes',
    name: 'Taiwanese Egg Cake',
    description: 'A delicious Taiwanese egg cake with a moist texture and sweet flavor, From Taiwan.',
    image: 'pics/egg cake.jpg',
    price: 290,
    unit: 'Whole cake',
    stock: 9,
    featured: true,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

  {
    id: 39,
    category: 'Cakes',
    name: 'Salted Caramel Cake',
    description: 'A rich and decadent Salted Caramel cake with a smooth, creamy filling.',
    image: 'pics/Alexs-Bakery-600x600.webp',
    price: 720,
    unit: 'Whole cake',
    stock: 15,
    featured: true,
    bestseller: false,
    
  },

  {
    id: 39,
    category: 'Cakes',
    name: 'Capuccino Cake',
    description: 'A delicious coffee-flavored cake with a rich, creamy filling.',
    image: 'pics/Coffee-Cake-Cappuccino-Frosting_730px-featured.webp',
    price: 730,
    unit: 'Whole cake',
    stock: 15,
    featured: true,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

  {
    id: 8,
    category: 'Cakes',
    name: 'Tarte au Citron',
    description: 'Sharp Meyer lemon curd, Italian meringue, pâte sucrée shell.',
    image: 'pics/regilait-recette-cheesecake-citron-meringue.webp',
    price: 195,
    unit: 'per slice',
    stock: 9,
    featured: true,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },
  {
    id: 9,
    category: 'Cakes',
    name: 'Gâteau Opéra',
    description: 'Almond sponge, coffee buttercream, chocolate ganache in perfect layers.',
    image: 'pics/gateau-opera.jpg',
    price: 180,
    unit: 'per slice',
    stock: 7,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },
  {
    id: 10,
    category: 'Cakes',
    name: 'Fraisier',
    description: 'Génoise, mousseline cream and whole fresh strawberries. Summer in every bite.',
    image: 'pics/fraisier-lilie-bakery.webp',
    price: 180,
    unit: 'per slice',
    stock: 0,
    featured: false,
    bestseller: false,
    badge: 'Sold Out',
    badgeType: 'sold-out',
  },

   {
    id: 11,
    category: 'Cakes',
    name: 'Vanilla funfetti cake',
    description: 'A delightful vanilla cake with colorful sprinkles.',
    image: 'pics/funfetti-cake-37.jpg',
    price: 170,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },
{
    id: 12,
    category: 'Cakes',
    name: 'Vanilla Strawberry Cake',
    description: 'A delicious vanilla cake layered with fresh strawberry slices.',
    image: 'pics/images (6).jpg',
    price: 170,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

   {
    id: 36,
    category: 'Cakes',
    name: 'Cream Drop Chocolate Cake',
    description: 'A rich and decadent chocolate cake with a creamy filling.',
    image: 'pics/cream-drop-chocolate-cake_1.WEBP',
    price: 700,
    unit: 'Whole cake',
    stock: 15,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

  {
    id: 21,
    category: 'Cakes',
    name: 'Vanilla Strawberry Cake',
    description: 'A delicious vanilla cake layered with fresh strawberry slices.',
    image: 'pics/748D9549-0EDA-4D37-A79A-51C828DA0383.webp',
    price: 170,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

   {
    id: 21,
    category: 'Cakes',
    name: 'mango coconut cake',
    description: 'A delicious tropical cake with fresh mango and coconut flavors.',
    image: 'pics/05-mango-coconut-3lb-0103-775x1024.webp',
    price: 190,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

  {
    id: 34,
    category: 'Cakes',
    name: 'Brown butter orange cardamon layar cake',
    description: 'A rich and aromatic cake with a hint of orange and cardamon.',
    image: 'pics/img_2635-753x1024.jpg',
    price: 720,
    unit: 'Whole cake',
    stock: 15,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

  
  {
    id: 35,
    category: 'Cakes',
    name: 'Coconut layer cake',
    description: 'A delicious tropical cake with fresh coconut flavors.',
    image: 'pics/COCONUT-CAKE.jpg',
    price: 700,
    unit: 'Whole cake',
    stock: 15,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

    {
    id: 37,
    category: 'Cakes',
    name: 'Mousse Chocolate Cake',
    description: 'A light and airy chocolate mousse cake homemade.',
    image: 'pics/chocolate-mousse-cake-DSC_4115-1600.jpg',
    price: 160,
    unit: 'per slice',
    stock: 15,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

  
    {
    id: 37,
    category: 'Cakes',
    name: 'Strawberry Chocolate Cake',
    description: 'Strawberry and chocolate layers in a delicious cake.',
    image: 'pics/strawberry-chocolate-cake-DSC_9202-1600.jpg',
    price: 160,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

   {
    id: 37,
    category: 'Cakes',
    name: 'Vegan Carrot Cake',
    description: 'A delicious vegan cake made with fresh carrots and spices.',
    image: 'pics/vegan-carrot-cake-1.jpg',
    price: 150,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

  {
    id: 45,
    category: 'Cakes',
    name: 'Fresh exotic fruit cake',
    description: 'A delicious cake made with a variety of fresh exotic fruits.',
    image: 'pics/fresh-fruit-cake.jpg',
    price: 710,
    unit: 'Whole cake',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },

   {
    id: 46,
    category: 'Cakes',
    name: 'Tiramisu Cake',
    description: 'A classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.',
    image: 'pics/tiramisu cake.jpg',
    price: 710,
    unit: 'Whole cake',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
    
    
  },



  /* ── COOKIES ── */
  {
    id: 11,
    category: 'Cookies',
    name: 'Butter cookie',
    description: 'Thick, crumbly Breton shortbread. Rich, buttery, lightly salted.',
    image: 'pics/3-ingredient-butter-cookies-2.jpg',
    price: 55,
    unit: 'each',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },
  {
    id: 12,
    category: 'Cookies',
    name: 'Classic Chocolate Chip',
    description: 'Brown butter almond cakes with crisp edges and a moist, fudgy centre.',
    image: 'pics/classic-chocolate-chip-cookies.jpg',
    price: 65,
    unit: 'each',
    stock: 25,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },
  {
    id: 13,
    category: 'Cookies',
    name: 'Marble Cookies',
    description: 'Delicious marble cookies with a swirl of chocolate and vanilla.',
    image: 'pics/Marble-Cookies-1.jpg',
    price: 75,
    unit: 'each',
    stock: 20,
    featured: false,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

  {
    id: 20,
    category: 'Cookies',
    name: 'big peanut butter monster cookies',
    description: 'Large, chewy cookies loaded with peanut butter and chocolate M&M.',
    image: 'pics/big-peanut-butter-monster-cookies.jpg',
    price: 55,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

{
    id: 23,
    category: 'Cookies',
    name: 'cookies strawberry', 
    description: 'Delicious strawberry cookies.',
    image: 'pics/cookies-strewberry1.jpg',
    price: 40,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

  {
    id: 23,
    category: 'Cookies',
    name: 'crumble blueberry cookies', 
    description: 'Delicious crumble blueberry cookies.',
    image: 'pics/crumble-blueberry.jpg',
    price: 40,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

  {
    id: 40,
    category: 'Cookies',
    name: 'cookies jam filled', 
    description: 'Delicious jam-filled cookies.',
    image: 'pics/cookies-strewberry2.jpg',
    price: 40,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
    
  },

  {
    id: 23,
    category: 'Cookies',
    name: 'Pistachio Cream Cookies', 
    description: 'Delicious pistachio cream cookies.',
    image: 'pics/pistachio-cream-cookies-DSC_3367-1600.jpg',
    price: 55,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
    badge: 'New',
    badgeType: 'new',
  },

  {
    id: 41,
    category: 'Cookies',
    name: 'White Macadamia Cookies', 
    description: 'Delicious white macadamia cookies.',
    image: 'pics/White-Macadamia.jpg',
    price: 60,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
   
  },

 {
    id: 42,
    category: 'Cookies',
    name: 'Dubai Chocolate Cookies', 
    description: 'Delicious Dubai chocolate cookies.',
    image: 'pics/dubai-chocolate-cookies.jpg',
    price: 60,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
   
  },

  
  {
    id: 40,
    category: 'Cookies',
    name: 'Biscoff Cookies', 
    description: 'Biscoff cookies with a rich, buttery flavor.',
    image: 'pics/IMG_8708-728x1092.webp',
    price: 55,
    unit: 'each',
    stock: 100,
    featured: false,
    bestseller: false,
   
  },


  /* ── DRINKS ── */
  {
    id: 14,
    category: 'Drinks',
    name: 'Café Viennois',
    description: 'Double espresso topped with lightly whipped cream. Viennese style.',
    image: 'pics/coffee1.jpg',
    price: 90,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: false,
    badge: '',
    badgeType: '',
  },
  {
    id: 15,
    category: 'Drinks',
    name: 'Chocolat Chaud',
    description: 'Valrhona 70% melted into steamed whole milk. Rich and deeply chocolatey.',
    image: 'pics/15836439929_dae1ede7b2_b.webp',
    price: 80,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },

  {
    id: 25,
    category: 'Drinks',
    name: 'biscoff cheesecake cups',
    description: 'biscoff cheesecake cups smooth and creamy.',
    image: 'pics/No-bake-Biscoff-cheesecake-cups.jpg',
    price: 90,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },

   {
    id: 27,
    category: 'Drinks',
    name: 'Iced Brown Sugar Latte with Shaken Espresso',
    description: 'Iced brown sugar latte with shaken espresso.',
    image: 'pics/Iced-Brown-Sugar-Latte-with-Shaken-Espresso-1.jpg',
    price: 90,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    
  },

{
    id: 43,
    category: 'Drinks',
    name: 'Thai tea cha yen',
    description: 'Ice Thai tea .',
    image: 'pics/thai-tea-cha-yen.webp',
    price: 60,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },

{
    id: 43,
    category: 'Drinks',
    name: 'Ice matcha latte',
    description: 'Ice matcha latte.',
    image: 'pics/iced-matcha-latte.jpg',
    price: 60,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
   
  },

  {
    id: 44,
    category: 'Drinks',
    name: 'Double Iced Chocolate ',
    description: 'Rich and creamy double iced chocolate.',
    image: 'pics/iced-mocha-1.jpg',
    price: 100,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
   
  },

  {
    id: 44,
    category: 'Drinks',
    name: 'Chocolate Milkshake',
    description: 'Rich and creamy chocolate milkshake.',
    image: 'pics/Chocolate-Milkshake.jpg',
    price: 120,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },

{
    id: 44,
    category: 'Drinks',
    name: 'Strawberry Milkshake',
    description: 'Rich and creamy strawberry milkshake.',
    image: 'pics/Strawberry-milkshake3.jpg',
    price: 120,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },

  {
    id: 44,
    category: 'Drinks',
    name: 'Vanilla Milkshake',
    description: 'Rich and creamy vanilla milkshake.',
    image: 'pics/Vanilla-Milkshake.jpg',
    price: 120,
    unit: 'per cup',
    stock: 99,
    featured: false,
    bestseller: true,
    badge: 'Bestseller',
    badgeType: '',
  },


/* ── Pie ── */
{
    id: 18, // (เปลี่ยนเลขไอดีตามลำดับของคุณ)
    category: 'Pie',
    name: 'Apple Pie',
    description: 'Classic homemade apple pie with cinnamon and butter crust.',
    image: 'pics/Apple_Pie_003.jpg',
    price: 170,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    badgeType: 'new',
},
{
    id: 19, // (เปลี่ยนเลขไอดีตามลำดับของคุณ)
    category: 'Pie',
    name: 'Chocolate cream pie',
    description: 'Classic homemade Chocolate creampie.',
    image: 'pics/AR-chocolate-cream-pie.jpg',
    price: 180,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    badgeType: 'new',
},

{
    id: 30, // (เปลี่ยนเลขไอดีตามลำดับของคุณ)
    category: 'Pie',
    name: 'strawberry baked pie ',
    description: 'fresh strawberry baked pie.',
    image: 'pics/strawberry-pies.jpg',
    price: 170,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    badgeType: 'new',
},

{
    id: 52, 
    category: 'Pie',
    name: 'strawberry pie baked',
    description: 'fresh strawberry pie .',
    image: 'pics/strawberry swirl cheesecake bake.jpg',
    price: 170,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    
},


{
    id: 27, 
    category: 'Pie',
    name: 'pumpkin pie',
    description: 'A delicious seasonal pumpkin pie with a graham cracker crust.',
    image: 'pics/pumpkin-pie-from-scratch-1.jpg',
    price: 160,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    badgeType: 'new',
},

{
    id: 27,
    category: 'Pie',
    name: 'Blueberry Cheesecake',
    description: 'A delicious blueberry cheesecake with a graham cracker crust.',
    image: 'pics/Blueberry-Cheesecake.webp',
    price: 180,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: 'pie',
    badgeType: 'new',
    
    
  },


{
    id: 24, // (เปลี่ยนเลขไอดีตามลำดับของคุณ)
    category: 'Pie',
    name: 'cheesecake pie',
    description: 'Classic homemade cheesecake pie.',
    image: 'pics/cheesecake-hero-shot.jpg',
    price: 180,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    badgeType: 'new',
},

{
    id: 58,
    category: 'Pie',
    name: 'Apple Crisp Cheesecake',
    description: 'A delicious apple crisp cheesecake with a graham cracker crust.',
    image: 'pics/Apple-Crisp-Cheesecake.jpg',
    price: 180,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: 'pie',
    badgeType: 'new',
    
    
  },

 {
    id: 25,
    category: 'Pie',
    name: 'biscoff cheesecake',
    description: 'A delicious cheesecake with a biscoff cookie crust.',
    image: 'pics/biscoff-cheesecake1.jpg',
    price: 190,
    unit: 'per slice',
    stock: 40,
    featured: false,
    bestseller: false,
    badge: 'pie',
    badgeType: '',
    
    
  },

  
 {
    id: 59, 
    category: 'Pie',
    name: 'Oreo cheesecake',
    description: 'A delicious oreo cheesecake with a graham cracker crust.',
    image: 'pics/oreo-cheesecake.jpg',
    price: 160,
    unit: 'per piece',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Pie',
    badgeType: 'new',
},

  



  /* ── SEASONAL ── */
  {
    id: 16,
    category: 'Seasonal',
    name: 'Galette des Rois',
    description: 'Puff pastry filled with almond frangipane. Traditional January king cake.',
    image: 'pics/pie12.jpg',
    price: 200,
    unit: 'per slice',
    stock: 4,
    featured: false,
    bestseller: false,
    badge: 'Seasonal',
    badgeType: 'new',
  },
  {
    id: 17,
    category: 'Seasonal',
    name: 'Bûche de Noël',
    description: 'Yule log: vanilla génoise, chestnut cream, dark chocolate bark.',
    image: 'pics/buche-de-noel-au-chocolat-14-scaled.jpg',
    price: 190,
    unit: 'per slice',
    stock: 5,
    featured: false,
    bestseller: false,
    badge: 'Seasonal',
    badgeType: 'new',
  },

  {
    id: 22,
    category: 'Seasonal',
    name: 'cookies chrismas',
    description: 'Delicious gift Christmas cookies.',
    image: 'pics/cookies-chrismas.jpg',
    price: 350,
    unit: 'box',
    stock: 100,
    featured: false,
    bestseller: false,
    badge: 'Seasonal',
    badgeType: 'new',
  },

{
    id: 33,
    category: 'Seasonal',
    name: 'Makaron Box',
    description: 'A delightful box of artisanal macarons.',
    image: 'pics/makaron.jpg',
    price: 520,
    unit: 'box',
    stock: 100,
    featured: false,
    bestseller: false,
    badge: 'Seasonal',
    badgeType: 'new',
  },


];

function renderProducts(category){

    let filtered;

    if(category==="All"){

        filtered=PRODUCTS;

    }else if(category==="Featured"){

        filtered=PRODUCTS.filter(product=>product.featured);

    }else{

        filtered=PRODUCTS.filter(product=>product.category===category);

    }

}




/* ── Category master list — single source of truth ── */
const CATEGORY_MAP = {
  All:      { icon: '🌿' },
  Bread:    { icon: '🍞' },
  Pastries: { icon: '🥐' },
  Cakes:    { icon: '🎂' },
  Cookies:  { icon: '🍪' },
  Pie:      { icon: '🥧' },
  Drinks:   { icon: '☕' },
  Seasonal: { icon: '⭐' },
};

/* Derived — counts are always live from PRODUCTS, never hardcoded */
const CATEGORIES = Object.entries(CATEGORY_MAP).map(([name, meta]) => ({
  name,
  icon: meta.icon,
  count: name === 'All'
    ? PRODUCTS.length
    : PRODUCTS.filter(p => p.category === name).length,
}));

const REVIEWS = [
  {
    name: 'Sophie L.', initials: 'SL', verified: true,
    rating: 5, date: 'June 2026',
    text: "The sourdough miche changed everything I thought I knew about bread. The crust shatters, the crumb is open and chewy — I've stopped buying from anywhere else.",
  },
  {
    name: 'Thomas R.', initials: 'TR', verified: true,
    rating: 5, date: 'May 2026',
    text: "The croissant here is the standard all others should be measured against. 27 layers you can actually see and taste. Worth every baht.",
  },
  {
    name: 'Amélie D.', initials: 'AD', verified: true,
    rating: 5, date: 'July 2026',
    text: "I'm French, and I say this with full weight: this is the best tarte au citron I have had outside of Paris. The balance of sharp and sweet is exactly right.",
  },
  {
    name: 'Marcus W.', initials: 'MW', verified: true,
    rating: 5, date: 'June 2026',
    text: "Ordered the Paris-Brest for a birthday. My entire family was speechless. The pralinée is intensely good. We will be regulars.",
  },
  {
    name: 'Nathalie P.', initials: 'NP', verified: true,
    rating: 4, date: 'May 2026',
    text: "The kouign-amann is dangerously good. Caramelised on the outside, impossibly buttery inside. I've eaten an embarrassing number of these.",
  },
];

const GALLERY_IMGS = [
  { src: 'pics/46cc454d9c2e34a1ee3dc5b0155ccebc.jpg', alt: 'Scoring sourdough before the oven' },
  { src: 'pics/baker-shaping-dough-stockcake.jpg', alt: 'Freshly baked croissants on parchment' },
  { src: 'pics/images (4).jpg', alt: 'Golden butter croissants' },
  { src: 'pics/images (5).jpg', alt: 'Baker at work' },
  { src: 'pics/images (6).jpg', alt: 'Bread loaves on a rack' },
  { src: 'pics/748D9549-0EDA-4D37-A79A-51C828DA0383.webp', alt: 'Kouign-Amann caramelised' },
];

/* ================================================================
   PRICING CONFIG
   All values used for cart summary calculation.
   Ready to be loaded from API response in future.
================================================================ */
const PRICING_CONFIG = {
  TAX_RATE:            0.07,   /* 7% VAT */
  SHIPPING_FLAT:       60,     /* ฿60 flat shipping */
  FREE_SHIPPING_ABOVE: 800,    /* Free shipping over ฿800 subtotal */
  DISCOUNT_CODES: {
    FIRSTBATCH: 0.10,  /* 10% off */
    FLEUR15:    0.15,  /* 15% off */
    FLOUR20:    0.20,  /* 20% off */
  },
};

/* ── Format a number as Thai Baht ── */
const fmt = n => `฿\u00A0${n.toLocaleString('en-US', { minimumFractionDigits: 0 })}`;

/* ================================================================
   APPLICATION STATE
================================================================ */

let cart            = [];
let wishlist        = [];
let activeCategory  = 'All';
let searchQuery     = '';
let appliedCoupon   = null;   /* { code, rate } | null */
let reviewPage      = 0;
let lightboxIndex   = 0;
let cartDrawerOpen  = false;

/* ── DOM helpers ── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ================================================================
   BOOT
================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  loadPersisted();
  renderCategories();
  renderFeatured();
  renderBestsellers();
  renderReviews();
  renderGallery();
  initNav();
  initAnnouncement();
  initMarquee();
  initScrollReveal();
  initLightbox();
  initNewsletter();
  initContactForm();
  initScrollSpy();
  initHeroImage();
  initSearch();
  initCartDrawer();
  renderCartDrawer();
});

/* ================================================================
   PERSISTENCE  (localStorage)
================================================================ */

const LS = {
  
  CART: 'ff_cart',
  COUPON: 'ff_coupon',
  WISHLIST: 'ff_wishlist',
  SUB: 'ff_subscribed',
};

function loadPersisted() {
  try {
    cart     = JSON.parse(localStorage.getItem(LS.CART)    || '[]');
    wishlist = JSON.parse(localStorage.getItem(LS.WISHLIST) || '[]');
    const savedCoupon = localStorage.getItem(LS.COUPON);
    appliedCoupon = savedCoupon ? JSON.parse(savedCoupon) : null;
  } catch { cart = []; wishlist = []; appliedCoupon = null; }
  updateCartBadge();
}
console.log(cart);
cart.forEach(item => {

console.log(item.name);

console.log(item.price);

console.log(item.qty);

});
function persistCart()     { localStorage.setItem(LS.CART,     JSON.stringify(cart)); }
function persistWishlist() { localStorage.setItem(LS.WISHLIST, JSON.stringify(wishlist)); }
function persistCoupon()   {
  if (appliedCoupon) localStorage.setItem(LS.COUPON, JSON.stringify(appliedCoupon));
  else localStorage.removeItem(LS.COUPON);
}

/* ================================================================
   CART ENGINE
================================================================ */

/**
 * Add a product to the cart, or increment its quantity.
 * @param {object} product - A product from PRODUCTS[]
 * @param {number} [qty=1]
 */
function cartAdd(product, qty = 1) {
  if (product.stock === 0) { showToast('⚠️ This item is sold out', true); return; }
  const item = cart.find(i => i.id === product.id);
  if (item) {
    const newQty = item.qty + qty;
    if (newQty > product.stock) {
      showToast(`⚠️ Only ${product.stock} in stock`, true);
      return;
    }
    item.qty = newQty;
  } else {
    console.log("=== Product Added ===");
console.log(product);
console.log("price =", product.price);
console.log("typeof =", typeof product.price);
    cart.push({
      id:       product.id,
      category: product.category,
      name:     product.name,
      image:    product.image,
      price:    product.price,
      unit:     product.unit,
      stock:    product.stock,
      qty,
    });
  }
  persistCart();
  updateCartBadge();
  renderCartDrawer();
  showToast(`🧺 ${product.name} added to basket`);
}

/**
 * Remove an item from the cart entirely.
 * @param {number} id - product id
 */
function cartRemove(id) {
  cart = cart.filter(i => i.id !== id);
  persistCart();
  updateCartBadge();
  renderCartDrawer();
}

/**
 * Set the quantity of a cart item. Removes if qty reaches 0.
 * @param {number} id
 * @param {number} qty
 */
function cartSetQty(id, qty) {
  if (qty <= 0) { cartRemove(id); return; }
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (qty > item.stock) { showToast(`⚠️ Only ${item.stock} in stock`, true); return; }
  item.qty = qty;
  persistCart();
  updateCartBadge();
  renderCartDrawer();
}

/** Increment qty by 1 */
function cartIncrement(id) {
  const item = cart.find(i => i.id === id);
  if (item) cartSetQty(id, item.qty + 1);
}

/** Decrement qty by 1 (removes at 0) */
function cartDecrement(id) {
  const item = cart.find(i => i.id === id);
  if (item) cartSetQty(id, item.qty - 1);
}

/** Clear every item from the cart and remove any applied coupon */
function cartEmpty() {
  cart = [];
  appliedCoupon = null;
  persistCart();
  persistCoupon();
  updateCartBadge();
  renderCartDrawer();
  showToast('🗑️ Cart cleared');
}

/* ── Cart Summary ─────────────────────────────────────────────── */

/**
 * Calculate subtotal, discount, shipping, tax and grand total.
 * All values are numbers (Thai Baht). Ready for API handoff.
 * @returns {{ subtotal, discountAmount, discountRate, shipping, taxBase, tax, total, itemCount }}
 */

 function cartSummary() {

  const subtotal = cart.reduce((sum, item) => {

    const price = Number(item.price) || 0;
    const qty   = Number(item.qty) || 0;

    return sum + (price * qty);

  }, 0);

  const itemCount = cart.reduce((sum, item) => {

    return sum + (Number(item.qty) || 0);

  }, 0);

  const discountRate = appliedCoupon?.rate || 0;

  const discountAmount = Math.round(subtotal * discountRate);

  const afterDiscount = subtotal - discountAmount;

  const shipping =
      subtotal === 0
      ? 0
      : afterDiscount >= PRICING_CONFIG.FREE_SHIPPING_ABOVE
          ? 0
          : PRICING_CONFIG.SHIPPING_FLAT;

  const taxBase = afterDiscount + shipping;

  const tax = Math.round(taxBase * PRICING_CONFIG.TAX_RATE);

  const total = taxBase + tax;

  return {
      subtotal,
      discountAmount,
      discountRate,
      shipping,
      taxBase,
      tax,
      total,
      itemCount
  };

}



/* ── API-ready payload builder ── */
/**
 * Build an order payload ready to POST to a Python/FastAPI backend.
 * Call this at checkout time.
 * @param {{ name, email, phone, address, notes }} customerInfo
 * @returns {object}
 */
function buildOrderPayload(customerInfo) {
  const summary = cartSummary(); console.log(cart);
console.table(cart);
  return {
    customer: customerInfo,
    items: cart.map(i => ({
      product_id:  i.id,
      product_name: i.name,
      category:    i.category,
      unit_price:  i.price,
      quantity:    i.qty,
      line_total:  i.price * i.qty,
    })),
    pricing: {
      subtotal:        summary.subtotal,
      coupon_code:     appliedCoupon?.code ?? null,
      discount_rate:   summary.discountRate,
      discount_amount: summary.discountAmount,
      shipping:        summary.shipping,
      tax_rate:        PRICING_CONFIG.TAX_RATE,
      tax:             summary.tax,
      total:           summary.total,
    },
    meta: {
      placed_at:    new Date().toISOString(),
      channel:      'web',
    },
  };
}

/* ── Coupon ── */
function applyCoupon(code) {
  const rate = PRICING_CONFIG.DISCOUNT_CODES[code.toUpperCase()];
  if (!rate) return { ok: false, msg: 'Invalid coupon code.' };
  if (appliedCoupon?.code === code.toUpperCase()) return { ok: false, msg: 'Already applied.' };
  appliedCoupon = { code: code.toUpperCase(), rate };
  persistCoupon();
  renderCartDrawer();
  return { ok: true, msg: `${Math.round(rate * 100)}% discount applied!` };
}

function removeCoupon() {
  appliedCoupon = null;
  persistCoupon();
  renderCartDrawer();
}

/* ================================================================
   CART BADGE
================================================================ */

function updateCartBadge() {
  const { itemCount } = cartSummary();
  const badge = $('#cart-badge');
  if (!badge) return;
  badge.textContent = itemCount;
  badge.classList.toggle('visible', itemCount > 0);
}

/* ================================================================
   CART DRAWER — render
================================================================ */

function renderCartDrawer() {
  const body    = $('#cart-drawer-body');
  const footer  = $('#cart-drawer-footer');
  if (!body || !footer) return;

  const summary = cartSummary();
console.table(cart);
  /* ── Items ── */
  if (!cart.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p class="cart-empty-title">Your basket is empty</p>
        <p class="cart-empty-sub">Add something from the menu above.</p>
        <button class="btn btn-outline cart-empty-cta" onclick="closeCartDrawer()">
          Browse Menu
        </button>
      </div>`;
  } else {
    body.innerHTML = cart.map(item => `
      <div class="cart-item" data-item-id="${item.id}">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy"/>
        <div class="cart-item-info">
          <div class="cart-item-cat">${item.category}</div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${fmt(item.price)} <span>${item.unit}</span></div>
        </div>
        <div class="cart-item-controls">
          <div class="cart-qty">
            <button class="cart-qty-btn" data-action="dec" data-id="${item.id}"
                    aria-label="Decrease quantity" ${item.qty <= 1 ? 'disabled' : ''}>−</button>
            <span class="cart-qty-val">${item.qty}</span>
            <button class="cart-qty-btn" data-action="inc" data-id="${item.id}"
                    aria-label="Increase quantity" ${item.qty >= item.stock ? 'disabled' : ''}>+</button>
          </div>
          <div class="cart-item-subtotal">${fmt(item.price * item.qty)}</div>
          <button class="cart-remove-btn" data-id="${item.id}" aria-label="Remove ${item.name}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    `).join('');

    /* Bind quantity / remove buttons */
    $$('.cart-qty-btn', body).forEach(btn => {
      btn.addEventListener('click', () => {
        const id  = parseInt(btn.dataset.id);
        const act = btn.dataset.action;
        if (act === 'inc') cartIncrement(id);
        else               cartDecrement(id);
      });
    });
    $$('.cart-remove-btn', body).forEach(btn => {
      btn.addEventListener('click', () => cartRemove(parseInt(btn.dataset.id)));
    });
  }

  /* ── Footer / summary ── */
  const hasCoupon = !!appliedCoupon;

  footer.innerHTML = `
    <div class="cart-coupon-wrap">
      ${hasCoupon
        ? `<div class="coupon-applied">
             <span>✓ <strong>${appliedCoupon.code}</strong> — ${Math.round(appliedCoupon.rate * 100)}% off</span>
             <button class="coupon-remove" id="coupon-remove">Remove</button>
           </div>`
        : `<form class="coupon-form" id="coupon-form" novalidate>
             <input class="coupon-input" id="coupon-input" type="text"
                    placeholder="Coupon code" aria-label="Coupon code" autocomplete="off"/>
             <button class="coupon-apply" type="submit">Apply</button>
           </form>
           <p class="coupon-hint">Try: FIRSTBATCH · FLEUR15 · FLOUR20</p>`
      }
    </div>

    <div class="cart-summary-lines">
      <div class="cart-summary-row">
        <span>Subtotal (${summary.itemCount} item${summary.itemCount !== 1 ? 's' : ''})</span>
        <span>${fmt(summary.subtotal)}</span>
      </div>
      ${summary.discountAmount > 0 ? `
      <div class="cart-summary-row discount">
        <span>Discount (${Math.round(summary.discountRate * 100)}%)</span>
        <span>−${fmt(summary.discountAmount)}</span>
      </div>` : ''}
      <div class="cart-summary-row">
        <span>Shipping</span>
        <span>${summary.shipping === 0 ? '<em>Free</em>' : fmt(summary.shipping)}</span>
      </div>
      <div class="cart-summary-row tax">
        <span>VAT (7%)</span>
        <span>${fmt(summary.tax)}</span>
      </div>
      <div class="cart-summary-row total">
        <span>Total</span>
        <span>${fmt(summary.total)}</span>
      </div>
    </div>

    ${summary.shipping > 0 ? `
    <p class="cart-free-shipping-note">
      Add ${fmt(PRICING_CONFIG.FREE_SHIPPING_ABOVE - summary.subtotal + summary.discountAmount)} more for free delivery
    </p>` : summary.subtotal > 0 ? `
    <p class="cart-free-shipping-note success">✓ You qualify for free delivery!</p>` : ''}

    <button class="btn btn-primary cart-checkout-btn" ${!cart.length ? 'disabled' : ''}
            id="cart-checkout-btn">
      Proceed to Checkout
    </button>
    ${cart.length ? `
    <button class="cart-clear-btn" id="cart-clear-btn">Clear cart</button>` : ''}
  `;

  /* Footer event bindings */
  $('#coupon-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const code = ($('#coupon-input')?.value || '').trim();
    if (!code) return;
    const result = applyCoupon(code);
    showToast(result.ok ? `🎉 ${result.msg}` : `⚠️ ${result.msg}`, !result.ok);
  });

  $('#coupon-remove')?.addEventListener('click', () => {
    removeCoupon();
    showToast('Coupon removed');
  });

  $('#cart-clear-btn')?.addEventListener('click', () => {
    if (confirm('Remove all items from your basket?')) cartEmpty();
  });

  /* Checkout — builds payload ready for backend */
  $('#cart-checkout-btn')?.addEventListener('click', () => {

    const payload = buildOrderPayload({
        name: '',
        email: '',
        phone: '',
        address: '',
        notes: ''
    });

    console.info('[Fleur & Flour] Order payload ready for API:', payload);

    localStorage.setItem("checkoutPayload", JSON.stringify(payload));

    window.location.href = "Html/Checkout.html";

});
}

/* ================================================================
   CART DRAWER — open / close
================================================================ */

function initCartDrawer() {
  const overlay = $('#cart-overlay');
  const closeBtn = $('#cart-drawer-close');

  overlay?.addEventListener('click', closeCartDrawer);
  closeBtn?.addEventListener('click', closeCartDrawer);

  /* Cart badge / existing cart button opens drawer */
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-cart]')) openCartDrawer();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && cartDrawerOpen) closeCartDrawer();
  });
}

function openCartDrawer() {
  cartDrawerOpen = true;
  $('#cart-drawer')?.classList.add('open');
  $('#cart-overlay')?.classList.add('open');
  document.body.classList.add('no-scroll');
  renderCartDrawer();
}

function closeCartDrawer() {
  cartDrawerOpen = false;
  $('#cart-drawer')?.classList.remove('open');
  $('#cart-overlay')?.classList.remove('open');
  document.body.classList.remove('no-scroll');
}

/* ================================================================
   ANNOUNCEMENT BAR
================================================================ */

function initAnnouncement() {
  const bar = $('#announcement-bar');
  const btn = bar?.querySelector('.close-bar');
  if (!btn) return;
  btn.addEventListener('click', () => bar.classList.add('hidden'));
}

/* ================================================================
   NAVBAR
================================================================ */

function initNav() {

    const navbar = $('#navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        }, { passive: true });
    }

}


function initScrollSpy() {
  const sections = $$('section[id]');
  const links    = $$('.nav-link[href^="#"]');
  if (!sections.length || !links.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => obs.observe(s));
}

/* ================================================================
   SEARCH
================================================================ */

function initSearch() {
  const input    = $('#search-input');
  const clearBtn = $('#search-clear');
  if (!input) return;

  const sync = () => {
    if (clearBtn) clearBtn.style.display = input.value ? 'flex' : 'none';
  };

  let debounceId;
  input.addEventListener('input', () => {
    sync();
    clearTimeout(debounceId);
    debounceId = setTimeout(() => {
      searchQuery = input.value.trim().toLowerCase();
      renderFeatured();
    }, 250);
  });

  /* Clear on Escape or clear button */
  const clearSearch = () => {
    input.value = '';
    searchQuery = '';
    sync();
    renderFeatured();
    input.focus();
  };

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { clearSearch(); input.blur(); }
  });

  clearBtn?.addEventListener('click', clearSearch);
}

/* ── filter + search applied together ── */
function getFilteredProducts(){

    let items = PRODUCTS;

    if(activeCategory==="Featured"){

        items=items.filter(p=>p.featured);

    }

    else if(activeCategory!=="All"){

        items=items.filter(p=>p.category===activeCategory);

    }

    return items;

}

/* ================================================================
   HERO
================================================================ */

function initHeroImage() {
  const img = $('#hero-img');
  if (!img) return;
  if (img.complete) { img.classList.add('loaded'); return; }
  img.addEventListener('load', () => img.classList.add('loaded'));
}

/* ================================================================
   MARQUEE
================================================================ */

function initMarquee() {
  const track = $('#marquee-track');
  if (!track) return;
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
}

/* ================================================================
   CATEGORIES
================================================================ */

function renderCategories() {
  const grid = $('#categories-grid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="cat-card reveal${cat.name === activeCategory ? ' active' : ''}"
         data-cat="${cat.name}" role="button" tabindex="0"
         aria-label="Filter by ${cat.name} (${cat.count} items)">
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} items</div>
    </div>
  `).join('');

  $$('.cat-card', grid).forEach(card => {
    const activate = () => {
      activeCategory = card.dataset.cat;
      $$('.cat-card', grid).forEach(c =>
        c.classList.toggle('active', c.dataset.cat === activeCategory));
      renderFeatured();
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') activate(); });
  });

  initScrollReveal();
}

/* ================================================================
   FEATURED PRODUCTS (filter + search aware)
================================================================ */

function renderFeatured() {
  const grid = $('#featured-grid');
  if (!grid) return;

 let items = getFilteredProducts();

if (!searchQuery) {

    if (activeCategory === "Featured") {
        items = items.filter(p => p.featured);
    }

}

  if (!items.length) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column:1/-1; text-align:center; padding:3rem 1rem; color:var(--muted)">
        <div style="font-size:2.5rem; margin-bottom:1rem">🔍</div>
        <p style="font-size:1.1rem; font-family:var(--font-display)">No products found</p>
        <p style="font-size:0.875rem; margin-top:0.5rem">Try a different search or category</p>
        <button class="btn btn-outline" style="margin-top:1.5rem"
                onclick="clearFilters()">Clear filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = items.map((p, i) => `
    <article class="product-card reveal reveal-delay-${(i % 3) + 1}" data-product-id="${p.id}">
      <div class="product-card-img-wrap">
        <img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="product-card-badge ${p.badgeType}">${p.badge}</span>` : ''}
        <button class="product-card-wish ${isWishlisted(p.id) ? 'active' : ''}"
                aria-label="${isWishlisted(p.id) ? 'Remove from wishlist' : 'Save to wishlist'}"
                data-wish-id="${p.id}">
          <svg width="16" height="16" viewBox="0 0 24 24"
               fill="${isWishlisted(p.id) ? 'currentColor' : 'none'}"
               stroke="currentColor" stroke-width="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-card-body">
        <div class="product-card-cat">${p.category}</div>
        <h3 class="product-card-name">${p.name}</h3>
        <p class="product-card-desc">${p.description}</p>
        <div class="product-card-footer">
          <div class="product-price">
            <span class="product-price-value">${fmt(p.price)}</span>
            <span class="product-price-unit">${p.unit}</span>
          </div>
          ${p.stock === 0
            ? `<span class="product-sold-out">Sold out</span>`
            : `<button class="product-add-btn" data-add-id="${p.id}"
                       aria-label="Add ${p.name} to cart">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2">
                   <line x1="12" y1="5" x2="12" y2="19"/>
                   <line x1="5" y1="12" x2="19" y2="12"/>
                 </svg>
               </button>`
          }
        </div>
      </div>
    </article>
  `).join('');

  bindProductEvents(grid);
  initScrollReveal();
}

function clearFilters() {
  activeCategory = 'All';
  searchQuery    = '';
  const input = $('#search-input');
  if (input) input.value = '';
  $$('.cat-card').forEach(c => c.classList.toggle('active', c.dataset.cat === 'All'));
  renderFeatured();
}

function bindProductEvents(ctx) {
  $$('.product-add-btn', ctx).forEach(btn => {
    btn.addEventListener('click', () => {
      const id      = parseInt(btn.dataset.addId);
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;

      cartAdd(product);

      btn.classList.add('added');
      const orig = btn.innerHTML;
      btn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"/>
        </svg>`;
      setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = orig; }, 1800);
    });
  });

  $$('.product-card-wish', ctx).forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWishlist(parseInt(btn.dataset.wishId), btn);
    });
  });
}

/* ================================================================
   BESTSELLERS
================================================================ */

function renderBestsellers() {
  const featured = $('#bestseller-featured');
  const list     = $('#bestseller-list');
  if (!featured || !list) return;

  const best = PRODUCTS.filter(p => p.bestseller);
  if (!best.length) return;

  const top = best[0];
  featured.innerHTML = `
    <img src="${top.image}" alt="${top.name}" loading="lazy"/>
    <div class="bestsellers-featured-overlay">
      <div class="bestsellers-featured-label">★ Most popular</div>
      <div class="bestsellers-featured-name">${top.name}</div>
      <div class="bestsellers-featured-price">${fmt(top.price)}</div>
    </div>
  `;
  featured.addEventListener('click', () => cartAdd(top));

  list.innerHTML = best.slice(1).map((p, i) => `
    <div class="bestseller-row reveal" data-bs-id="${p.id}">
      <div class="bestseller-rank">${String(i + 2).padStart(2, '0')}</div>
      <img class="bestseller-img" src="${p.image}" alt="${p.name}" loading="lazy"/>
      <div class="bestseller-info">
        <div class="bestseller-name">${p.name}</div>
        <div class="bestseller-cat">${p.category}</div>
      </div>
      <div class="bestseller-price">${fmt(p.price)}</div>
    </div>
  `).join('');

  $$('.bestseller-row', list).forEach(row => {
    row.addEventListener('click', () => {
      const p = PRODUCTS.find(x => x.id === parseInt(row.dataset.bsId));
      if (p) cartAdd(p);
    });
  });

  initScrollReveal();
}

/* ================================================================
   WISHLIST
================================================================ */

function isWishlisted(id) { return wishlist.includes(id); }

function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add('active');
    btn.querySelector('svg').setAttribute('fill', 'currentColor');
    showToast('❤️ Saved to wishlist');
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.querySelector('svg').setAttribute('fill', 'none');
    showToast('Removed from wishlist');
  }
  persistWishlist();
}

/* ================================================================
   REVIEWS SLIDER
================================================================ */

function renderReviews() {
  const slider = $('#reviews-slider');
  const dotsEl = $('#slider-dots');
  if (!slider || !dotsEl) return;

  const perPage = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

  slider.innerHTML = REVIEWS.map(r => `
    <div class="review-card reveal">
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      <p class="review-quote">${r.text}</p>
      <div class="review-author">
        <div class="review-author-initials">${r.initials}</div>
        <div>
          <div class="review-author-name">${r.name}</div>
          <div class="review-author-date">${r.date}</div>
        </div>
        ${r.verified ? `
          <div class="review-verified">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Verified
          </div>` : ''}
      </div>
    </div>
  `).join('');

  const maxPage = Math.ceil(REVIEWS.length / perPage) - 1;
  dotsEl.innerHTML = Array.from({ length: maxPage + 1 }, (_, i) =>
    `<div class="slider-dot ${i === 0 ? 'active' : ''}" data-page="${i}"></div>`
  ).join('');

  $$('.slider-dot', dotsEl).forEach(dot => {
    dot.addEventListener('click', () => goToPage(parseInt(dot.dataset.page)));
  });

  const prevBtn = $('#slider-prev');
  const nextBtn = $('#slider-next');
  prevBtn?.addEventListener('click', () => goToPage(reviewPage - 1));
  nextBtn?.addEventListener('click', () => goToPage(reviewPage + 1));

  function goToPage(page) {
    reviewPage = Math.max(0, Math.min(page, maxPage));
    const cards = $$('.review-card', slider);
    const cardW = (cards[0]?.offsetWidth || 0) + 24;
    slider.style.transform = `translateX(-${reviewPage * perPage * cardW}px)`;
    $$('.slider-dot', dotsEl).forEach((d, i) => d.classList.toggle('active', i === reviewPage));
    prevBtn?.toggleAttribute('disabled', reviewPage === 0);
    nextBtn?.toggleAttribute('disabled', reviewPage === maxPage);
  }

  goToPage(0);

  let autoId = setInterval(() => goToPage(reviewPage < maxPage ? reviewPage + 1 : 0), 6000);
  slider.parentElement.addEventListener('mouseenter', () => clearInterval(autoId));
  slider.parentElement.addEventListener('mouseleave', () => {
    clearInterval(autoId);
    autoId = setInterval(() => goToPage(reviewPage < maxPage ? reviewPage + 1 : 0), 6000);
  });

  initScrollReveal();
}

/* ================================================================
   GALLERY + LIGHTBOX
================================================================ */

function renderGallery() {
  const grid = $('#gallery-grid');
  if (!grid) return;

  grid.innerHTML = GALLERY_IMGS.map((img, i) => `
    <div class="gallery-item reveal" data-gallery-idx="${i}"
         role="button" tabindex="0" aria-label="View ${img.alt}">
      <img src="${img.src}" alt="${img.alt}" loading="lazy"/>
      <div class="gallery-item-overlay">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.5">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
        </svg>
      </div>
    </div>
  `).join('');

  $$('.gallery-item', grid).forEach(item => {
    const open = () => openLightbox(parseInt(item.dataset.galleryIdx));
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });

  initScrollReveal();
}

function initLightbox() {
  const lb = $('#lightbox');
  if (!lb) return;

  const close = () => {
    lb.classList.remove('open');
    document.body.classList.remove('no-scroll');
  };

  $('#lightbox-close')?.addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  $('#lightbox-prev')?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
  $('#lightbox-next')?.addEventListener('click', () => openLightbox(lightboxIndex + 1));

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowRight')  openLightbox(lightboxIndex + 1);
    if (e.key === 'ArrowLeft')   openLightbox(lightboxIndex - 1);
  });

  let tx = 0;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) openLightbox(diff > 0 ? lightboxIndex + 1 : lightboxIndex - 1);
  });
}

function openLightbox(idx) {
  const lb      = $('#lightbox');
  const lbImg   = $('#lightbox-img');
  const lbCap   = $('#lightbox-caption');
  if (!lb || !lbImg) return;

  lightboxIndex = ((idx % GALLERY_IMGS.length) + GALLERY_IMGS.length) % GALLERY_IMGS.length;
  const item    = GALLERY_IMGS[lightboxIndex];
  lbImg.src     = item.src.replace('w=600', 'w=1200');
  lbImg.alt     = item.alt;
  if (lbCap) lbCap.textContent = `${lightboxIndex + 1} / ${GALLERY_IMGS.length}`;
  lb.classList.add('open');
  document.body.classList.add('no-scroll');
}

/* ================================================================
   NEWSLETTER
================================================================ */

function initNewsletter() {
  const form = $('#newsletter-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const input   = form.querySelector('input[type="email"]');
    const btn     = form.querySelector('button[type="submit"]');
    const success = $('#newsletter-success');
    const email   = input.value.trim();

    if (!isValidEmail(email)) {
      showToast('⚠️ Please enter a valid email address', true);
      input.focus();
      return;
    }

    btn.disabled    = true;
    btn.textContent = 'Subscribing…';
    await delay(1000);

    form.style.display = 'none';
    success?.classList.add('show');
    showToast("✉️ You're on the list — thank you!");
    localStorage.setItem(LS.SUB, email);
  });
}

/* ================================================================
   CONTACT FORM
================================================================ */

function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn       = form.querySelector('button[type="submit"]');
    btn.disabled    = true;
    btn.textContent = 'Sending…';
    await delay(1200);
    showToast("✅ Message sent — we'll be in touch within 24 hours");
    form.reset();
    btn.disabled    = false;
    btn.textContent = 'Send Message';
  });
}

/* ================================================================
   SCROLL REVEAL
================================================================ */

function initScrollReveal() {
  const els = $$('.reveal:not(.visible)');
  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

  els.forEach(el => obs.observe(el));
}

/* ================================================================
   TOAST
================================================================ */

function showToast(message, isError = false) {
  const container = $('#toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.borderLeft = `3px solid ${isError ? '#c0392b' : 'var(--gold)'}`;
  toast.innerHTML = `<span class="toast-text">${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));

  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3500);
}

/* ================================================================
   UTILITIES
================================================================ */

function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function delay(ms)        { return new Promise(r => setTimeout(r, ms)); }

window.dispatchEvent(

new CustomEvent("cart-updated")

);


// scroll cart /*


