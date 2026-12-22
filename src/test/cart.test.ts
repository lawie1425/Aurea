import {describe,it,expect} from 'vitest';
import {changeQuantity,subtotal,filterProducts} from '@/lib/catalog';
describe('Preview shopping bag',()=>{
 it('combines the same product and variant',()=>{expect(changeQuantity([{slug:'hydrating-lip-oil',variant:'Rose',quantity:1}],'hydrating-lip-oil','Rose',1)).toEqual([{slug:'hydrating-lip-oil',variant:'Rose',quantity:2}])});
 it('keeps different shades separate',()=>{expect(changeQuantity([{slug:'hydrating-lip-oil',variant:'Rose',quantity:1}],'hydrating-lip-oil','Honey',1)).toHaveLength(2)});
 it('removes a product when its quantity reaches zero',()=>{expect(changeQuantity([{slug:'hydrating-lip-oil',variant:'Rose',quantity:1}],'hydrating-lip-oil','Rose',-1)).toEqual([])});
 it('calculates live subtotal',()=>{expect(subtotal([{slug:'hydrating-lip-oil',variant:'Rose',quantity:2},{slug:'vitamin-c-serum',variant:'30 ml',quantity:1}])).toBe(86)});
 it('combines category price and finish filters',()=>{expect(filterProducts('makeup','',30,'Matte').map(p=>p.slug)).toEqual(['soft-matte-blush'])});
});
