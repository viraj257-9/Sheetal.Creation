/* =============================================
   COLLECTION.JS — Category data, products, filters, cart
   ============================================= */

/* ---- 15 Categories × 25 Style Options ---- */
const CATEGORIES = [
  { id: 'all', name: 'All Collections', icon: 'fas fa-th-large', styleOptions: [] },
  {
    id: 'kurtis', name: 'Kurtis', icon: 'fas fa-tshirt',
    styleOptions: ['Straight Cut','A-Line','Anarkali','High-Low Hem','Asymmetric Cut','Kaftan Style','Shirt Style','Cold Shoulder','Jacket Kurti','Angrakha Style','Peplum Cut','Tulip Hem','Balloon Sleeve','Tiered/Layered','Overlay Style','Dhoti Style','Crochet Detail','Lace Hem','Ruffle Front','Wrap Style','Keyhole Neck','Shrug Style','Cape Back','Dungaree Style','Co-ord Kurti']
  },
  {
    id: 'salwar-kameez', name: 'Salwar Kameez', icon: 'fas fa-female',
    styleOptions: ['Punjabi Salwar','Patiala Set','Pakistani Style','Straight Salwar','Parallel Pants','Bootcut Suit','Afghan Style','Harem Pants Set','Gharara Set','Dhoti Pants Set','Culottes Suit','Cigarette Pants','Tulip Pants','Phulkari Work','Chikankari Work','Zardozi Work','Block Print','Tie-Dye','Batik Work','Mirror Work','Kantha Stitch','Applique Work','Cutwork','Gota Patti','Digital Print']
  },
  {
    id: 'sarees', name: 'Sarees', icon: 'fas fa-water',
    styleOptions: ['Banarasi Silk','Kanjeevaram Silk','Chanderi Silk','Mysore Silk','Bandhani Saree','Chikankari Saree','Sambalpuri Saree','Jamdani Saree','Paithani Saree','Gadwal Saree','Tant Saree','Nauvari Saree','Ilkal Saree','Kasavu Saree','Pochampally Ikat','Pre-stitched Saree','Ready-to-wear','Dhoti Style Drape','Lehenga Style','Pant Style Saree','Georgette Saree','Chiffon Saree','Net Saree','Organza Saree','Linen Saree']
  },
  {
    id: 'blouses', name: 'Blouses & Cholis', icon: 'fas fa-heart',
    styleOptions: ['Round Neck','V-Neck','Boat Neck','Square Neck','Sweetheart Neck','High Neck','Halter Neck','Off-Shoulder','Keyhole Neck','Cowl Neck','Sleeveless','Short Sleeve','Elbow Length','Full Sleeve','Bell Sleeve','Cap Sleeve','Cold Shoulder','Puff Sleeve','Bishop Sleeve','Backless Blouse','Deep V Back','Tie-up Back','Embellished Back','Sheer Back','Corset Style']
  },
  {
    id: 'lehenga', name: 'Lehenga Choli', icon: 'fas fa-star',
    styleOptions: ['Circular Lehenga','Semi-Circular','Mermaid Silhouette','A-Line Lehenga','Straight Cut','Layered Lehenga','Tiered Lehenga','Dhoti Lehenga','Sharara Style','Palazzo Lehenga','Zari Work','Gota Patti','Mirror Work','Kundan Embellished','Sequin Work','Resham Work','Mukaish Work','Cutdana Embroidery','Aari Work','Thread Embroidery','Bridal Lehenga','Wedding Guest','Sangeet Outfit','Reception Wear','Festive Lehenga']
  },
  {
    id: 'anarkali', name: 'Anarkali Suits', icon: 'fas fa-crown',
    styleOptions: ['Floor-Length','Knee-Length','Midi Anarkali','Calf-Length','Full Flair','Straight Anarkali','Mermaid Style','Double Flair','Stone Work','Zari Border','Heavy Embroidery','Printed Anarkali','Lace Detail','Georgette Anarkali','Net Overlay','Silk Anarkali','Crepe Anarkali','Chiffon Anarkali','Jacket Style','Pant Anarkali','Palazzo Anarkali','Layered Anarkali','Mughal Motif','Floral Print','Festive']
  },
  {
    id: 'palazzo', name: 'Palazzo Suits', icon: 'fas fa-arrows-alt-v',
    styleOptions: ['Wide-Leg Palazzo','Flared Palazzo','Dhoti Palazzo','Patiala Palazzo','Printed Palazzo','Solid Palazzo','Striped Palazzo','Geometric Print','Short Kurti Top','Long Tunic Top','Crop Top Style','Jacket Style','Rayon Fabric','Cotton Fabric','Silk Palazzo','Linen Palazzo','Crepe Fabric','Georgette Palazzo','Embroidered Waistband','Elastic Waist','High Waist','Drawstring','Patchwork Design','Tie-Dye','Shibori Print']
  },
  {
    id: 'sharara', name: 'Sharara & Gharara', icon: 'fas fa-layer-group',
    styleOptions: ['Traditional Sharara','Flared Sharara','Panelled Sharara','Printed Sharara','Embroidered Sharara','Bordered Sharara','Gharara Style','Heavy Gharara','Short Kameez Top','Long Kurti Top','Crop Choli Top','Cape Style Top','With Dupatta','Without Dupatta','Heavy Dupatta','Printed Dupatta','Net Fabric','Silk Fabric','Georgette Sharara','Velvet Sharara','Festive Sharara','Wedding Gharara','Party Wear','Casual Sharara','Bridal Set']
  },
  {
    id: 'dupatta', name: 'Dupatta & Stoles', icon: 'fas fa-wind',
    styleOptions: ['Banarasi Dupatta','Chiffon Dupatta','Georgette Dupatta','Silk Dupatta','Net Dupatta','Cotton Dupatta','Wool Stole','Cashmere Shawl','Phulkari Dupatta','Bandhani Dupatta','Printed Dupatta','Embroidered Border','Heavy Zari Border','Gota Patti Border','Mirror Work','Tie-Dye','Block Print','Digital Print','Solid Color','Ombre Dye','Leheriya Print','Ikkat Pattern','Ajrakh Print','Shibori','Hand-painted']
  },
  {
    id: 'nightwear', name: 'Nightwear', icon: 'fas fa-moon',
    styleOptions: ['Cotton Night Suit','Satin PJs','Flannel Nightgown','Silk Robe','Short Nightdress','Long Nightgown','Maxi Nighty','Shorts Set','Track Suit','Lounge Pants','Kaftan Nightwear','Wrap Robe','Printed PJs','Solid Set','Floral Print','Polka Dots','Striped Set','Checks Pattern','Embroidered Neckline','Lace Trim','Full Sleeve','Half Sleeve','Sleeveless','V-Neck','Round Neck']
  },
  {
    id: 'coord-sets', name: 'Co-ord Sets', icon: 'fas fa-clone',
    styleOptions: ['Kurti + Palazzo','Top + Skirt','Shirt + Pants','Jacket Set','Crop Top + Lehenga','Blazer Set','Indo-Western','Print-Match Set','Cotton Co-ord','Silk Co-ord','Linen Set','Rayon Co-ord','Embroidered Set','Block Print Set','Floral Print','Geometric Pattern','Tie-Dye Set','Shibori Set','Bandhani Set','Solid Color','Festive Co-ord','Casual Co-ord','Office Wear','Party Set','Wedding Guest']
  },
  {
    id: 'churidar', name: 'Churidar Sets', icon: 'fas fa-grip-lines',
    styleOptions: ['Classic Churidar','Churidar Kurta Set','Embroidered Churidar','Printed Top Set','Straight Kurta','A-Line Top','Short Kurta Style','Long Kurta','Cotton Churidar','Silk Blend Set','Crepe Fabric','Chiffon Top','Chikankari Work','Phulkari Embroidery','Mirror Work','Zari Border','Block Print','Digital Print','Bandhani','Tie-Dye','With Dupatta','Without Dupatta','Festive Set','Casual Set','Office Wear']
  },
  {
    id: 'dhoti-style', name: 'Dhoti Style', icon: 'fas fa-sort',
    styleOptions: ['Dhoti Pants','Dhoti Kurta Set','Dhoti Saree','Dhoti Lehenga','Modern Dhoti','Fusion Dhoti','Pre-stitched Dhoti','Crinkled Dhoti','Silk Dhoti','Cotton Dhoti','Georgette Style','Crepe Fabric','Embroidered','Printed','Solid Color','Bandhani','Ikat Pattern','Border Detail','Pleated Style','Draped Style','Festive Wear','Casual Wear','Wedding Guest','Party Wear','Traditional']
  },
  {
    id: 'fusion-wear', name: 'Fusion Wear', icon: 'fas fa-magic',
    styleOptions: ['Indo-Western Top','Ethnic Blazer','Jacket Kurta','Cape Dress','Maxi Dress Ethnic','Shirt Dress Ethnic','Jumpsuit Ethnic','Co-ord Fusion','Crop Top Ethnic','Jacket Lehenga','Pant Saree','Saree Gown','Dhoti Jumpsuit','Printed Blazer Set','Embroidered Denim','Lace + Ethnic','Sheer Overlay','Ruched Style','Draped Skirt','Tiered Dress','Asymmetric Hem','Off-Shoulder Ethnic','Halter Kurta','Backless Ethnic','Modern Anarkali']
  },
  {
    id: 'bridal', name: 'Bridal & Wedding', icon: 'fas fa-gem',
    styleOptions: ['Bridal Lehenga','Wedding Saree','Reception Gown','Engagement Outfit','Mehendi Outfit','Sangeet Outfit','Haldi Outfit','Pre-Wedding Shoot','Heavy Embroidery','Kundan Work','Polki Embellishment','Zardozi Bridal','Gota Patti Bridal','Mirror Work Bridal','Sequence Work','Stone Work','Raw Silk','Banarasi Bridal','Kanjeevaram','Velvet Bridal','Red Bridal','Pastel Bridal','Multi-Color','Gold & Maroon','Pink Bridal']
  }
];

/* ---- Gradient themes per category ---- */
const CAT_GRADIENTS = {
  kurtis:        ['#8B1A4A','#E8B4C0'],
  'salwar-kameez':['#2E4A7E','#B8C6E8'],
  sarees:        ['#8A6A1A','#E8D090'],
  blouses:       ['#1A7A4A','#90E0B8'],
  lehenga:       ['#6B2FA0','#D4A0E8'],
  anarkali:      ['#CC3333','#F5A0A0'],
  palazzo:       ['#1A8A7A','#90E0D8'],
  sharara:       ['#CC6600','#F5C880'],
  dupatta:       ['#CC3377','#F5A0C8'],
  nightwear:     ['#1A2A7A','#9098C0'],
  'coord-sets':  ['#5A7A2A','#B0C880'],
  churidar:      ['#8B3A4A','#D09080'],
  'dhoti-style': ['#5A4A1A','#C0A060'],
  'fusion-wear': ['#4A1A7A','#A080D8'],
  bridal:        ['#6A0A0A','#C08040'],
};

/* ---- Emoji icons per category (for image placeholders) ---- */
const CAT_EMOJI = {
  kurtis:'👗', 'salwar-kameez':'👘', sarees:'🥻', blouses:'👚',
  lehenga:'💃', anarkali:'🎭', palazzo:'🌸', sharara:'✨',
  dupatta:'🧣', nightwear:'🌙', 'coord-sets':'👗', churidar:'🎀',
  'dhoti-style':'🪬', 'fusion-wear':'⭐', bridal:'👰'
};

/* ---- Product Catalog (12 per category) ---- */
const RAW_PRODUCTS = {
  kurtis: [
    {name:'Floral Embroidered A-Line Kurti',price:1299,orig:1999,style:'A-Line',fabric:'Cotton',occasion:'Casual',colors:['#8B1A4A','#2E4A7E','#1A7A4A'],rating:4.5,reviews:124,isNew:false,isBest:false},
    {name:'Bandhani Print Straight Kurti',price:799,orig:1299,style:'Straight Cut',fabric:'Rayon',occasion:'Casual',colors:['#CC3333','#2E4A7E','#F5A500'],rating:4.2,reviews:89,isNew:true,isBest:false},
    {name:'Mirror Work Chanderi Festive Kurti',price:2499,orig:3999,style:'Anarkali',fabric:'Chanderi',occasion:'Festive',colors:['#8B1A4A','#6B2FA0','#CC6600'],rating:4.7,reviews:67,isNew:false,isBest:true},
    {name:'Chikankari Lucknowi Long Kurti',price:1899,orig:2999,style:'Straight Cut',fabric:'Cotton',occasion:'Casual',colors:['#FFFFFF','#FFF5E6','#F0E8D0'],rating:4.6,reviews:203,isNew:false,isBest:true},
    {name:'Block Print High-Low Kurti',price:999,orig:1499,style:'High-Low Hem',fabric:'Cotton',occasion:'Casual',colors:['#CC6600','#1A7A4A','#2E4A7E'],rating:4.3,reviews:156,isNew:false,isBest:false},
    {name:'Jacket Style Festive Kurti Set',price:3499,orig:5999,style:'Jacket Kurti',fabric:'Silk Blend',occasion:'Wedding',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.8,reviews:45,isNew:true,isBest:false},
    {name:'Tie-Dye Casual Everyday Kurti',price:699,orig:999,style:'Straight Cut',fabric:'Rayon',occasion:'Casual',colors:['#4ECDC4','#FF6B6B','#45B7D1'],rating:4.1,reviews:234,isNew:true,isBest:false},
    {name:'Zardozi Party Wear Kurti',price:3999,orig:6999,style:'Anarkali',fabric:'Georgette',occasion:'Party',colors:['#8B1A4A','#C9A84C'],rating:4.9,reviews:28,isNew:false,isBest:true},
    {name:'Cold Shoulder Printed Kurti',price:1099,orig:1699,style:'Cold Shoulder',fabric:'Crepe',occasion:'Casual',colors:['#FF6B6B','#2E4A7E','#1A7A4A'],rating:4.0,reviews:178,isNew:false,isBest:false},
    {name:'Angrakha Style Ethnic Kurti',price:2199,orig:3499,style:'Angrakha Style',fabric:'Cotton Silk',occasion:'Festive',colors:['#CC6600','#8B1A4A'],rating:4.4,reviews:92,isNew:false,isBest:false},
    {name:'Cape Style Designer Kurti Set',price:2799,orig:4499,style:'Cape Back',fabric:'Georgette',occasion:'Party',colors:['#6B2FA0','#8B1A4A'],rating:4.6,reviews:61,isNew:true,isBest:false},
    {name:'Straight Cut Office Wear Kurti',price:899,orig:1299,style:'Straight Cut',fabric:'Cotton',occasion:'Office',colors:['#2E4A7E','#333333','#555555'],rating:4.2,reviews:315,isNew:false,isBest:true},
  ],
  'salwar-kameez': [
    {name:'Patiala Cotton Suit with Dupatta',price:1499,orig:2499,style:'Patiala Set',fabric:'Cotton',occasion:'Casual',colors:['#CC3333','#2E4A7E','#1A7A4A'],rating:4.3,reviews:187,isNew:false,isBest:true},
    {name:'Phulkari Embroidered Punjabi Set',price:2999,orig:4999,style:'Phulkari Work',fabric:'Cotton',occasion:'Festive',colors:['#8B1A4A','#CC6600','#2E4A7E'],rating:4.7,reviews:94,isNew:false,isBest:true},
    {name:'Pakistani Style Straight Suit',price:1899,orig:2999,style:'Pakistani Style',fabric:'Chiffon',occasion:'Party',colors:['#FFF5E6','#8B1A4A','#C9A84C'],rating:4.5,reviews:136,isNew:true,isBest:false},
    {name:'Palazzo Suit with Printed Dupatta',price:2199,orig:3499,style:'Parallel Pants',fabric:'Rayon',occasion:'Casual',colors:['#4ECDC4','#FF6B6B','#8B1A4A'],rating:4.2,reviews:98,isNew:false,isBest:false},
    {name:'Straight Cut Office Salwar Suit',price:1299,orig:1999,style:'Straight Salwar',fabric:'Cotton',occasion:'Office',colors:['#2E4A7E','#333333','#666666'],rating:4.4,reviews:267,isNew:false,isBest:true},
    {name:'Chikankari Pakistani Suit Set',price:3499,orig:5999,style:'Chikankari Work',fabric:'Georgette',occasion:'Party',colors:['#FFFFFF','#FFF0F5'],rating:4.8,reviews:52,isNew:false,isBest:false},
    {name:'Block Print Cotton Casual Suit',price:999,orig:1499,style:'Block Print',fabric:'Cotton',occasion:'Casual',colors:['#CC6600','#1A7A4A','#CC3333'],rating:4.1,reviews:312,isNew:true,isBest:false},
    {name:'Anarkali Top with Sharara Set',price:2799,orig:4499,style:'Gharara Set',fabric:'Georgette',occasion:'Wedding',colors:['#8B1A4A','#6B2FA0','#C9A84C'],rating:4.6,reviews:73,isNew:false,isBest:false},
    {name:'Bandhani Rajasthani Suit Set',price:1599,orig:2499,style:'Bandhani',fabric:'Cotton',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.3,reviews:145,isNew:false,isBest:false},
    {name:'Mirror Work Party Wear Suit',price:3999,orig:6999,style:'Mirror Work',fabric:'Silk',occasion:'Party',colors:['#8B1A4A','#C9A84C'],rating:4.7,reviews:39,isNew:false,isBest:true},
    {name:'Tie-Dye Casual Kurta Set',price:1199,orig:1899,style:'Tie-Dye',fabric:'Rayon',occasion:'Casual',colors:['#4ECDC4','#45B7D1','#FF6B6B'],rating:4.0,reviews:189,isNew:true,isBest:false},
    {name:'Zardozi Bridal Suit Set',price:7999,orig:14999,style:'Zardozi Work',fabric:'Silk',occasion:'Bridal',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.9,reviews:22,isNew:false,isBest:true},
  ],
  sarees: [
    {name:'Banarasi Silk Wedding Saree',price:8999,orig:15999,style:'Banarasi Silk',fabric:'Banarasi',occasion:'Wedding',colors:['#8B1A4A','#C9A84C','#CC3333'],rating:4.8,reviews:67,isNew:false,isBest:true},
    {name:'Kanjeevaram Silk Temple Saree',price:12999,orig:22999,style:'Kanjeevaram Silk',fabric:'Silk',occasion:'Festive',colors:['#CC3333','#C9A84C','#1A7A4A'],rating:4.9,reviews:43,isNew:false,isBest:true},
    {name:'Chanderi Cotton Silk Saree',price:3499,orig:5499,style:'Chanderi Silk',fabric:'Chanderi',occasion:'Casual',colors:['#FFF5E6','#8B1A4A','#2E4A7E'],rating:4.5,reviews:112,isNew:true,isBest:false},
    {name:'Bandhani Tie-Dye Georgette Saree',price:1999,orig:3499,style:'Bandhani Saree',fabric:'Georgette',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.3,reviews:198,isNew:false,isBest:false},
    {name:'Chikankari Lucknowi Georgette Saree',price:4999,orig:8499,style:'Chikankari Saree',fabric:'Georgette',occasion:'Party',colors:['#FFFFFF','#F5E6EE'],rating:4.7,reviews:84,isNew:false,isBest:true},
    {name:'Pochampally Ikat Cotton Saree',price:2499,orig:3999,style:'Pochampally Ikat',fabric:'Cotton',occasion:'Casual',colors:['#2E4A7E','#CC3333','#1A7A4A'],rating:4.4,reviews:156,isNew:false,isBest:false},
    {name:'Paithani Silk Festive Saree',price:9999,orig:18999,style:'Paithani Saree',fabric:'Silk',occasion:'Wedding',colors:['#1A7A4A','#C9A84C','#CC3333'],rating:4.8,reviews:38,isNew:false,isBest:true},
    {name:'Chiffon Printed Casual Saree',price:1299,orig:1999,style:'Chiffon Saree',fabric:'Chiffon',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#8B1A4A'],rating:4.1,reviews:287,isNew:true,isBest:false},
    {name:'Net Embroidered Party Saree',price:3999,orig:6499,style:'Net Saree',fabric:'Net',occasion:'Party',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.6,reviews:72,isNew:false,isBest:false},
    {name:'Organza Sheer Floral Saree',price:5499,orig:8999,style:'Organza Saree',fabric:'Net',occasion:'Wedding',colors:['#F5A0C8','#FFFFFF','#C9A84C'],rating:4.7,reviews:49,isNew:true,isBest:false},
    {name:'Tant Cotton Handloom Saree',price:1499,orig:2199,style:'Tant Saree',fabric:'Cotton',occasion:'Casual',colors:['#FFFFFF','#F0E8D0','#2E4A7E'],rating:4.2,reviews:234,isNew:false,isBest:false},
    {name:'Pre-Stitched Designer Saree',price:2799,orig:4499,style:'Pre-stitched Saree',fabric:'Georgette',occasion:'Casual',colors:['#8B1A4A','#2E4A7E','#1A7A4A'],rating:4.3,reviews:163,isNew:true,isBest:false},
  ],
  blouses: [
    {name:'Embroidered Boat Neck Blouse',price:799,orig:1299,style:'Boat Neck',fabric:'Cotton',occasion:'Casual',colors:['#8B1A4A','#2E4A7E','#1A7A4A'],rating:4.4,reviews:218,isNew:false,isBest:true},
    {name:'Backless Designer Silk Blouse',price:1499,orig:2499,style:'Backless Blouse',fabric:'Silk',occasion:'Party',colors:['#CC3333','#8B1A4A','#C9A84C'],rating:4.6,reviews:89,isNew:true,isBest:false},
    {name:'Bell Sleeve Brocade Blouse',price:999,orig:1599,style:'Bell Sleeve',fabric:'Silk',occasion:'Festive',colors:['#C9A84C','#8B1A4A','#6B2FA0'],rating:4.3,reviews:134,isNew:false,isBest:false},
    {name:'High Neck Mirror Work Choli',price:1199,orig:1999,style:'High Neck',fabric:'Cotton',occasion:'Festive',colors:['#8B1A4A','#CC3333','#C9A84C'],rating:4.5,reviews:167,isNew:false,isBest:true},
    {name:'Off-Shoulder Velvet Blouse',price:1799,orig:2999,style:'Off-Shoulder',fabric:'Velvet',occasion:'Party',colors:['#6B2FA0','#CC3333','#1A2A7A'],rating:4.7,reviews:54,isNew:true,isBest:false},
    {name:'Halter Neck Zari Border Choli',price:899,orig:1499,style:'Halter Neck',fabric:'Silk',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.4,reviews:198,isNew:false,isBest:false},
    {name:'Puff Sleeve Printed Cotton Blouse',price:699,orig:999,style:'Puff Sleeve',fabric:'Cotton',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#CC6600'],rating:4.1,reviews:342,isNew:true,isBest:false},
    {name:'Corset Style Bridal Choli',price:2999,orig:4999,style:'Corset Style',fabric:'Silk',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.8,reviews:31,isNew:false,isBest:true},
    {name:'Sweetheart Neck Embellished Blouse',price:1399,orig:2199,style:'Sweetheart Neck',fabric:'Net',occasion:'Wedding',colors:['#FFFFFF','#F5E6EE','#C9A84C'],rating:4.5,reviews:112,isNew:false,isBest:false},
    {name:'Tie-up Back Fancy Blouse',price:1099,orig:1699,style:'Tie-up Back',fabric:'Georgette',occasion:'Party',colors:['#8B1A4A','#6B2FA0','#CC3333'],rating:4.3,reviews:178,isNew:false,isBest:false},
    {name:'Cold Shoulder Lace Blouse',price:849,orig:1299,style:'Cold Shoulder',fabric:'Net',occasion:'Casual',colors:['#FFFFFF','#F5E6EE'],rating:4.2,reviews:245,isNew:true,isBest:false},
    {name:'Bishop Sleeve Festive Blouse',price:1299,orig:1999,style:'Bishop Sleeve',fabric:'Chanderi',occasion:'Festive',colors:['#CC6600','#8B1A4A','#C9A84C'],rating:4.4,reviews:89,isNew:false,isBest:false},
  ],
  lehenga: [
    {name:'Bridal Circular Zari Lehenga',price:18999,orig:34999,style:'Circular Lehenga',fabric:'Silk',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.9,reviews:24,isNew:false,isBest:true},
    {name:'Sangeet Sequin Lehenga Choli',price:8999,orig:14999,style:'Sangeet Outfit',fabric:'Net',occasion:'Wedding',colors:['#CC3333','#C9A84C','#6B2FA0'],rating:4.7,reviews:56,isNew:true,isBest:false},
    {name:'Mirror Work Festive Lehenga',price:6999,orig:11999,style:'Mirror Work',fabric:'Cotton',occasion:'Festive',colors:['#CC6600','#8B1A4A','#CC3333'],rating:4.6,reviews:78,isNew:false,isBest:true},
    {name:'Mermaid Style Party Lehenga',price:5499,orig:8999,style:'Mermaid Silhouette',fabric:'Georgette',occasion:'Party',colors:['#6B2FA0','#CC3333','#1A2A7A'],rating:4.5,reviews:93,isNew:false,isBest:false},
    {name:'Gota Patti Rajasthani Lehenga',price:7999,orig:13999,style:'Gota Patti',fabric:'Silk',occasion:'Wedding',colors:['#CC6600','#8B1A4A','#C9A84C'],rating:4.8,reviews:41,isNew:false,isBest:true},
    {name:'Tiered Ruffle Lehenga Set',price:4999,orig:8499,style:'Tiered Lehenga',fabric:'Georgette',occasion:'Party',colors:['#FF6B6B','#F5A0C8','#8B1A4A'],rating:4.4,reviews:112,isNew:true,isBest:false},
    {name:'Kundan Velvet Bridal Lehenga',price:24999,orig:44999,style:'Kundan Embellished',fabric:'Velvet',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:5.0,reviews:17,isNew:false,isBest:true},
    {name:'A-Line Cotton Casual Lehenga',price:2999,orig:4999,style:'A-Line Lehenga',fabric:'Cotton',occasion:'Festive',colors:['#1A7A4A','#CC3333','#2E4A7E'],rating:4.2,reviews:187,isNew:true,isBest:false},
    {name:'Palazzo Style Lehenga Set',price:3999,orig:6499,style:'Palazzo Lehenga',fabric:'Rayon',occasion:'Party',colors:['#4ECDC4','#8B1A4A','#CC6600'],rating:4.3,reviews:134,isNew:false,isBest:false},
    {name:'Dhoti Style Indo-Lehenga',price:5999,orig:9999,style:'Dhoti Lehenga',fabric:'Georgette',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#6B2FA0'],rating:4.6,reviews:67,isNew:true,isBest:false},
    {name:'Thread Embroidery Wedding Lehenga',price:11999,orig:19999,style:'Thread Embroidery',fabric:'Silk',occasion:'Wedding',colors:['#CC3333','#C9A84C','#8B1A4A'],rating:4.8,reviews:33,isNew:false,isBest:true},
    {name:'Pastel Pink Reception Lehenga',price:9499,orig:16999,style:'Reception Wear',fabric:'Net',occasion:'Wedding',colors:['#F5A0C8','#FFFFFF','#C9A84C'],rating:4.7,reviews:48,isNew:false,isBest:false},
  ],
  anarkali: [
    {name:'Floor Length Georgette Anarkali',price:3499,orig:5999,style:'Floor-Length',fabric:'Georgette',occasion:'Wedding',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.7,reviews:89,isNew:false,isBest:true},
    {name:'Zari Border Silk Anarkali',price:5999,orig:9999,style:'Zari Border',fabric:'Silk',occasion:'Festive',colors:['#CC6600','#8B1A4A','#C9A84C'],rating:4.8,reviews:54,isNew:false,isBest:true},
    {name:'Printed Midi Anarkali Suit',price:1999,orig:3199,style:'Midi Anarkali',fabric:'Crepe',occasion:'Casual',colors:['#CC3333','#2E4A7E','#1A7A4A'],rating:4.3,reviews:212,isNew:true,isBest:false},
    {name:'Heavy Embroidery Bridal Anarkali',price:8999,orig:14999,style:'Heavy Embroidery',fabric:'Net',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.9,reviews:28,isNew:false,isBest:true},
    {name:'Chiffon Full Flair Anarkali',price:2999,orig:4999,style:'Full Flair',fabric:'Chiffon',occasion:'Party',colors:['#6B2FA0','#CC3333','#8B1A4A'],rating:4.5,reviews:147,isNew:false,isBest:false},
    {name:'Jacket Style Festive Anarkali',price:4499,orig:7499,style:'Jacket Style',fabric:'Silk',occasion:'Wedding',colors:['#CC6600','#C9A84C','#8B1A4A'],rating:4.6,reviews:72,isNew:true,isBest:false},
    {name:'Net Overlay Party Anarkali',price:3999,orig:6499,style:'Net Overlay',fabric:'Net',occasion:'Party',colors:['#CC3333','#F5A0C8','#6B2FA0'],rating:4.4,reviews:98,isNew:false,isBest:false},
    {name:'Straight Mermaid Anarkali',price:4999,orig:7999,style:'Mermaid Style',fabric:'Crepe',occasion:'Party',colors:['#1A2A7A','#8B1A4A','#C9A84C'],rating:4.5,reviews:63,isNew:true,isBest:false},
    {name:'Stone Work Designer Anarkali',price:6499,orig:10999,style:'Stone Work',fabric:'Georgette',occasion:'Wedding',colors:['#8B1A4A','#6B2FA0','#C9A84C'],rating:4.7,reviews:41,isNew:false,isBest:true},
    {name:'Pant Style Modern Anarkali',price:2499,orig:3999,style:'Pant Anarkali',fabric:'Crepe',occasion:'Office',colors:['#2E4A7E','#333333','#8B1A4A'],rating:4.3,reviews:189,isNew:true,isBest:false},
    {name:'Floral Print Casual Anarkali',price:1799,orig:2799,style:'Floral Print',fabric:'Rayon',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#CC6600'],rating:4.1,reviews:267,isNew:true,isBest:false},
    {name:'Mughal Motif Silk Anarkali',price:7999,orig:13999,style:'Mughal Motif',fabric:'Silk',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.8,reviews:33,isNew:false,isBest:true},
  ],
  palazzo: [
    {name:'Printed Wide-Leg Palazzo Suit',price:1499,orig:2299,style:'Wide-Leg Palazzo',fabric:'Rayon',occasion:'Casual',colors:['#CC3333','#2E4A7E','#1A7A4A'],rating:4.3,reviews:234,isNew:false,isBest:false},
    {name:'Solid Linen Palazzo Set',price:1799,orig:2799,style:'Solid Palazzo',fabric:'Linen',occasion:'Office',colors:['#333333','#555555','#2E4A7E'],rating:4.4,reviews:187,isNew:false,isBest:true},
    {name:'Embroidered Flared Palazzo Suit',price:2499,orig:3999,style:'Flared Palazzo',fabric:'Georgette',occasion:'Festive',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.6,reviews:98,isNew:true,isBest:false},
    {name:'Tie-Dye Shibori Palazzo Set',price:1299,orig:1999,style:'Tie-Dye',fabric:'Rayon',occasion:'Casual',colors:['#4ECDC4','#45B7D1','#FF6B6B'],rating:4.1,reviews:312,isNew:true,isBest:false},
    {name:'Silk Crop Top Palazzo Set',price:2999,orig:4999,style:'Crop Top Style',fabric:'Silk',occasion:'Party',colors:['#8B1A4A','#CC3333','#6B2FA0'],rating:4.5,reviews:112,isNew:false,isBest:false},
    {name:'Dhoti Palazzo Ethnic Suit',price:1999,orig:3199,style:'Dhoti Palazzo',fabric:'Cotton',occasion:'Festive',colors:['#CC6600','#8B1A4A','#C9A84C'],rating:4.3,reviews:156,isNew:false,isBest:false},
    {name:'Jacket Style Festive Palazzo',price:3499,orig:5499,style:'Jacket Style',fabric:'Silk',occasion:'Wedding',colors:['#C9A84C','#8B1A4A'],rating:4.7,reviews:67,isNew:false,isBest:true},
    {name:'Block Print Cotton Palazzo',price:999,orig:1499,style:'Cotton Fabric',fabric:'Cotton',occasion:'Casual',colors:['#CC6600','#1A7A4A','#CC3333'],rating:4.0,reviews:389,isNew:false,isBest:false},
    {name:'Geometric Crepe Palazzo Suit',price:1699,orig:2699,style:'Geometric Print',fabric:'Crepe',occasion:'Office',colors:['#2E4A7E','#333333','#8B1A4A'],rating:4.2,reviews:145,isNew:true,isBest:false},
    {name:'Gota Patti Palazzo Wedding Set',price:4499,orig:7499,style:'Embroidered Waistband',fabric:'Georgette',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.7,reviews:43,isNew:false,isBest:true},
    {name:'Striped Linen Palazzo Suit',price:1399,orig:2099,style:'Striped Palazzo',fabric:'Linen',occasion:'Casual',colors:['#FFFFFF','#333333','#2E4A7E'],rating:4.1,reviews:198,isNew:true,isBest:false},
    {name:'Patiala Style Palazzo Suit',price:1599,orig:2499,style:'Patiala Palazzo',fabric:'Cotton',occasion:'Casual',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.3,reviews:167,isNew:false,isBest:false},
  ],
  sharara: [
    {name:'Traditional Zari Sharara Set',price:4999,orig:8499,style:'Traditional Sharara',fabric:'Silk',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.7,reviews:56,isNew:false,isBest:true},
    {name:'Embroidered Festive Gharara Set',price:5999,orig:9999,style:'Gharara Style',fabric:'Net',occasion:'Festive',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.8,reviews:38,isNew:false,isBest:true},
    {name:'Flared Printed Sharara Suit',price:2499,orig:3999,style:'Flared Sharara',fabric:'Georgette',occasion:'Party',colors:['#CC3333','#F5A0C8','#8B1A4A'],rating:4.4,reviews:112,isNew:true,isBest:false},
    {name:'Silk Bridal Gharara Set',price:12999,orig:22999,style:'Heavy Gharara',fabric:'Silk',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.9,reviews:19,isNew:false,isBest:true},
    {name:'Georgette Casual Sharara Suit',price:1999,orig:3199,style:'Without Dupatta',fabric:'Georgette',occasion:'Casual',colors:['#4ECDC4','#45B7D1','#8B1A4A'],rating:4.2,reviews:178,isNew:true,isBest:false},
    {name:'Cape Style Party Sharara',price:3499,orig:5799,style:'Cape Style Top',fabric:'Georgette',occasion:'Party',colors:['#6B2FA0','#CC3333','#8B1A4A'],rating:4.5,reviews:87,isNew:false,isBest:false},
    {name:'Crop Choli Festive Sharara',price:3999,orig:6499,style:'Crop Choli Top',fabric:'Net',occasion:'Wedding',colors:['#CC6600','#8B1A4A','#C9A84C'],rating:4.6,reviews:64,isNew:false,isBest:false},
    {name:'Velvet Panelled Gharara Set',price:7999,orig:13999,style:'Velvet Sharara',fabric:'Velvet',occasion:'Wedding',colors:['#8B1A4A','#6B2FA0','#1A2A7A'],rating:4.8,reviews:27,isNew:true,isBest:true},
    {name:'Block Print Cotton Sharara',price:1499,orig:2299,style:'Printed Sharara',fabric:'Cotton',occasion:'Casual',colors:['#CC3333','#CC6600','#1A7A4A'],rating:4.0,reviews:234,isNew:false,isBest:false},
    {name:'Bordered Silk Festive Sharara',price:4499,orig:7499,style:'Bordered Sharara',fabric:'Silk',occasion:'Festive',colors:['#CC6600','#C9A84C','#8B1A4A'],rating:4.5,reviews:72,isNew:false,isBest:false},
    {name:'Net Dupatta Bridal Sharara',price:8999,orig:14999,style:'Bridal Set',fabric:'Net',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.8,reviews:23,isNew:false,isBest:true},
    {name:'Panelled Party Sharara Suit',price:3199,orig:5199,style:'Panelled Sharara',fabric:'Crepe',occasion:'Party',colors:['#6B2FA0','#CC3333','#F5A0C8'],rating:4.3,reviews:98,isNew:true,isBest:false},
  ],
  dupatta: [
    {name:'Banarasi Zari Border Dupatta',price:2499,orig:3999,style:'Banarasi Dupatta',fabric:'Banarasi',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#CC3333'],rating:4.7,reviews:134,isNew:false,isBest:true},
    {name:'Phulkari Embroidered Dupatta',price:1499,orig:2499,style:'Phulkari Dupatta',fabric:'Cotton',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.5,reviews:198,isNew:false,isBest:true},
    {name:'Chiffon Printed Casual Dupatta',price:599,orig:899,style:'Chiffon Dupatta',fabric:'Chiffon',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#8B1A4A'],rating:4.2,reviews:312,isNew:true,isBest:false},
    {name:'Georgette Mirror Work Dupatta',price:1199,orig:1899,style:'Mirror Work',fabric:'Georgette',occasion:'Festive',colors:['#8B1A4A','#C9A84C','#CC3333'],rating:4.4,reviews:178,isNew:false,isBest:false},
    {name:'Cashmere Wool Winter Stole',price:2999,orig:4999,style:'Cashmere Shawl',fabric:'Khadi',occasion:'Casual',colors:['#555555','#333333','#2E4A7E'],rating:4.6,reviews:87,isNew:false,isBest:false},
    {name:'Bandhani Tie-Dye Dupatta',price:799,orig:1299,style:'Bandhani Dupatta',fabric:'Cotton',occasion:'Casual',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.1,reviews:267,isNew:true,isBest:false},
    {name:'Heavy Net Bridal Dupatta',price:3499,orig:5999,style:'Heavy Zari Border',fabric:'Net',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.8,reviews:43,isNew:false,isBest:true},
    {name:'Ajrakh Block Print Stole',price:999,orig:1499,style:'Ajrakh Print',fabric:'Cotton',occasion:'Casual',colors:['#2E4A7E','#CC3333','#CC6600'],rating:4.3,reviews:234,isNew:false,isBest:false},
    {name:'Ombre Silk Festive Dupatta',price:1899,orig:2999,style:'Ombre Dye',fabric:'Silk',occasion:'Festive',colors:['#8B1A4A','#6B2FA0'],rating:4.5,reviews:112,isNew:true,isBest:false},
    {name:'Leheriya Printed Rajasthani Dupatta',price:699,orig:1099,style:'Leheriya Print',fabric:'Cotton',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.2,reviews:289,isNew:false,isBest:false},
    {name:'Shibori Dyed Dupatta',price:1299,orig:1999,style:'Shibori',fabric:'Georgette',occasion:'Casual',colors:['#2E4A7E','#45B7D1','#4ECDC4'],rating:4.3,reviews:156,isNew:true,isBest:false},
    {name:'Gota Patti Embellished Dupatta',price:2199,orig:3499,style:'Gota Patti Border',fabric:'Georgette',occasion:'Wedding',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.6,reviews:89,isNew:false,isBest:true},
  ],
  nightwear: [
    {name:'Cotton Floral Printed Night Suit',price:699,orig:999,style:'Cotton Night Suit',fabric:'Cotton',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#F5A0C8'],rating:4.4,reviews:412,isNew:false,isBest:true},
    {name:'Satin Solid PJ Set',price:999,orig:1599,style:'Satin PJs',fabric:'Silk',occasion:'Casual',colors:['#8B1A4A','#2E4A7E','#1A7A4A'],rating:4.5,reviews:287,isNew:true,isBest:false},
    {name:'Maxi Length Cotton Nighty',price:599,orig:899,style:'Maxi Nighty',fabric:'Cotton',occasion:'Casual',colors:['#FFFFFF','#F5E6EE','#FFF5E6'],rating:4.3,reviews:534,isNew:false,isBest:true},
    {name:'Kaftan Style Lounge Dress',price:1299,orig:1999,style:'Kaftan Nightwear',fabric:'Rayon',occasion:'Casual',colors:['#4ECDC4','#CC6600','#8B1A4A'],rating:4.4,reviews:198,isNew:true,isBest:false},
    {name:'Polka Dot Shorts PJ Set',price:799,orig:1199,style:'Shorts Set',fabric:'Cotton',occasion:'Casual',colors:['#FF6B6B','#FFFFFF','#2E4A7E'],rating:4.2,reviews:312,isNew:false,isBest:false},
    {name:'Silk Satin Wrap Robe',price:1799,orig:2999,style:'Wrap Robe',fabric:'Silk',occasion:'Casual',colors:['#8B1A4A','#CC3333','#6B2FA0'],rating:4.6,reviews:89,isNew:true,isBest:false},
    {name:'Striped Track Suit Lounge Set',price:1199,orig:1799,style:'Track Suit',fabric:'Cotton',occasion:'Casual',colors:['#2E4A7E','#333333','#FFFFFF'],rating:4.3,reviews:245,isNew:false,isBest:false},
    {name:'Lace Trim V-Neck Nightdress',price:999,orig:1499,style:'V-Neck',fabric:'Cotton',occasion:'Casual',colors:['#FFFFFF','#F5E6EE','#FFF0F5'],rating:4.5,reviews:178,isNew:false,isBest:true},
    {name:'Lounge Pants & Tee Set',price:1099,orig:1699,style:'Lounge Pants',fabric:'Cotton',occasion:'Casual',colors:['#4ECDC4','#333333','#CC3333'],rating:4.1,reviews:367,isNew:true,isBest:false},
    {name:'Flannel Checks Winter Night Suit',price:1399,orig:2199,style:'Checks Pattern',fabric:'Cotton',occasion:'Casual',colors:['#CC3333','#FFFFFF','#2E4A7E'],rating:4.4,reviews:134,isNew:false,isBest:false},
    {name:'Embroidered Neckline Nighty',price:799,orig:1199,style:'Embroidered Neckline',fabric:'Cotton',occasion:'Casual',colors:['#8B1A4A','#F5E6EE','#FFFFFF'],rating:4.2,reviews:289,isNew:false,isBest:false},
    {name:'Premium Sleepwear Gift Set',price:2499,orig:3999,style:'Satin PJs',fabric:'Silk',occasion:'Casual',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.7,reviews:67,isNew:true,isBest:true},
  ],
  'coord-sets': [
    {name:'Block Print Kurti Palazzo Co-ord',price:1799,orig:2999,style:'Kurti + Palazzo',fabric:'Cotton',occasion:'Casual',colors:['#CC6600','#1A7A4A','#CC3333'],rating:4.4,reviews:267,isNew:false,isBest:true},
    {name:'Silk Top & Skirt Co-ord Set',price:3499,orig:5999,style:'Top + Skirt',fabric:'Silk',occasion:'Party',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.6,reviews:98,isNew:true,isBest:false},
    {name:'Linen Shirt & Pants Office Set',price:2199,orig:3499,style:'Shirt + Pants',fabric:'Linen',occasion:'Office',colors:['#333333','#2E4A7E','#555555'],rating:4.3,reviews:187,isNew:false,isBest:false},
    {name:'Embroidered Blazer Set Ethnic',price:4499,orig:7499,style:'Blazer Set',fabric:'Silk',occasion:'Party',colors:['#8B1A4A','#C9A84C'],rating:4.7,reviews:54,isNew:false,isBest:true},
    {name:'Crop Top & Lehenga Co-ord',price:3999,orig:6499,style:'Crop Top + Lehenga',fabric:'Georgette',occasion:'Wedding',colors:['#CC3333','#F5A0C8','#8B1A4A'],rating:4.5,reviews:87,isNew:true,isBest:false},
    {name:'Floral Print Matching Co-ord',price:1499,orig:2299,style:'Floral Print',fabric:'Rayon',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#CC6600'],rating:4.2,reviews:312,isNew:true,isBest:false},
    {name:'Shibori Dyed Matching Set',price:1999,orig:3199,style:'Shibori Set',fabric:'Cotton',occasion:'Casual',colors:['#2E4A7E','#45B7D1','#4ECDC4'],rating:4.1,reviews:189,isNew:false,isBest:false},
    {name:'Bandhani Print Co-ord Set',price:1699,orig:2699,style:'Bandhani Set',fabric:'Cotton',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.3,reviews:234,isNew:false,isBest:false},
    {name:'Wedding Guest Festive Co-ord',price:4999,orig:8499,style:'Wedding Guest',fabric:'Net',occasion:'Wedding',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.6,reviews:72,isNew:false,isBest:true},
    {name:'Indo-Western Fusion Co-ord',price:2999,orig:4999,style:'Indo-Western',fabric:'Crepe',occasion:'Party',colors:['#6B2FA0','#8B1A4A','#CC3333'],rating:4.4,reviews:134,isNew:true,isBest:false},
    {name:'Solid Linen Casual Co-ord',price:1299,orig:1999,style:'Linen Set',fabric:'Linen',occasion:'Casual',colors:['#555555','#FFFFFF','#F0E8D0'],rating:4.2,reviews:289,isNew:false,isBest:false},
    {name:'Geometric Print Matching Set',price:2499,orig:3999,style:'Geometric Pattern',fabric:'Crepe',occasion:'Office',colors:['#333333','#2E4A7E','#CC3333'],rating:4.3,reviews:156,isNew:true,isBest:false},
  ],
  churidar: [
    {name:'Classic Cotton Churidar Set',price:1299,orig:1999,style:'Classic Churidar',fabric:'Cotton',occasion:'Casual',colors:['#8B1A4A','#2E4A7E','#1A7A4A'],rating:4.3,reviews:287,isNew:false,isBest:true},
    {name:'Chikankari Churidar Kurta',price:2499,orig:3999,style:'Chikankari Work',fabric:'Cotton',occasion:'Casual',colors:['#FFFFFF','#F5E6EE'],rating:4.6,reviews:134,isNew:false,isBest:true},
    {name:'Silk Festive Churidar Set',price:3499,orig:5499,style:'Silk Blend Set',fabric:'Silk',occasion:'Festive',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.7,reviews:67,isNew:false,isBest:false},
    {name:'Block Print Casual Churidar',price:999,orig:1499,style:'Block Print',fabric:'Cotton',occasion:'Casual',colors:['#CC6600','#CC3333','#1A7A4A'],rating:4.1,reviews:356,isNew:true,isBest:false},
    {name:'Mirror Work Festive Churidar',price:2199,orig:3499,style:'Mirror Work',fabric:'Cotton',occasion:'Festive',colors:['#8B1A4A','#CC3333','#C9A84C'],rating:4.4,reviews:98,isNew:false,isBest:false},
    {name:'Zari Border Silk Churidar',price:4499,orig:7499,style:'Zari Border',fabric:'Silk',occasion:'Wedding',colors:['#C9A84C','#8B1A4A'],rating:4.8,reviews:43,isNew:false,isBest:true},
    {name:'Digital Print Crepe Churidar',price:1699,orig:2699,style:'Digital Print',fabric:'Crepe',occasion:'Casual',colors:['#4ECDC4','#CC3333','#6B2FA0'],rating:4.2,reviews:212,isNew:true,isBest:false},
    {name:'Phulkari Embroidery Churidar',price:2999,orig:4999,style:'Phulkari Embroidery',fabric:'Cotton',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.5,reviews:87,isNew:false,isBest:false},
    {name:'Office Wear Straight Churidar',price:1199,orig:1799,style:'Office Wear',fabric:'Cotton',occasion:'Office',colors:['#2E4A7E','#333333','#555555'],rating:4.3,reviews:312,isNew:false,isBest:true},
    {name:'Bandhani Festive Churidar',price:1499,orig:2299,style:'Bandhani',fabric:'Cotton',occasion:'Festive',colors:['#CC3333','#CC6600','#8B1A4A'],rating:4.2,reviews:178,isNew:false,isBest:false},
    {name:'Festive A-Line Churidar Set',price:2799,orig:4499,style:'A-Line Top',fabric:'Georgette',occasion:'Festive',colors:['#8B1A4A','#6B2FA0','#CC3333'],rating:4.5,reviews:112,isNew:true,isBest:false},
    {name:'Tie-Dye Casual Churidar',price:899,orig:1399,style:'Casual Set',fabric:'Rayon',occasion:'Casual',colors:['#4ECDC4','#45B7D1','#FF6B6B'],rating:4.0,reviews:289,isNew:true,isBest:false},
  ],
  'dhoti-style': [
    {name:'Silk Dhoti Kurta Festive Set',price:3999,orig:6499,style:'Dhoti Kurta Set',fabric:'Silk',occasion:'Festive',colors:['#C9A84C','#8B1A4A','#CC6600'],rating:4.5,reviews:87,isNew:false,isBest:true},
    {name:'Cotton Modern Dhoti Pants',price:1299,orig:1999,style:'Dhoti Pants',fabric:'Cotton',occasion:'Casual',colors:['#FFFFFF','#F0E8D0','#333333'],rating:4.2,reviews:234,isNew:true,isBest:false},
    {name:'Georgette Pre-Stitched Dhoti Saree',price:2499,orig:3999,style:'Dhoti Saree',fabric:'Georgette',occasion:'Party',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.4,reviews:156,isNew:false,isBest:false},
    {name:'Dhoti Style Lehenga Set',price:5999,orig:9999,style:'Dhoti Lehenga',fabric:'Silk',occasion:'Wedding',colors:['#CC3333','#C9A84C','#8B1A4A'],rating:4.6,reviews:54,isNew:true,isBest:true},
    {name:'Fusion Dhoti Jumpsuit',price:2999,orig:4999,style:'Fusion Dhoti',fabric:'Crepe',occasion:'Party',colors:['#6B2FA0','#CC3333','#1A2A7A'],rating:4.3,reviews:112,isNew:false,isBest:false},
    {name:'Embroidered Dhoti Suit Set',price:4499,orig:7499,style:'Embroidered',fabric:'Silk',occasion:'Wedding',colors:['#C9A84C','#8B1A4A'],rating:4.7,reviews:43,isNew:false,isBest:true},
    {name:'Ikat Print Dhoti Style',price:1799,orig:2799,style:'Ikat Pattern',fabric:'Cotton',occasion:'Casual',colors:['#2E4A7E','#CC3333','#CC6600'],rating:4.2,reviews:198,isNew:false,isBest:false},
    {name:'Bandhani Dhoti Festive Wear',price:1999,orig:3199,style:'Bandhani',fabric:'Georgette',occasion:'Festive',colors:['#CC3333','#CC6600','#2E4A7E'],rating:4.3,reviews:145,isNew:false,isBest:false},
    {name:'Border Detail Dhoti Pants Set',price:2199,orig:3499,style:'Border Detail',fabric:'Linen',occasion:'Casual',colors:['#F0E8D0','#C9A84C','#8B1A4A'],rating:4.1,reviews:167,isNew:true,isBest:false},
    {name:'Crinkled Dhoti Style Set',price:1499,orig:2299,style:'Crinkled Dhoti',fabric:'Georgette',occasion:'Party',colors:['#8B1A4A','#6B2FA0','#CC3333'],rating:4.3,reviews:134,isNew:true,isBest:false},
    {name:'Traditional Pleated Dhoti Suit',price:3499,orig:5499,style:'Pleated Style',fabric:'Silk',occasion:'Wedding',colors:['#CC6600','#C9A84C','#8B1A4A'],rating:4.5,reviews:67,isNew:false,isBest:false},
    {name:'Party Wear Draped Dhoti Set',price:2799,orig:4499,style:'Draped Style',fabric:'Crepe',occasion:'Party',colors:['#6B2FA0','#8B1A4A','#CC3333'],rating:4.4,reviews:89,isNew:false,isBest:true},
  ],
  'fusion-wear': [
    {name:'Ethnic Embroidered Blazer',price:3999,orig:6499,style:'Ethnic Blazer',fabric:'Silk',occasion:'Office',colors:['#8B1A4A','#C9A84C','#1A2A7A'],rating:4.5,reviews:87,isNew:false,isBest:true},
    {name:'Cape Dress Indo-Western',price:4499,orig:7499,style:'Cape Dress',fabric:'Georgette',occasion:'Party',colors:['#6B2FA0','#CC3333','#8B1A4A'],rating:4.6,reviews:54,isNew:true,isBest:false},
    {name:'Saree Gown Draped Fusion',price:5999,orig:9999,style:'Saree Gown',fabric:'Net',occasion:'Wedding',colors:['#8B1A4A','#C9A84C'],rating:4.7,reviews:43,isNew:false,isBest:true},
    {name:'Printed Ethnic Jumpsuit',price:2999,orig:4999,style:'Jumpsuit Ethnic',fabric:'Crepe',occasion:'Party',colors:['#CC3333','#6B2FA0','#2E4A7E'],rating:4.3,reviews:123,isNew:true,isBest:false},
    {name:'Jacket Kurta Fusion Set',price:3499,orig:5799,style:'Jacket Kurta',fabric:'Cotton Silk',occasion:'Festive',colors:['#CC6600','#8B1A4A','#C9A84C'],rating:4.4,reviews:98,isNew:false,isBest:false},
    {name:'Pant Saree Pre-Stitched',price:4999,orig:8499,style:'Pant Saree',fabric:'Georgette',occasion:'Wedding',colors:['#2E4A7E','#8B1A4A','#C9A84C'],rating:4.5,reviews:72,isNew:false,isBest:false},
    {name:'Asymmetric Hem Ethnic Dress',price:2499,orig:3999,style:'Asymmetric Hem',fabric:'Rayon',occasion:'Casual',colors:['#FF6B6B','#4ECDC4','#CC6600'],rating:4.2,reviews:189,isNew:true,isBest:false},
    {name:'Off-Shoulder Ethnic Crop Top',price:1799,orig:2999,style:'Off-Shoulder Ethnic',fabric:'Georgette',occasion:'Party',colors:['#8B1A4A','#CC3333','#6B2FA0'],rating:4.3,reviews:145,isNew:false,isBest:false},
    {name:'Modern Anarkali Fusion Gown',price:5499,orig:8999,style:'Modern Anarkali',fabric:'Net',occasion:'Wedding',colors:['#6B2FA0','#8B1A4A','#C9A84C'],rating:4.6,reviews:61,isNew:true,isBest:true},
    {name:'Tiered Maxi Ethnic Dress',price:2199,orig:3499,style:'Tiered Dress',fabric:'Georgette',occasion:'Festive',colors:['#CC3333','#F5A0C8','#8B1A4A'],rating:4.3,reviews:167,isNew:false,isBest:false},
    {name:'Sheer Overlay Festive Suit',price:3999,orig:6499,style:'Sheer Overlay',fabric:'Net',occasion:'Party',colors:['#8B1A4A','#C9A84C','#FFFFFF'],rating:4.5,reviews:84,isNew:false,isBest:false},
    {name:'Indo-Western Co-ord Fusion',price:4499,orig:7499,style:'Co-ord Fusion',fabric:'Silk',occasion:'Party',colors:['#2E4A7E','#8B1A4A','#CC6600'],rating:4.4,reviews:73,isNew:true,isBest:true},
  ],
  bridal: [
    {name:'Heavy Zardozi Bridal Lehenga',price:34999,orig:59999,style:'Zardozi Bridal',fabric:'Silk',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:5.0,reviews:12,isNew:false,isBest:true},
    {name:'Banarasi Red Bridal Saree',price:18999,orig:32999,style:'Banarasi Bridal',fabric:'Banarasi',occasion:'Bridal',colors:['#CC3333','#C9A84C'],rating:4.9,reviews:19,isNew:false,isBest:true},
    {name:'Velvet Kundan Bridal Set',price:28999,orig:49999,style:'Kundan Work',fabric:'Velvet',occasion:'Bridal',colors:['#8B1A4A','#C9A84C','#6B2FA0'],rating:4.9,reviews:15,isNew:true,isBest:true},
    {name:'Kanjeevaram Bridal Saree',price:24999,orig:44999,style:'Kanjeevaram',fabric:'Silk',occasion:'Bridal',colors:['#CC3333','#1A7A4A','#C9A84C'],rating:5.0,reviews:8,isNew:false,isBest:true},
    {name:'Gota Patti Rajasthani Bridal',price:21999,orig:38999,style:'Gota Patti Bridal',fabric:'Silk',occasion:'Bridal',colors:['#CC6600','#C9A84C','#8B1A4A'],rating:4.8,reviews:21,isNew:false,isBest:true},
    {name:'Sangeet Mirror Work Lehenga',price:11999,orig:19999,style:'Mirror Work Bridal',fabric:'Net',occasion:'Wedding',colors:['#CC3333','#CC6600','#C9A84C'],rating:4.7,reviews:34,isNew:true,isBest:false},
    {name:'Pastel Pink Bridal Lehenga',price:19999,orig:34999,style:'Pastel Bridal',fabric:'Net',occasion:'Bridal',colors:['#F5A0C8','#FFFFFF','#C9A84C'],rating:4.8,reviews:28,isNew:false,isBest:true},
    {name:'Gold & Maroon Reception Gown',price:14999,orig:24999,style:'Reception Gown',fabric:'Georgette',occasion:'Wedding',colors:['#C9A84C','#8B1A4A'],rating:4.7,reviews:31,isNew:false,isBest:false},
    {name:'Sequence Work Engagement Outfit',price:9999,orig:16999,style:'Sequence Work',fabric:'Net',occasion:'Wedding',colors:['#C9A84C','#FFFFFF','#8B1A4A'],rating:4.6,reviews:45,isNew:true,isBest:false},
    {name:'Mehendi Yellow Festive Set',price:6999,orig:11999,style:'Haldi Outfit',fabric:'Georgette',occasion:'Wedding',colors:['#CC6600','#F5D070','#1A7A4A'],rating:4.5,reviews:56,isNew:false,isBest:false},
    {name:'Polki Embellished Bridal Lehenga',price:32999,orig:54999,style:'Polki Embellishment',fabric:'Silk',occasion:'Bridal',colors:['#8B1A4A','#C9A84C'],rating:4.9,reviews:11,isNew:false,isBest:true},
    {name:'Raw Silk Sangeet Lehenga',price:8999,orig:14999,style:'Raw Silk',fabric:'Silk',occasion:'Wedding',colors:['#CC3333','#8B1A4A','#6B2FA0'],rating:4.6,reviews:43,isNew:true,isBest:false},
  ],
};

/* ---- Build flat product list with IDs ---- */
let ALL_PRODUCTS = [];
Object.entries(RAW_PRODUCTS).forEach(([cat, products]) => {
  products.forEach((p, i) => {
    ALL_PRODUCTS.push({
      ...p,
      id: `${cat}-${i + 1}`,
      category: cat,
      sizes: ['XS','S','M','L','XL','XXL'],
      selectedSize: 'M',
      selectedColor: p.colors[0],
      discount: Math.round((1 - p.price / p.orig) * 100),
    });
  });
});

/* ===================== STATE ===================== */
let activeCategory = 'all';
let activeFilters = {
  styles: [],
  sizes: [],
  colors: [],
  fabrics: [],
  occasions: [],
  priceMax: 50000,
  priceMin: 0,
  rating: 0,
  onlyNew: false,
  onlyBest: false,
  onlyDiscount: false,
  sort: 'featured',
};
let shownCount = 12;
const PAGE_SIZE = 12;
let filteredProducts = [...ALL_PRODUCTS];

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ once: true, duration: 600 });
  setupCategoryTabs();
  setupFilterAccordions();
  setupFilterListeners();
  setupCartDrawer();
  setupQuickView();
  setupLoginModal();
  setupViewToggle();
  updateStyleOptions('all');
  applyFiltersAndRender();
  updateCartDrawer();
});

/* ===================== CATEGORY TABS ===================== */
function setupCategoryTabs() {
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category;
      updateStyleOptions(activeCategory);
      activeFilters.styles = [];
      shownCount = PAGE_SIZE;
      applyFiltersAndRender();
    });
  });
}

function updateStyleOptions(catId) {
  const cat = CATEGORIES.find(c => c.id === catId);
  const opts = cat ? cat.styleOptions : [];
  const container = document.getElementById('styleOptions');
  if (!opts.length) {
    container.innerHTML = '<p style="font-size:0.78rem;color:var(--grey)">Select a category to see style options</p>';
    return;
  }
  container.innerHTML = opts.map(o => `
    <label class="style-check-opt">
      <input type="checkbox" value="${o}" onchange="onStyleChange(this)" />
      ${o}
    </label>
  `).join('');
}

window.onStyleChange = function(el) {
  const val = el.value;
  if (el.checked) { activeFilters.styles.push(val); }
  else { activeFilters.styles = activeFilters.styles.filter(s => s !== val); }
  applyFiltersAndRender();
};

/* ===================== FILTER ACCORDIONS ===================== */
function setupFilterAccordions() {
  document.querySelectorAll('.filter-group-title').forEach(btn => {
    const group = btn.closest('.filter-group');
    group.classList.add('open'); // start open
    btn.addEventListener('click', () => {
      group.classList.toggle('open');
    });
  });
}

/* ===================== FILTER LISTENERS ===================== */
function setupFilterListeners() {
  // Sort radios
  document.querySelectorAll('input[name="sort"]').forEach(r => {
    r.addEventListener('change', () => { activeFilters.sort = r.value; applyFiltersAndRender(); });
  });

  // Rating
  document.querySelectorAll('input[name="rating"]').forEach(r => {
    r.addEventListener('change', () => { activeFilters.rating = parseFloat(r.value); applyFiltersAndRender(); });
  });

  // Price range
  const priceRange = document.getElementById('priceRange');
  const priceMax = document.getElementById('priceMax');
  const priceMin = document.getElementById('priceMin');
  priceRange.addEventListener('input', () => {
    activeFilters.priceMax = parseInt(priceRange.value);
    priceMax.value = priceRange.value;
    applyFiltersAndRender();
  });
  priceMax.addEventListener('input', () => {
    activeFilters.priceMax = parseInt(priceMax.value) || 50000;
    priceRange.value = activeFilters.priceMax;
    applyFiltersAndRender();
  });
  priceMin.addEventListener('input', () => {
    activeFilters.priceMin = parseInt(priceMin.value) || 0;
    applyFiltersAndRender();
  });

  // Size chips
  document.querySelectorAll('.size-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const s = btn.dataset.size;
      if (activeFilters.sizes.includes(s)) activeFilters.sizes = activeFilters.sizes.filter(x => x !== s);
      else activeFilters.sizes.push(s);
      applyFiltersAndRender();
    });
  });

  // Color swatches
  document.querySelectorAll('.color-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      sw.classList.toggle('active');
      const c = sw.dataset.color;
      if (activeFilters.colors.includes(c)) activeFilters.colors = activeFilters.colors.filter(x => x !== c);
      else activeFilters.colors.push(c);
      applyFiltersAndRender();
    });
  });

  // Fabric checkboxes
  document.querySelectorAll('#fabricFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
      activeFilters.fabrics = [...document.querySelectorAll('#fabricFilter input:checked')].map(x => x.value);
      applyFiltersAndRender();
    });
  });

  // Occasion checkboxes
  document.querySelectorAll('#occasionFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
      activeFilters.occasions = [...document.querySelectorAll('#occasionFilter input:checked')].map(x => x.value);
      applyFiltersAndRender();
    });
  });

  // New / Bestseller / Discount
  document.getElementById('filterNew').addEventListener('change', e => { activeFilters.onlyNew = e.target.checked; applyFiltersAndRender(); });
  document.getElementById('filterBestseller').addEventListener('change', e => { activeFilters.onlyBest = e.target.checked; applyFiltersAndRender(); });
  document.getElementById('filterDiscount').addEventListener('change', e => { activeFilters.onlyDiscount = e.target.checked; applyFiltersAndRender(); });

  // Clear all
  document.getElementById('clearAllFilters').addEventListener('click', clearAllFilters);

  // Load more
  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    shownCount += PAGE_SIZE;
    renderProducts();
  });

  // Sort desktop
  document.getElementById('sortSelectDesktop').addEventListener('change', e => {
    activeFilters.sort = e.target.value;
    document.querySelector(`input[name="sort"][value="${e.target.value}"]`).checked = true;
    applyFiltersAndRender();
  });

  // Mobile filter
  document.getElementById('mobileFilterBtn').addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.add('mob-open');
    document.getElementById('mobFilterOverlay').classList.add('active');
  });
  document.getElementById('mobFilterOverlay').addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.remove('mob-open');
    document.getElementById('mobFilterOverlay').classList.remove('active');
  });
}

function clearAllFilters() {
  activeFilters = { styles:[], sizes:[], colors:[], fabrics:[], occasions:[], priceMax:50000, priceMin:0, rating:0, onlyNew:false, onlyBest:false, onlyDiscount:false, sort:'featured' };
  document.getElementById('priceRange').value = 50000;
  document.getElementById('priceMax').value = 50000;
  document.getElementById('priceMin').value = 0;
  document.querySelectorAll('.size-chip-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('#fabricFilter input, #occasionFilter input').forEach(cb => cb.checked = false);
  document.querySelectorAll('#styleOptions input').forEach(cb => cb.checked = false);
  document.querySelectorAll('input[name="sort"]')[0].checked = true;
  document.querySelectorAll('input[name="rating"]')[0].checked = true;
  document.getElementById('filterNew').checked = false;
  document.getElementById('filterBestseller').checked = false;
  document.getElementById('filterDiscount').checked = false;
  shownCount = PAGE_SIZE;
  applyFiltersAndRender();
}

/* ===================== FILTER + RENDER ===================== */
function applyFiltersAndRender() {
  let products = activeCategory === 'all' ? [...ALL_PRODUCTS] : ALL_PRODUCTS.filter(p => p.category === activeCategory);

  if (activeFilters.styles.length) products = products.filter(p => activeFilters.styles.includes(p.style));
  if (activeFilters.sizes.length) products = products.filter(p => activeFilters.sizes.some(s => p.sizes.includes(s)));
  if (activeFilters.fabrics.length) products = products.filter(p => activeFilters.fabrics.some(f => p.fabric.includes(f)));
  if (activeFilters.occasions.length) products = products.filter(p => activeFilters.occasions.includes(p.occasion));
  products = products.filter(p => p.price >= activeFilters.priceMin && p.price <= activeFilters.priceMax);
  if (activeFilters.rating > 0) products = products.filter(p => p.rating >= activeFilters.rating);
  if (activeFilters.onlyNew) products = products.filter(p => p.isNew);
  if (activeFilters.onlyBest) products = products.filter(p => p.isBest);
  if (activeFilters.onlyDiscount) products = products.filter(p => p.discount >= 20);

  // Sort
  switch (activeFilters.sort) {
    case 'price-low': products.sort((a,b) => a.price - b.price); break;
    case 'price-high': products.sort((a,b) => b.price - a.price); break;
    case 'newest': products.sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    case 'rating': products.sort((a,b) => b.rating - a.rating); break;
    case 'discount': products.sort((a,b) => b.discount - a.discount); break;
  }

  filteredProducts = products;
  shownCount = PAGE_SIZE;
  renderProducts();
  updateActiveTagsBar();
  updateFilterBadge();
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const noRes = document.getElementById('noResults');
  const countEl = document.getElementById('resultsCount');
  const loadWrap = document.getElementById('loadMoreWrap');
  const shown = filteredProducts.slice(0, shownCount);

  countEl.textContent = `Showing ${Math.min(shownCount, filteredProducts.length)} of ${filteredProducts.length} products`;

  if (!filteredProducts.length) {
    grid.innerHTML = '';
    noRes.style.display = 'block';
    loadWrap.style.display = 'none';
    return;
  }
  noRes.style.display = 'none';
  loadWrap.style.display = shownCount < filteredProducts.length ? 'block' : 'none';
  document.getElementById('loadMoreBtn').disabled = shownCount >= filteredProducts.length;

  grid.innerHTML = shown.map(p => buildProductCard(p)).join('');
  attachCardEvents();
}

/* ===================== PRODUCT CARD HTML ===================== */
function buildProductCard(p) {
  const [g1, g2] = CAT_GRADIENTS[p.category] || ['#8B1A4A','#E8B4C0'];
  const emoji = CAT_EMOJI[p.category] || '👗';
  const stars = buildStars(p.rating);
  const colorDots = p.colors.slice(0,4).map((c,i) => `<span class="color-dot${i===0?' selected':''}" style="background:${c}" data-color="${c}"></span>`).join('');
  const moreDots = p.colors.length > 4 ? `<span class="more-colors">+${p.colors.length-4}</span>` : '';
  const inWish = SheetalCart.isInWishlist(p.id);
  const catName = CATEGORIES.find(c => c.id === p.category)?.name || p.category;

  return `
  <div class="product-card" data-id="${p.id}">
    <div class="product-card-image">
      <div class="product-img-placeholder" style="background:linear-gradient(135deg,${g1},${g2})">
        ${emoji}
      </div>
      <div class="product-badges">
        ${p.isNew ? '<span class="badge badge-new">New</span>' : ''}
        ${p.isBest ? '<span class="badge badge-bestseller">Bestseller</span>' : ''}
        ${p.discount >= 30 ? `<span class="badge badge-sale">-${p.discount}%</span>` : ''}
      </div>
      <div class="card-hover-actions">
        <button class="card-action-btn btn-wish${inWish?' wishlisted':''}" data-id="${p.id}" title="Wishlist">
          <i class="fa${inWish?'s':'r'} fa-heart"></i>
        </button>
        <button class="card-action-btn btn-qv" data-id="${p.id}" title="Quick View">
          <i class="fas fa-eye"></i>
        </button>
      </div>
      <div class="card-add-overlay btn-add-quick" data-id="${p.id}">
        <i class="fas fa-shopping-bag"></i> Quick Add to Cart
      </div>
    </div>
    <div class="product-card-info">
      <div class="product-card-category">${catName}</div>
      <h3 class="product-card-name">${p.name}</h3>
      <div class="product-card-rating">
        <span class="stars">${stars}</span>
        <span class="review-count">(${p.reviews})</span>
      </div>
      <div class="product-card-colors">
        ${colorDots}${moreDots}
      </div>
      <div class="product-card-sizes">
        ${p.sizes.map(s => `<span class="size-tag${s===p.selectedSize?' selected':''}" data-size="${s}">${s}</span>`).join('')}
      </div>
      <div class="product-card-price">
        <span class="price-current">${SheetalCart.fmt(p.price)}</span>
        <span class="price-original">${SheetalCart.fmt(p.orig)}</span>
        <span class="price-off">${p.discount}% off</span>
      </div>
      <div class="product-card-actions">
        <button class="btn-cart-action btn-add-cart" data-id="${p.id}">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
        <button class="btn-buy-action btn-buy-now" data-id="${p.id}">
          <i class="fas fa-bolt"></i> Buy Now
        </button>
      </div>
    </div>
  </div>`;
}

function buildStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/* ===================== CARD EVENTS ===================== */
function attachCardEvents() {
  // Size selection on card
  document.querySelectorAll('.size-tag').forEach(tag => {
    tag.addEventListener('click', e => {
      e.stopPropagation();
      const card = tag.closest('.product-card');
      card.querySelectorAll('.size-tag').forEach(t => t.classList.remove('selected'));
      tag.classList.add('selected');
      const pid = card.dataset.id;
      const prod = ALL_PRODUCTS.find(p => p.id === pid);
      if (prod) prod.selectedSize = tag.dataset.size;
    });
  });

  // Color selection on card
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', e => {
      e.stopPropagation();
      const card = dot.closest('.product-card');
      card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('selected'));
      dot.classList.add('selected');
      const pid = card.dataset.id;
      const prod = ALL_PRODUCTS.find(p => p.id === pid);
      if (prod) prod.selectedColor = dot.style.background;
    });
  });

  // Add to Cart button
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); addToCartById(btn.dataset.id, btn); });
  });

  // Quick add overlay
  document.querySelectorAll('.btn-add-quick').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); addToCartById(btn.dataset.id); });
  });

  // Buy Now
  document.querySelectorAll('.btn-buy-now').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCartById(btn.dataset.id);
      window.location.href = 'customize.html';
    });
  });

  // Wishlist
  document.querySelectorAll('.btn-wish').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const prod = ALL_PRODUCTS.find(p => p.id === btn.dataset.id);
      if (!prod) return;
      SheetalCart.toggleWishlist(prod);
      const inWish = SheetalCart.isInWishlist(prod.id);
      btn.classList.toggle('wishlisted', inWish);
      btn.innerHTML = `<i class="fa${inWish?'s':'r'} fa-heart"></i>`;
      showToast(inWish ? '❤️ Added to Wishlist' : 'Removed from Wishlist', 'info');
      updateWishlistBadge();
    });
  });

  // Quick view
  document.querySelectorAll('.btn-qv').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); openQuickView(btn.dataset.id); });
  });
}

function addToCartById(id, btnEl) {
  const prod = ALL_PRODUCTS.find(p => p.id === id);
  if (!prod) return;
  SheetalCart.addItem({ ...prod });
  if (btnEl) { btnEl.classList.add('added'); btnEl.innerHTML = '<i class="fas fa-check"></i> Added'; setTimeout(() => { btnEl.classList.remove('added'); btnEl.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart'; }, 2000); }
  updateCartDrawer();
  openCartDrawer();
  showToast(`✅ "${prod.name.slice(0,28)}..." added to cart`, 'success');
}

/* ===================== CART DRAWER ===================== */
function setupCartDrawer() {
  document.getElementById('cartNavBtn').addEventListener('click', () => { openCartDrawer(); });
  document.getElementById('closeCartDrawer').addEventListener('click', closeCartDrawer);
  document.getElementById('cartOverlay').addEventListener('click', closeCartDrawer);
}

function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
}

function updateCartDrawer() {
  const cart = SheetalCart.getCart();
  const body = document.getElementById('cartDrawerBody');
  const empty = document.getElementById('drawerEmpty');
  const footer = document.getElementById('cartDrawerFooter');
  const countEl = document.getElementById('drawerCount');
  const subtotalEl = document.getElementById('drawerSubtotal');
  const progressFill = document.getElementById('drawerProgressFill');
  const deliveryNote = document.getElementById('deliveryNote');

  countEl.textContent = SheetalCart.getCount();

  if (!cart.length) {
    body.innerHTML = '';
    body.appendChild(empty);
    empty.style.display = 'flex';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';
  subtotalEl.textContent = SheetalCart.fmt(SheetalCart.getTotal());

  const freeDeliveryThreshold = 999;
  const total = SheetalCart.getTotal();
  const progress = Math.min((total / freeDeliveryThreshold) * 100, 100);
  progressFill.style.width = progress + '%';
  if (total >= freeDeliveryThreshold) {
    deliveryNote.innerHTML = '<i class="fas fa-check-circle" style="color:#2E7D32"></i> You get <strong>FREE delivery!</strong>';
  } else {
    deliveryNote.innerHTML = `<i class="fas fa-truck"></i> Add ${SheetalCart.fmt(freeDeliveryThreshold - total)} more for FREE delivery`;
  }

  body.innerHTML = cart.map(item => {
    const [g1, g2] = CAT_GRADIENTS[item.category] || ['#8B1A4A','#E8B4C0'];
    const emoji = CAT_EMOJI[item.category] || '👗';
    const key = `${item.id}_${item.selectedSize}_${item.selectedColor}`;
    return `
    <div class="drawer-item" data-key="${key}">
      <div class="drawer-item-img">
        <div class="mini-placeholder" style="background:linear-gradient(135deg,${g1},${g2})">${emoji}</div>
      </div>
      <div class="drawer-item-info">
        <div class="drawer-item-name">${item.name}</div>
        <div class="drawer-item-meta">Size: ${item.selectedSize} &nbsp;|&nbsp; Qty: ${item.quantity}</div>
        <div class="drawer-item-bottom">
          <div class="qty-control-mini">
            <button class="qty-btn-mini drawer-qty-dec" data-id="${item.id}" data-size="${item.selectedSize}" data-color="${item.selectedColor}">−</button>
            <span class="qty-num-mini">${item.quantity}</span>
            <button class="qty-btn-mini drawer-qty-inc" data-id="${item.id}" data-size="${item.selectedSize}" data-color="${item.selectedColor}">+</button>
          </div>
          <span class="drawer-item-price">${SheetalCart.fmt(item.price * item.quantity)}</span>
        </div>
      </div>
      <button class="drawer-item-remove" data-id="${item.id}" data-size="${item.selectedSize}" data-color="${item.selectedColor}">
        <i class="fas fa-times"></i>
      </button>
    </div>`;
  }).join('');

  body.prepend(empty);

  // Drawer qty events
  body.querySelectorAll('.drawer-qty-dec').forEach(btn => {
    btn.addEventListener('click', () => {
      SheetalCart.updateQuantity(btn.dataset.id, btn.dataset.size, btn.dataset.color, SheetalCart.getCart().find(i => i.id === btn.dataset.id && i.selectedSize === btn.dataset.size)?.quantity - 1);
      updateCartDrawer();
    });
  });
  body.querySelectorAll('.drawer-qty-inc').forEach(btn => {
    btn.addEventListener('click', () => {
      SheetalCart.updateQuantity(btn.dataset.id, btn.dataset.size, btn.dataset.color, SheetalCart.getCart().find(i => i.id === btn.dataset.id && i.selectedSize === btn.dataset.size)?.quantity + 1);
      updateCartDrawer();
    });
  });
  body.querySelectorAll('.drawer-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      SheetalCart.removeItem(btn.dataset.id, btn.dataset.size, btn.dataset.color);
      updateCartDrawer();
      showToast('Item removed from cart', 'info');
    });
  });
}

/* ===================== QUICK VIEW MODAL ===================== */
function setupQuickView() {
  document.getElementById('closeQuickView').addEventListener('click', closeQuickView);
  document.getElementById('quickViewBackdrop').addEventListener('click', closeQuickView);
}

function openQuickView(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const [g1, g2] = CAT_GRADIENTS[p.category] || ['#8B1A4A','#E8B4C0'];
  const emoji = CAT_EMOJI[p.category] || '👗';
  const catName = CATEGORIES.find(c => c.id === p.category)?.name || '';

  document.getElementById('quickViewContent').innerHTML = `
    <div class="qv-image-side" style="background:linear-gradient(135deg,${g1},${g2})">
      <div class="qv-img-placeholder">${emoji}</div>
    </div>
    <div class="qv-info-side">
      <div class="qv-category">${catName}</div>
      <div class="qv-name">${p.name}</div>
      <div class="product-card-rating" style="margin:0">
        <span class="stars">${buildStars(p.rating)}</span>
        <span class="review-count">${p.rating} (${p.reviews} reviews)</span>
      </div>
      <div class="qv-price">
        <span class="qv-price-current">${SheetalCart.fmt(p.price)}</span>
        <span class="qv-price-original">${SheetalCart.fmt(p.orig)}</span>
        <span class="qv-price-off">${p.discount}% OFF</span>
      </div>
      <div>
        <div class="qv-label">Select Size</div>
        <div class="qv-sizes" id="qvSizes">
          ${p.sizes.map(s => `<button class="qv-size-btn${s===p.selectedSize?' selected':''}" data-size="${s}">${s}</button>`).join('')}
        </div>
      </div>
      <div>
        <div class="qv-label">Select Color</div>
        <div class="qv-colors" id="qvColors">
          ${p.colors.map((c,i) => `<div class="qv-color-dot${i===0?' selected':''}" style="background:${c}" data-color="${c}" title="${c}"></div>`).join('')}
        </div>
      </div>
      <div class="qv-actions">
        <button class="qv-cart-btn" data-id="${p.id}"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
        <button class="qv-buy-btn" data-id="${p.id}"><i class="fas fa-bolt"></i> Buy Now</button>
      </div>
      <div class="qv-features">
        <div class="qv-feature"><i class="fas fa-check-circle"></i> Fabric: ${p.fabric}</div>
        <div class="qv-feature"><i class="fas fa-check-circle"></i> Occasion: ${p.occasion}</div>
        <div class="qv-feature"><i class="fas fa-check-circle"></i> Style: ${p.style}</div>
        <div class="qv-feature"><i class="fas fa-truck"></i> Free delivery on orders above ₹999</div>
        <div class="qv-feature"><i class="fas fa-undo"></i> Easy 7-day returns</div>
      </div>
    </div>`;

  // size/color selection in quick view
  let qvSize = p.selectedSize, qvColor = p.selectedColor;
  document.querySelectorAll('.qv-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.qv-size-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected'); qvSize = btn.dataset.size;
    });
  });
  document.querySelectorAll('.qv-color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.qv-color-dot').forEach(d => d.classList.remove('selected'));
      dot.classList.add('selected'); qvColor = dot.dataset.color;
    });
  });
  document.querySelector('.qv-cart-btn').addEventListener('click', () => {
    SheetalCart.addItem({ ...p, selectedSize: qvSize, selectedColor: qvColor });
    updateCartDrawer(); closeQuickView(); openCartDrawer();
    showToast('✅ Added to cart!', 'success');
  });
  document.querySelector('.qv-buy-btn').addEventListener('click', () => {
    SheetalCart.addItem({ ...p, selectedSize: qvSize, selectedColor: qvColor });
    window.location.href = 'customize.html';
  });

  document.getElementById('quickViewBackdrop').classList.add('active');
  document.getElementById('quickViewModal').classList.add('active');
}

function closeQuickView() {
  document.getElementById('quickViewBackdrop').classList.remove('active');
  document.getElementById('quickViewModal').classList.remove('active');
}

/* ===================== LOGIN MODAL ===================== */
function setupLoginModal() {
  document.getElementById('loginNavBtn').addEventListener('click', () => {
    document.getElementById('loginBackdrop').classList.add('active');
    document.getElementById('loginModal').classList.add('active');
  });
  document.getElementById('closeLoginModal').addEventListener('click', closeLogin);
  document.getElementById('loginBackdrop').addEventListener('click', closeLogin);
  document.querySelectorAll('.login-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('loginForm').style.display = tab.dataset.tab === 'login' ? 'flex' : 'none';
      document.getElementById('registerForm').style.display = tab.dataset.tab === 'register' ? 'flex' : 'none';
    });
  });
  document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault(); showToast('✅ Signed in successfully!', 'success'); closeLogin();
  });
  document.getElementById('registerForm').addEventListener('submit', e => {
    e.preventDefault(); showToast('✅ Account created! Welcome!', 'success'); closeLogin();
  });
}
function closeLogin() {
  document.getElementById('loginBackdrop').classList.remove('active');
  document.getElementById('loginModal').classList.remove('active');
}

/* ===================== VIEW TOGGLE ===================== */
function setupViewToggle() {
  document.querySelectorAll('.view-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-toggle').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('productGrid');
      grid.className = btn.dataset.view === 'list' ? 'product-grid list-view' : 'product-grid grid-view';
    });
  });
}

/* ===================== ACTIVE TAGS ===================== */
function updateActiveTagsBar() {
  const bar = document.getElementById('activeTagsBar');
  const tags = [];
  if (activeCategory !== 'all') tags.push({ label: CATEGORIES.find(c => c.id === activeCategory)?.name, type: 'category' });
  activeFilters.styles.forEach(s => tags.push({ label: s, type: 'style' }));
  activeFilters.sizes.forEach(s => tags.push({ label: `Size: ${s}`, type: 'size' }));
  activeFilters.fabrics.forEach(f => tags.push({ label: f, type: 'fabric' }));
  activeFilters.occasions.forEach(o => tags.push({ label: o, type: 'occasion' }));
  if (activeFilters.priceMax < 50000) tags.push({ label: `Under ₹${activeFilters.priceMax.toLocaleString('en-IN')}`, type: 'price' });
  if (activeFilters.onlyNew) tags.push({ label: 'New Arrivals', type: 'new' });
  if (activeFilters.onlyBest) tags.push({ label: 'Bestsellers', type: 'best' });

  bar.innerHTML = tags.map(t => `<span class="active-tag"><i class="fas fa-times"></i> ${t.label}</span>`).join('');
}

function updateFilterBadge() {
  const count = activeFilters.styles.length + activeFilters.sizes.length + activeFilters.fabrics.length + activeFilters.occasions.length + activeFilters.colors.length + (activeFilters.onlyNew?1:0) + (activeFilters.onlyBest?1:0);
  const badge = document.getElementById('filterCountBadge');
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
  badge.textContent = count;
}

function updateWishlistBadge() {
  const count = SheetalCart.getWishlist().length;
  const badge = document.getElementById('wishlistBadge');
  if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none'; }
}

/* ===================== TOAST ===================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

window.addEventListener('cartUpdated', updateCartDrawer);
