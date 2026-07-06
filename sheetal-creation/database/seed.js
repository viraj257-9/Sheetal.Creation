/**
 * DATABASE SEED SCRIPT
 * Run: node database/seed.js
 * Seeds the MongoDB database with all 180 products and an admin user.
 */

require('dotenv').config({ path: require('path').join(__dirname, '../backend/.env') });
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sheetal_creation';

/* ---- Product Data (all 15 categories × 12 products) ---- */
const PRODUCTS = [
  // KURTIS
  {category:'kurtis',name:'Floral Embroidered A-Line Kurti',price:1299,originalPrice:1999,style:'A-Line',fabric:'Cotton',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Blue',hex:'#2E4A7E'},{name:'Green',hex:'#1A7A4A'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.5,reviewCount:124,isNew:false,isBestseller:false,stock:50},
  {category:'kurtis',name:'Bandhani Print Straight Kurti',price:799,originalPrice:1299,style:'Straight Cut',fabric:'Rayon',occasion:'Casual',colors:[{name:'Red',hex:'#CC3333'},{name:'Blue',hex:'#2E4A7E'}],sizes:['S','M','L','XL','XXL'],rating:4.2,reviewCount:89,isNew:true,isBestseller:false,stock:80},
  {category:'kurtis',name:'Mirror Work Chanderi Festive Kurti',price:2499,originalPrice:3999,style:'Anarkali',fabric:'Chanderi',occasion:'Festive',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:67,isNew:false,isBestseller:true,stock:30},
  {category:'kurtis',name:'Chikankari Lucknowi Long Kurti',price:1899,originalPrice:2999,style:'Straight Cut',fabric:'Cotton',occasion:'Casual',colors:[{name:'White',hex:'#FFFFFF'},{name:'Cream',hex:'#FFF5E6'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.6,reviewCount:203,isNew:false,isBestseller:true,stock:60},
  {category:'kurtis',name:'Block Print High-Low Kurti',price:999,originalPrice:1499,style:'High-Low Hem',fabric:'Cotton',occasion:'Casual',colors:[{name:'Orange',hex:'#CC6600'},{name:'Green',hex:'#1A7A4A'}],sizes:['S','M','L','XL','XXL'],rating:4.3,reviewCount:156,isNew:false,isBestseller:false,stock:70},
  {category:'kurtis',name:'Jacket Style Festive Kurti Set',price:3499,originalPrice:5999,style:'Jacket Kurti',fabric:'Silk Blend',occasion:'Wedding',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL'],rating:4.8,reviewCount:45,isNew:true,isBestseller:false,stock:25},
  {category:'kurtis',name:'Tie-Dye Casual Everyday Kurti',price:699,originalPrice:999,style:'Straight Cut',fabric:'Rayon',occasion:'Casual',colors:[{name:'Teal',hex:'#4ECDC4'},{name:'Coral',hex:'#FF6B6B'}],sizes:['XS','S','M','L','XL','XXL','3XL'],rating:4.1,reviewCount:234,isNew:true,isBestseller:false,stock:100},
  {category:'kurtis',name:'Zardozi Party Wear Kurti',price:3999,originalPrice:6999,style:'Anarkali',fabric:'Georgette',occasion:'Party',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Navy',hex:'#1A2A7A'}],sizes:['S','M','L','XL'],rating:4.9,reviewCount:28,isNew:false,isBestseller:true,stock:15},
  {category:'kurtis',name:'Cold Shoulder Printed Kurti',price:1099,originalPrice:1699,style:'Cold Shoulder',fabric:'Crepe',occasion:'Casual',colors:[{name:'Coral',hex:'#FF6B6B'},{name:'Blue',hex:'#2E4A7E'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.0,reviewCount:178,isNew:false,isBestseller:false,stock:65},
  {category:'kurtis',name:'Angrakha Style Ethnic Kurti',price:2199,originalPrice:3499,style:'Angrakha Style',fabric:'Cotton Silk',occasion:'Festive',colors:[{name:'Orange',hex:'#CC6600'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL','XXL'],rating:4.4,reviewCount:92,isNew:false,isBestseller:false,stock:40},
  {category:'kurtis',name:'Cape Style Designer Kurti Set',price:2799,originalPrice:4499,style:'Cape Back',fabric:'Georgette',occasion:'Party',colors:[{name:'Purple',hex:'#6B2FA0'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:61,isNew:true,isBestseller:false,stock:20},
  {category:'kurtis',name:'Straight Cut Office Wear Kurti',price:899,originalPrice:1299,style:'Straight Cut',fabric:'Cotton',occasion:'Office',colors:[{name:'Blue',hex:'#2E4A7E'},{name:'Black',hex:'#333333'},{name:'Grey',hex:'#555555'}],sizes:['XS','S','M','L','XL','XXL','3XL'],rating:4.2,reviewCount:315,isNew:false,isBestseller:true,stock:120},

  // SALWAR KAMEEZ
  {category:'salwar-kameez',name:'Patiala Cotton Suit with Dupatta',price:1499,originalPrice:2499,style:'Patiala Set',fabric:'Cotton',occasion:'Casual',colors:[{name:'Red',hex:'#CC3333'},{name:'Blue',hex:'#2E4A7E'}],sizes:['S','M','L','XL','XXL'],rating:4.3,reviewCount:187,isNew:false,isBestseller:true,stock:60},
  {category:'salwar-kameez',name:'Phulkari Embroidered Punjabi Set',price:2999,originalPrice:4999,style:'Phulkari Work',fabric:'Cotton',occasion:'Festive',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Orange',hex:'#CC6600'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:94,isNew:false,isBestseller:true,stock:35},
  {category:'salwar-kameez',name:'Pakistani Style Straight Suit',price:1899,originalPrice:2999,style:'Pakistani Style',fabric:'Chiffon',occasion:'Party',colors:[{name:'Cream',hex:'#FFF5E6'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.5,reviewCount:136,isNew:true,isBestseller:false,stock:45},
  {category:'salwar-kameez',name:'Palazzo Suit with Printed Dupatta',price:2199,originalPrice:3499,style:'Parallel Pants',fabric:'Rayon',occasion:'Casual',colors:[{name:'Teal',hex:'#4ECDC4'},{name:'Coral',hex:'#FF6B6B'}],sizes:['S','M','L','XL','XXL'],rating:4.2,reviewCount:98,isNew:false,isBestseller:false,stock:55},
  {category:'salwar-kameez',name:'Straight Cut Office Salwar Suit',price:1299,originalPrice:1999,style:'Straight Salwar',fabric:'Cotton',occasion:'Office',colors:[{name:'Blue',hex:'#2E4A7E'},{name:'Black',hex:'#333333'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.4,reviewCount:267,isNew:false,isBestseller:true,stock:90},
  {category:'salwar-kameez',name:'Chikankari Pakistani Set',price:3499,originalPrice:5999,style:'Chikankari Work',fabric:'Georgette',occasion:'Party',colors:[{name:'White',hex:'#FFFFFF'},{name:'Pink',hex:'#FFF0F5'}],sizes:['S','M','L','XL'],rating:4.8,reviewCount:52,isNew:false,isBestseller:false,stock:20},
  {category:'salwar-kameez',name:'Block Print Cotton Casual Suit',price:999,originalPrice:1499,style:'Block Print',fabric:'Cotton',occasion:'Casual',colors:[{name:'Orange',hex:'#CC6600'},{name:'Green',hex:'#1A7A4A'}],sizes:['S','M','L','XL','XXL','3XL'],rating:4.1,reviewCount:312,isNew:true,isBestseller:false,stock:100},
  {category:'salwar-kameez',name:'Anarkali Top with Sharara Set',price:2799,originalPrice:4499,style:'Gharara Set',fabric:'Georgette',occasion:'Wedding',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:73,isNew:false,isBestseller:false,stock:30},
  {category:'salwar-kameez',name:'Bandhani Rajasthani Suit Set',price:1599,originalPrice:2499,style:'Bandhani',fabric:'Cotton',occasion:'Festive',colors:[{name:'Red',hex:'#CC3333'},{name:'Orange',hex:'#CC6600'}],sizes:['S','M','L','XL','XXL'],rating:4.3,reviewCount:145,isNew:false,isBestseller:false,stock:50},
  {category:'salwar-kameez',name:'Mirror Work Party Wear Suit',price:3999,originalPrice:6999,style:'Mirror Work',fabric:'Silk',occasion:'Party',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:39,isNew:false,isBestseller:true,stock:15},
  {category:'salwar-kameez',name:'Tie-Dye Casual Kurta Set',price:1199,originalPrice:1899,style:'Tie-Dye',fabric:'Rayon',occasion:'Casual',colors:[{name:'Teal',hex:'#4ECDC4'},{name:'Coral',hex:'#FF6B6B'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.0,reviewCount:189,isNew:true,isBestseller:false,stock:75},
  {category:'salwar-kameez',name:'Zardozi Bridal Suit Set',price:7999,originalPrice:14999,style:'Zardozi Work',fabric:'Silk',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL'],rating:4.9,reviewCount:22,isNew:false,isBestseller:true,stock:10},

  // SAREES
  {category:'sarees',name:'Banarasi Silk Wedding Saree',price:8999,originalPrice:15999,style:'Banarasi Silk',fabric:'Banarasi',occasion:'Wedding',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['Custom'],rating:4.8,reviewCount:67,isNew:false,isBestseller:true,stock:20},
  {category:'sarees',name:'Kanjeevaram Silk Temple Saree',price:12999,originalPrice:22999,style:'Kanjeevaram Silk',fabric:'Silk',occasion:'Festive',colors:[{name:'Red',hex:'#CC3333'},{name:'Green',hex:'#1A7A4A'}],sizes:['Custom'],rating:4.9,reviewCount:43,isNew:false,isBestseller:true,stock:15},
  {category:'sarees',name:'Chanderi Cotton Silk Saree',price:3499,originalPrice:5499,style:'Chanderi Silk',fabric:'Chanderi',occasion:'Casual',colors:[{name:'Cream',hex:'#FFF5E6'},{name:'Pink',hex:'#F5E6EE'}],sizes:['Custom'],rating:4.5,reviewCount:112,isNew:true,isBestseller:false,stock:35},
  {category:'sarees',name:'Bandhani Georgette Festive Saree',price:1999,originalPrice:3499,style:'Bandhani Saree',fabric:'Georgette',occasion:'Festive',colors:[{name:'Red',hex:'#CC3333'},{name:'Orange',hex:'#CC6600'}],sizes:['Custom'],rating:4.3,reviewCount:198,isNew:false,isBestseller:false,stock:50},
  {category:'sarees',name:'Chikankari Lucknowi Georgette Saree',price:4999,originalPrice:8499,style:'Chikankari Saree',fabric:'Georgette',occasion:'Party',colors:[{name:'White',hex:'#FFFFFF'},{name:'Cream',hex:'#F5E6EE'}],sizes:['Custom'],rating:4.7,reviewCount:84,isNew:false,isBestseller:true,stock:25},
  {category:'sarees',name:'Pochampally Ikat Cotton Saree',price:2499,originalPrice:3999,style:'Pochampally Ikat',fabric:'Cotton',occasion:'Casual',colors:[{name:'Blue',hex:'#2E4A7E'},{name:'Red',hex:'#CC3333'}],sizes:['Custom'],rating:4.4,reviewCount:156,isNew:false,isBestseller:false,stock:40},
  {category:'sarees',name:'Paithani Silk Festive Saree',price:9999,originalPrice:18999,style:'Paithani Saree',fabric:'Silk',occasion:'Wedding',colors:[{name:'Green',hex:'#1A7A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['Custom'],rating:4.8,reviewCount:38,isNew:false,isBestseller:true,stock:12},
  {category:'sarees',name:'Chiffon Printed Casual Saree',price:1299,originalPrice:1999,style:'Chiffon Saree',fabric:'Chiffon',occasion:'Casual',colors:[{name:'Pink',hex:'#FF6B6B'},{name:'Teal',hex:'#4ECDC4'}],sizes:['Custom'],rating:4.1,reviewCount:287,isNew:true,isBestseller:false,stock:80},
  {category:'sarees',name:'Net Embroidered Party Saree',price:3999,originalPrice:6499,style:'Net Saree',fabric:'Net',occasion:'Party',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['Custom'],rating:4.6,reviewCount:72,isNew:false,isBestseller:false,stock:30},
  {category:'sarees',name:'Organza Sheer Floral Saree',price:5499,originalPrice:8999,style:'Organza Saree',fabric:'Net',occasion:'Wedding',colors:[{name:'Pink',hex:'#F5A0C8'},{name:'White',hex:'#FFFFFF'}],sizes:['Custom'],rating:4.7,reviewCount:49,isNew:true,isBestseller:false,stock:18},
  {category:'sarees',name:'Tant Cotton Handloom Saree',price:1499,originalPrice:2199,style:'Tant Saree',fabric:'Cotton',occasion:'Casual',colors:[{name:'White',hex:'#FFFFFF'},{name:'Cream',hex:'#F0E8D0'}],sizes:['Custom'],rating:4.2,reviewCount:234,isNew:false,isBestseller:false,stock:60},
  {category:'sarees',name:'Pre-Stitched Designer Saree',price:2799,originalPrice:4499,style:'Pre-stitched Saree',fabric:'Georgette',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Blue',hex:'#2E4A7E'}],sizes:['Custom'],rating:4.3,reviewCount:163,isNew:true,isBestseller:false,stock:45},

  // BLOUSES
  {category:'blouses',name:'Embroidered Boat Neck Blouse',price:799,originalPrice:1299,style:'Boat Neck',fabric:'Cotton',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Blue',hex:'#2E4A7E'}],sizes:['XS','S','M','L','XL','XXL','Custom'],rating:4.4,reviewCount:218,isNew:false,isBestseller:true,stock:70},
  {category:'blouses',name:'Backless Designer Silk Blouse',price:1499,originalPrice:2499,style:'Backless Blouse',fabric:'Silk',occasion:'Party',colors:[{name:'Red',hex:'#CC3333'},{name:'Gold',hex:'#C9A84C'}],sizes:['XS','S','M','L','XL','Custom'],rating:4.6,reviewCount:89,isNew:true,isBestseller:false,stock:35},
  {category:'blouses',name:'Bell Sleeve Brocade Blouse',price:999,originalPrice:1599,style:'Bell Sleeve',fabric:'Silk',occasion:'Festive',colors:[{name:'Gold',hex:'#C9A84C'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.3,reviewCount:134,isNew:false,isBestseller:false,stock:50},
  {category:'blouses',name:'High Neck Mirror Work Choli',price:1199,originalPrice:1999,style:'High Neck',fabric:'Cotton',occasion:'Festive',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Red',hex:'#CC3333'}],sizes:['XS','S','M','L','XL','Custom'],rating:4.5,reviewCount:167,isNew:false,isBestseller:true,stock:45},
  {category:'blouses',name:'Off-Shoulder Velvet Blouse',price:1799,originalPrice:2999,style:'Off-Shoulder',fabric:'Velvet',occasion:'Party',colors:[{name:'Purple',hex:'#6B2FA0'},{name:'Navy',hex:'#1A2A7A'}],sizes:['XS','S','M','L','XL'],rating:4.7,reviewCount:54,isNew:true,isBestseller:false,stock:25},
  {category:'blouses',name:'Halter Neck Zari Border Choli',price:899,originalPrice:1499,style:'Halter Neck',fabric:'Silk',occasion:'Wedding',colors:[{name:'Gold',hex:'#C9A84C'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['XS','S','M','L','XL','Custom'],rating:4.4,reviewCount:198,isNew:false,isBestseller:false,stock:55},
  {category:'blouses',name:'Puff Sleeve Printed Cotton Blouse',price:699,originalPrice:999,style:'Puff Sleeve',fabric:'Cotton',occasion:'Casual',colors:[{name:'Coral',hex:'#FF6B6B'},{name:'Teal',hex:'#4ECDC4'}],sizes:['XS','S','M','L','XL','XXL','3XL'],rating:4.1,reviewCount:342,isNew:true,isBestseller:false,stock:100},
  {category:'blouses',name:'Corset Style Bridal Choli',price:2999,originalPrice:4999,style:'Corset Style',fabric:'Silk',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['XS','S','M','L','XL','Custom'],rating:4.8,reviewCount:31,isNew:false,isBestseller:true,stock:15},
  {category:'blouses',name:'Sweetheart Neck Embellished Blouse',price:1399,originalPrice:2199,style:'Sweetheart Neck',fabric:'Net',occasion:'Wedding',colors:[{name:'White',hex:'#FFFFFF'},{name:'Gold',hex:'#C9A84C'}],sizes:['XS','S','M','L','XL'],rating:4.5,reviewCount:112,isNew:false,isBestseller:false,stock:40},
  {category:'blouses',name:'Tie-up Back Fancy Blouse',price:1099,originalPrice:1699,style:'Tie-up Back',fabric:'Georgette',occasion:'Party',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['XS','S','M','L','XL'],rating:4.3,reviewCount:178,isNew:false,isBestseller:false,stock:45},
  {category:'blouses',name:'Cold Shoulder Lace Blouse',price:849,originalPrice:1299,style:'Cold Shoulder',fabric:'Net',occasion:'Casual',colors:[{name:'White',hex:'#FFFFFF'},{name:'Cream',hex:'#F5E6EE'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.2,reviewCount:245,isNew:true,isBestseller:false,stock:60},
  {category:'blouses',name:'Bishop Sleeve Festive Blouse',price:1299,originalPrice:1999,style:'Bishop Sleeve',fabric:'Chanderi',occasion:'Festive',colors:[{name:'Orange',hex:'#CC6600'},{name:'Gold',hex:'#C9A84C'}],sizes:['XS','S','M','L','XL','Custom'],rating:4.4,reviewCount:89,isNew:false,isBestseller:false,stock:35},

  // LEHENGA
  {category:'lehenga',name:'Bridal Circular Zari Lehenga',price:18999,originalPrice:34999,style:'Circular Lehenga',fabric:'Silk',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:4.9,reviewCount:24,isNew:false,isBestseller:true,stock:8},
  {category:'lehenga',name:'Sangeet Sequin Lehenga Choli',price:8999,originalPrice:14999,style:'Sangeet Outfit',fabric:'Net',occasion:'Wedding',colors:[{name:'Red',hex:'#CC3333'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:56,isNew:true,isBestseller:false,stock:15},
  {category:'lehenga',name:'Mirror Work Festive Lehenga',price:6999,originalPrice:11999,style:'Mirror Work',fabric:'Cotton',occasion:'Festive',colors:[{name:'Orange',hex:'#CC6600'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL','XXL'],rating:4.6,reviewCount:78,isNew:false,isBestseller:true,stock:20},
  {category:'lehenga',name:'Mermaid Style Party Lehenga',price:5499,originalPrice:8999,style:'Mermaid Silhouette',fabric:'Georgette',occasion:'Party',colors:[{name:'Purple',hex:'#6B2FA0'},{name:'Navy',hex:'#1A2A7A'}],sizes:['S','M','L','XL'],rating:4.5,reviewCount:93,isNew:false,isBestseller:false,stock:18},
  {category:'lehenga',name:'Gota Patti Rajasthani Lehenga',price:7999,originalPrice:13999,style:'Gota Patti',fabric:'Silk',occasion:'Wedding',colors:[{name:'Orange',hex:'#CC6600'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:4.8,reviewCount:41,isNew:false,isBestseller:true,stock:12},
  {category:'lehenga',name:'Tiered Ruffle Lehenga Set',price:4999,originalPrice:8499,style:'Tiered Lehenga',fabric:'Georgette',occasion:'Party',colors:[{name:'Pink',hex:'#FF6B6B'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL','XXL'],rating:4.4,reviewCount:112,isNew:true,isBestseller:false,stock:22},
  {category:'lehenga',name:'Kundan Velvet Bridal Lehenga',price:24999,originalPrice:44999,style:'Kundan Embellished',fabric:'Velvet',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL','Custom'],rating:5.0,reviewCount:17,isNew:false,isBestseller:true,stock:5},
  {category:'lehenga',name:'A-Line Cotton Casual Lehenga',price:2999,originalPrice:4999,style:'A-Line Lehenga',fabric:'Cotton',occasion:'Festive',colors:[{name:'Green',hex:'#1A7A4A'},{name:'Red',hex:'#CC3333'}],sizes:['S','M','L','XL','XXL','3XL'],rating:4.2,reviewCount:187,isNew:true,isBestseller:false,stock:45},
  {category:'lehenga',name:'Palazzo Style Lehenga Set',price:3999,originalPrice:6499,style:'Palazzo Lehenga',fabric:'Rayon',occasion:'Party',colors:[{name:'Teal',hex:'#4ECDC4'},{name:'Orange',hex:'#CC6600'}],sizes:['S','M','L','XL','XXL'],rating:4.3,reviewCount:134,isNew:false,isBestseller:false,stock:30},
  {category:'lehenga',name:'Dhoti Style Indo-Lehenga',price:5999,originalPrice:9999,style:'Dhoti Lehenga',fabric:'Georgette',occasion:'Wedding',colors:[{name:'Gold',hex:'#C9A84C'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:67,isNew:true,isBestseller:false,stock:16},
  {category:'lehenga',name:'Thread Embroidery Wedding Lehenga',price:11999,originalPrice:19999,style:'Thread Embroidery',fabric:'Silk',occasion:'Wedding',colors:[{name:'Red',hex:'#CC3333'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:4.8,reviewCount:33,isNew:false,isBestseller:true,stock:10},
  {category:'lehenga',name:'Pastel Pink Reception Lehenga',price:9499,originalPrice:16999,style:'Reception Wear',fabric:'Net',occasion:'Wedding',colors:[{name:'Pink',hex:'#F5A0C8'},{name:'White',hex:'#FFFFFF'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:48,isNew:false,isBestseller:false,stock:12},

  // ANARKALI
  {category:'anarkali',name:'Floor Length Georgette Anarkali',price:3499,originalPrice:5999,style:'Floor-Length',fabric:'Georgette',occasion:'Wedding',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL','XXL'],rating:4.7,reviewCount:89,isNew:false,isBestseller:true,stock:30},
  {category:'anarkali',name:'Zari Border Silk Anarkali',price:5999,originalPrice:9999,style:'Zari Border',fabric:'Silk',occasion:'Festive',colors:[{name:'Orange',hex:'#CC6600'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL'],rating:4.8,reviewCount:54,isNew:false,isBestseller:true,stock:20},
  {category:'anarkali',name:'Printed Midi Anarkali Suit',price:1999,originalPrice:3199,style:'Midi Anarkali',fabric:'Crepe',occasion:'Casual',colors:[{name:'Red',hex:'#CC3333'},{name:'Blue',hex:'#2E4A7E'}],sizes:['S','M','L','XL','XXL'],rating:4.3,reviewCount:212,isNew:true,isBestseller:false,stock:55},
  {category:'anarkali',name:'Heavy Embroidery Bridal Anarkali',price:8999,originalPrice:14999,style:'Heavy Embroidery',fabric:'Net',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:4.9,reviewCount:28,isNew:false,isBestseller:true,stock:10},
  {category:'anarkali',name:'Chiffon Full Flair Anarkali',price:2999,originalPrice:4999,style:'Full Flair',fabric:'Chiffon',occasion:'Party',colors:[{name:'Purple',hex:'#6B2FA0'},{name:'Red',hex:'#CC3333'}],sizes:['S','M','L','XL','XXL'],rating:4.5,reviewCount:147,isNew:false,isBestseller:false,stock:35},
  {category:'anarkali',name:'Jacket Style Festive Anarkali',price:4499,originalPrice:7499,style:'Jacket Style',fabric:'Silk',occasion:'Wedding',colors:[{name:'Orange',hex:'#CC6600'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:72,isNew:true,isBestseller:false,stock:18},
  {category:'anarkali',name:'Net Overlay Party Anarkali',price:3999,originalPrice:6499,style:'Net Overlay',fabric:'Net',occasion:'Party',colors:[{name:'Red',hex:'#CC3333'},{name:'Pink',hex:'#F5A0C8'}],sizes:['S','M','L','XL','XXL'],rating:4.4,reviewCount:98,isNew:false,isBestseller:false,stock:28},
  {category:'anarkali',name:'Straight Mermaid Anarkali',price:4999,originalPrice:7999,style:'Mermaid Style',fabric:'Crepe',occasion:'Party',colors:[{name:'Navy',hex:'#1A2A7A'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL'],rating:4.5,reviewCount:63,isNew:true,isBestseller:false,stock:15},
  {category:'anarkali',name:'Stone Work Designer Anarkali',price:6499,originalPrice:10999,style:'Stone Work',fabric:'Georgette',occasion:'Wedding',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:41,isNew:false,isBestseller:true,stock:12},
  {category:'anarkali',name:'Pant Style Modern Anarkali',price:2499,originalPrice:3999,style:'Pant Anarkali',fabric:'Crepe',occasion:'Office',colors:[{name:'Blue',hex:'#2E4A7E'},{name:'Black',hex:'#333333'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.3,reviewCount:189,isNew:true,isBestseller:false,stock:50},
  {category:'anarkali',name:'Floral Print Casual Anarkali',price:1799,originalPrice:2799,style:'Floral Print',fabric:'Rayon',occasion:'Casual',colors:[{name:'Coral',hex:'#FF6B6B'},{name:'Teal',hex:'#4ECDC4'}],sizes:['S','M','L','XL','XXL','3XL'],rating:4.1,reviewCount:267,isNew:true,isBestseller:false,stock:70},
  {category:'anarkali',name:'Mughal Motif Silk Anarkali',price:7999,originalPrice:13999,style:'Mughal Motif',fabric:'Silk',occasion:'Wedding',colors:[{name:'Gold',hex:'#C9A84C'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL'],rating:4.8,reviewCount:33,isNew:false,isBestseller:true,stock:8},

  // NIGHTWEAR
  {category:'nightwear',name:'Cotton Floral Printed Night Suit',price:699,originalPrice:999,style:'Cotton Night Suit',fabric:'Cotton',occasion:'Casual',colors:[{name:'Pink',hex:'#FF6B6B'},{name:'Teal',hex:'#4ECDC4'}],sizes:['S','M','L','XL','XXL','3XL'],rating:4.4,reviewCount:412,isNew:false,isBestseller:true,stock:150},
  {category:'nightwear',name:'Satin Solid PJ Set',price:999,originalPrice:1599,style:'Satin PJs',fabric:'Silk',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Blue',hex:'#2E4A7E'}],sizes:['S','M','L','XL','XXL'],rating:4.5,reviewCount:287,isNew:true,isBestseller:false,stock:100},
  {category:'nightwear',name:'Maxi Length Cotton Nighty',price:599,originalPrice:899,style:'Maxi Nighty',fabric:'Cotton',occasion:'Casual',colors:[{name:'White',hex:'#FFFFFF'},{name:'Cream',hex:'#FFF5E6'}],sizes:['S','M','L','XL','XXL','3XL','4XL'],rating:4.3,reviewCount:534,isNew:false,isBestseller:true,stock:200},
  {category:'nightwear',name:'Kaftan Style Lounge Dress',price:1299,originalPrice:1999,style:'Kaftan Nightwear',fabric:'Rayon',occasion:'Casual',colors:[{name:'Teal',hex:'#4ECDC4'},{name:'Orange',hex:'#CC6600'}],sizes:['S','M','L','XL','XXL'],rating:4.4,reviewCount:198,isNew:true,isBestseller:false,stock:80},
  {category:'nightwear',name:'Polka Dot Shorts PJ Set',price:799,originalPrice:1199,style:'Shorts Set',fabric:'Cotton',occasion:'Casual',colors:[{name:'Pink',hex:'#FF6B6B'},{name:'Blue',hex:'#2E4A7E'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.2,reviewCount:312,isNew:false,isBestseller:false,stock:120},
  {category:'nightwear',name:'Silk Satin Wrap Robe',price:1799,originalPrice:2999,style:'Wrap Robe',fabric:'Silk',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:89,isNew:true,isBestseller:false,stock:40},
  {category:'nightwear',name:'Striped Track Suit Lounge Set',price:1199,originalPrice:1799,style:'Track Suit',fabric:'Cotton',occasion:'Casual',colors:[{name:'Blue',hex:'#2E4A7E'},{name:'Black',hex:'#333333'}],sizes:['S','M','L','XL','XXL','3XL'],rating:4.3,reviewCount:245,isNew:false,isBestseller:false,stock:90},
  {category:'nightwear',name:'Lace Trim V-Neck Nightdress',price:999,originalPrice:1499,style:'V-Neck',fabric:'Cotton',occasion:'Casual',colors:[{name:'White',hex:'#FFFFFF'},{name:'Pink',hex:'#FFF0F5'}],sizes:['S','M','L','XL','XXL'],rating:4.5,reviewCount:178,isNew:false,isBestseller:true,stock:110},
  {category:'nightwear',name:'Lounge Pants & Tee Set',price:1099,originalPrice:1699,style:'Lounge Pants',fabric:'Cotton',occasion:'Casual',colors:[{name:'Teal',hex:'#4ECDC4'},{name:'Red',hex:'#CC3333'}],sizes:['XS','S','M','L','XL','XXL'],rating:4.1,reviewCount:367,isNew:true,isBestseller:false,stock:130},
  {category:'nightwear',name:'Flannel Checks Winter Night Suit',price:1399,originalPrice:2199,style:'Checks Pattern',fabric:'Cotton',occasion:'Casual',colors:[{name:'Red',hex:'#CC3333'},{name:'Blue',hex:'#2E4A7E'}],sizes:['S','M','L','XL','XXL'],rating:4.4,reviewCount:134,isNew:false,isBestseller:false,stock:60},
  {category:'nightwear',name:'Embroidered Neckline Nighty',price:799,originalPrice:1199,style:'Embroidered Neckline',fabric:'Cotton',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Pink',hex:'#F5E6EE'}],sizes:['S','M','L','XL','XXL','3XL'],rating:4.2,reviewCount:289,isNew:false,isBestseller:false,stock:100},
  {category:'nightwear',name:'Premium Sleepwear Gift Set',price:2499,originalPrice:3999,style:'Satin PJs',fabric:'Silk',occasion:'Casual',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:67,isNew:true,isBestseller:true,stock:30},

  // BRIDAL
  {category:'bridal',name:'Heavy Zardozi Bridal Lehenga',price:34999,originalPrice:59999,style:'Zardozi Bridal',fabric:'Silk',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:5.0,reviewCount:12,isNew:false,isBestseller:true,stock:5},
  {category:'bridal',name:'Banarasi Red Bridal Saree',price:18999,originalPrice:32999,style:'Banarasi Bridal',fabric:'Banarasi',occasion:'Bridal',colors:[{name:'Red',hex:'#CC3333'},{name:'Gold',hex:'#C9A84C'}],sizes:['Custom'],rating:4.9,reviewCount:19,isNew:false,isBestseller:true,stock:8},
  {category:'bridal',name:'Velvet Kundan Bridal Set',price:28999,originalPrice:49999,style:'Kundan Work',fabric:'Velvet',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL','Custom'],rating:4.9,reviewCount:15,isNew:true,isBestseller:true,stock:4},
  {category:'bridal',name:'Kanjeevaram Bridal Saree',price:24999,originalPrice:44999,style:'Kanjeevaram',fabric:'Silk',occasion:'Bridal',colors:[{name:'Red',hex:'#CC3333'},{name:'Green',hex:'#1A7A4A'}],sizes:['Custom'],rating:5.0,reviewCount:8,isNew:false,isBestseller:true,stock:6},
  {category:'bridal',name:'Gota Patti Bridal Lehenga',price:21999,originalPrice:38999,style:'Gota Patti Bridal',fabric:'Silk',occasion:'Bridal',colors:[{name:'Orange',hex:'#CC6600'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:4.8,reviewCount:21,isNew:false,isBestseller:true,stock:7},
  {category:'bridal',name:'Sangeet Mirror Work Lehenga',price:11999,originalPrice:19999,style:'Mirror Work Bridal',fabric:'Net',occasion:'Wedding',colors:[{name:'Red',hex:'#CC3333'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:34,isNew:true,isBestseller:false,stock:12},
  {category:'bridal',name:'Pastel Pink Bridal Lehenga',price:19999,originalPrice:34999,style:'Pastel Bridal',fabric:'Net',occasion:'Bridal',colors:[{name:'Pink',hex:'#F5A0C8'},{name:'White',hex:'#FFFFFF'}],sizes:['S','M','L','XL','Custom'],rating:4.8,reviewCount:28,isNew:false,isBestseller:true,stock:8},
  {category:'bridal',name:'Gold Reception Gown',price:14999,originalPrice:24999,style:'Reception Gown',fabric:'Georgette',occasion:'Wedding',colors:[{name:'Gold',hex:'#C9A84C'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL'],rating:4.7,reviewCount:31,isNew:false,isBestseller:false,stock:10},
  {category:'bridal',name:'Sequence Work Engagement Outfit',price:9999,originalPrice:16999,style:'Sequence Work',fabric:'Net',occasion:'Wedding',colors:[{name:'Gold',hex:'#C9A84C'},{name:'Maroon',hex:'#8B1A4A'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:45,isNew:true,isBestseller:false,stock:15},
  {category:'bridal',name:'Mehendi Yellow Festive Set',price:6999,originalPrice:11999,style:'Haldi Outfit',fabric:'Georgette',occasion:'Wedding',colors:[{name:'Yellow',hex:'#F5D070'},{name:'Green',hex:'#1A7A4A'}],sizes:['S','M','L','XL','XXL'],rating:4.5,reviewCount:56,isNew:false,isBestseller:false,stock:18},
  {category:'bridal',name:'Polki Embellished Bridal Lehenga',price:32999,originalPrice:54999,style:'Polki Embellishment',fabric:'Silk',occasion:'Bridal',colors:[{name:'Maroon',hex:'#8B1A4A'},{name:'Gold',hex:'#C9A84C'}],sizes:['S','M','L','XL','Custom'],rating:4.9,reviewCount:11,isNew:false,isBestseller:true,stock:4},
  {category:'bridal',name:'Raw Silk Sangeet Lehenga',price:8999,originalPrice:14999,style:'Raw Silk',fabric:'Silk',occasion:'Wedding',colors:[{name:'Red',hex:'#CC3333'},{name:'Purple',hex:'#6B2FA0'}],sizes:['S','M','L','XL'],rating:4.6,reviewCount:43,isNew:true,isBestseller:false,stock:14},
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { dbName: 'sheetal_creation' });
    console.log('✅ Connected to MongoDB');

    const Product = require('../backend/models/Product');
    const User = require('../backend/models/User');

    // Clear existing
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Seed products
    const created = await Product.insertMany(PRODUCTS);
    console.log(`✅ Seeded ${created.length} products`);

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@sheetalcreation.com' });
    if (!adminExists) {
      await User.create({
        name: 'Sheetal Admin',
        email: 'admin@sheetalcreation.com',
        password: 'Admin@1234',
        role: 'admin',
        phone: '+919867934625',
      });
      console.log('✅ Admin user created: admin@sheetalcreation.com / Admin@1234');
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log(`📦 Total products: ${created.length}`);
    console.log(`🔑 Admin login: admin@sheetalcreation.com / Admin@1234`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
}

seed();
