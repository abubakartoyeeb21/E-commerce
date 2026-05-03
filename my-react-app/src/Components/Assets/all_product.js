import P1_img from './man tracksuit.webp'
import P2_img from './man 2.jpg'
import P3_img from './man 3.webp'
import P4_img from './man 4.webp'
import P5_img from './man 5.jpg'
import P6_img from './man 6.jpg'
import P7_img from './woman 1.webp'
import P8_img from './woman 2.webp'
import P9_img from './woman3.webp'
import P10_img from './woman 4.webp'
import P11_img from './woman 5.webp'
import P12_img from './woman 6.jpg'
import P13_img from './kid 1.jpg'
import P14_img from './kid 2.jpg'
import P15_img from './kid 3.webp'
import P16_img from './kid 4.jpg'
import P17_img from './kid 5.jpg'
import P18_img from './kid 6.jpg'

let all_product = [
  {
    id: 1,
    name: 'Men T-shirt',
    category: "men",
    image: P1_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 2,
    name: 'Men T-shirt',
    category: "men",
    image: P2_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 3,
    name: 'Men T-shirt',
    category: "men",
    image: P3_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 4,
    name: 'Men T-shirt',
    category: "men",
    image: P4_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 5,
    name: 'Men T-shirt',
    category: "men",
    image: P5_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 6,
    name: 'Men T-shirt',
    category: "men",
    image: P6_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 7,
    name: 'Men T-shirt',
    category: "men",
    image: P5_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 8,
    name: 'Men T-shirt',
    category: "men",
    image: P2_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 9,
    name: 'Men T-shirt',
    category: "men",
    image: P3_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 10,
    name: 'Men T-shirt',
    category: "men",
    image: P6_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 11,
    name: 'Men T-shirt',
    category: "men",
    image: P1_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 12,
    name: 'Men T-shirt',
    category: "men",
    image: P2_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 13,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P7_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 14,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P8_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 15,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P9_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 16,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P10_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 17,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P11_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 18,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P12_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 19,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P7_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 20,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P9_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 21,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P11_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 22,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P8_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 23,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P12_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 24,
    name: 'Dinner dresses for woman',
    category:"woman",
    image: P7_img, // ✅ fixed
    new_price: 50.00,
    old_price: 80.00
  },
  {
    id: 25,
    name: 'Children wear ',
    category:"kid",
    image: P13_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 26,
    name: 'Children wear ',
    category:"kid",
    image: P18_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 27,
    name: 'Children wear ',
    category:"kid",
    image: P14_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 28,
    name: 'Children wear ',
    category:"kid",
    image: P15_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 29,
    name: 'Children wear ',
    category:"kid",
    image: P16_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 30,
    name: 'Children wear ',
    category:"kid",
    image: P17_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 31,
    name: 'Children wear ',
    category:"kid",
    image: P18_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 32,
    name: 'Children wear ',
    category:"kid",
    image: P13_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 33,
    name: 'Children wear ',
    category:"kid",
    image: P15_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 34,
    name: 'Children wear ',
    category:"kid",
    image: P14_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 35,
    name: 'Children wear ',
    category:"kid",
    image: P17_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
   {
    id: 36,
    name: 'Children wear ',
    category:"kid",
    image: P15_img, // ✅ fixed
    new_price: 80.00,
    old_price: 120.00
  },
];
export default all_product;