import lip from '@/assets/lip-oil.webp.asset.json';
import foundation from '@/assets/foundation.webp.asset.json';
import serum from '@/assets/serum.webp.asset.json';
import blush from '@/assets/blush.webp.asset.json';
import earrings from '@/assets/earrings.webp.asset.json';
import tote from '@/assets/tote.webp.asset.json';
import scarf from '@/assets/scarf.webp.asset.json';
import clips from '@/assets/clips.webp.asset.json';
import skincare from '@/assets/skincare.webp.asset.json';
import makeup from '@/assets/makeup.webp.asset.json';
import jewelry from '@/assets/jewelry.webp.asset.json';
import accessories from '@/assets/accessories.webp.asset.json';
import hero from '@/assets/hero.webp.asset.json';
export const brand = 'Auréa';
export const heroImage = hero.url;
export const categories = [
 {slug:'skincare',name:'Skincare',note:'Your daily dose of radiance',image:skincare.url},
 {slug:'makeup',name:'Makeup',note:'A little color. A lot of you.',image:makeup.url},
 {slug:'jewelry',name:'Jewelry',note:'The finishing touch',image:jewelry.url},
 {slug:'accessories',name:'Bags & Accessories',note:'Everyday, elevated',image:accessories.url},
];
export type Product = {slug:string;name:string;category:string;price:number;image:string;tag:string;detail:string;variants:string[];finish:string;ingredients:string;use:string};
export const products:Product[] = [
 {slug:'hydrating-lip-oil',name:'Hydrating Lip Oil',category:'makeup',price:24,image:lip.url,tag:'BESTSELLER',detail:'A cushion-soft kiss of color. This silky lip oil leaves a sheer, luminous finish that feels as beautiful as it looks.',variants:['Rose','Honey','Clear'],finish:'Dewy',ingredients:'Sample formula: jojoba oil, squalane, vitamin E. Final ingredient list to be supplied.',use:'Glide over bare lips for a sheer shine, or layer over your favorite lip color.'},
 {slug:'luminous-foundation',name:'Luminous Foundation',category:'makeup',price:42,image:foundation.url,tag:'THE GLOW EDIT',detail:'Your skin, in its best light. A breathable, buildable base with a natural luminous finish.',variants:['Light','Medium','Deep'],finish:'Dewy',ingredients:'Sample formula: water, glycerin, squalane. Final ingredient list to be supplied.',use:'Blend a small amount from the center of the face outward. Build coverage as desired.'},
 {slug:'vitamin-c-serum',name:'Vitamin C Glow Serum',category:'skincare',price:38,image:serum.url,tag:'BESTSELLER',detail:'Make mornings a little brighter. A lightweight serum designed for your everyday glow ritual.',variants:['30 ml'],finish:'All skin types',ingredients:'Sample formula: vitamin C derivative, hyaluronic acid, glycerin. Final ingredient list to be supplied.',use:'Apply a few drops to clean, dry skin each morning. Follow with moisturizer and SPF.'},
 {slug:'soft-matte-blush',name:'Soft Matte Blush',category:'makeup',price:28,image:blush.url,tag:'NEW',detail:'The softest flush. A finely milled blush that blends effortlessly for a naturally rosy finish.',variants:['Petal','Terracotta','Berry'],finish:'Matte',ingredients:'Sample formula: mica, pigments, silica. Final ingredient list to be supplied.',use:'Sweep lightly over the apples of your cheeks and blend upward.'},
 {slug:'everyday-gold-hoops',name:'Everyday Gold Hoops',category:'jewelry',price:36,image:earrings.url,tag:'BESTSELLER',detail:'Quietly statement-making. Sculptural gold-tone hoops that take you from the first coffee to the last toast.',variants:['Gold'],finish:'Gold tone',ingredients:'Gold-tone plated brass. Sample specifications.',use:'Keep dry and polish gently with a soft cloth. Store separately.'},
 {slug:'everyday-structured-tote',name:'The Everyday Tote',category:'accessories',price:89,image:tote.url,tag:'ESSENTIAL',detail:'Room for everything, without compromising a thing. A beautifully structured carryall in warm caramel.',variants:['Caramel','Noir'],finish:'Leather look',ingredients:'Sample material: premium leather-look exterior with cotton lining.',use:'Wipe clean with a damp cloth and let air dry. Store in a dust bag.'},
 {slug:'silk-hair-scarf',name:'Silk Hair Scarf',category:'accessories',price:32,image:scarf.url,tag:'NEW',detail:'A little art for your everyday. Tie this fluid printed scarf in your hair, on your bag, or around your neck.',variants:['Sandstone'],finish:'Silk',ingredients:'Sample material: silk. Final material specifications to be supplied.',use:'Hand wash cold with a gentle detergent. Lay flat to dry.'},
 {slug:'tortoiseshell-claw-clip-set',name:'Claw Clip Duo',category:'accessories',price:18,image:clips.url,tag:'ESSENTIAL',detail:'An effortless updo, beautifully held. Two tortoiseshell-inspired clips for your everyday rotation.',variants:['Tortoiseshell'],finish:'Acetate',ingredients:'Sample material: acetate with metal spring.',use:'Twist hair loosely and secure with the clip. Wipe clean as needed.'},
];
export const money=(value:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(value);
export type CartItem={slug:string;variant:string;quantity:number};
export function changeQuantity(items:CartItem[],slug:string,variant:string,delta:number):CartItem[]{
 const exists=items.some(i=>i.slug===slug&&i.variant===variant);
 if(!exists) return delta>0?[...items,{slug,variant,quantity:delta}]:items;
 return items.map(i=>i.slug===slug&&i.variant===variant?{...i,quantity:i.quantity+delta}:i).filter(i=>i.quantity>0);
}
export function subtotal(items:CartItem[]){return items.reduce((sum,i)=>sum+(products.find(p=>p.slug===i.slug)?.price??0)*i.quantity,0)}
export function filterProducts(category:string,q:string,max:number,finish:string){return products.filter(p=>(category==='all'||category==='bestsellers'&&p.tag==='BESTSELLER'||p.category===category)&&p.name.toLowerCase().includes(q.toLowerCase())&&p.price<=max&&(!finish||p.finish===finish))}
export function pageHead(title:string,description:string,path:string,image?:string){return {meta:[{title:`${title} | ${brand}`},{name:'description',content:description},{property:'og:title',content:`${title} | ${brand}`},{property:'og:description',content:description},{property:'og:type',content:'website'},{property:'og:url',content:path},{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])],links:[{rel:'canonical',href:path}]}}
