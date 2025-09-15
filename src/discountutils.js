export function applyDiscount(totalPrice, discountPercent){
    if (!discountPercent || discountPercent <=0 )
        return totalPrice;
    return totalPrice - (totalPrice * discountPercent)/100
} 
export default function getCouponDiscount(couponCode, totalPrice){
 let discountPercentage = 0;
    switch(couponCode){
        case 'BHAVANA10':
            discountPercentage = 10;
            break;  
        case 'BHAVANA20':
            discountPercentage = 20;
            break;

        case 'BHAVANA30':
            discountPercentage = 30;
            break;
        default:
            discountPercentage = 0; //invalid coupon
    }   
const discountAmount = (totalPrice * discountPercentage) / 100;
return{
    isValid: discountPercentage > 0,
    discountPercentage,
    discountAmount
};      
}
