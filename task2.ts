type Discount = 
  | { kind: "percent"; value: number }     
  | { kind: "fixed"; valueRub: number };    


function applyDiscount(price: number, discount: Discount): number {
  switch (discount.kind) {
    case "percent":
    
      return price - (price * discount.value / 100);
      
    case "fixed":
      
      const finalPrice = price - discount.valueRub;
     
      return finalPrice > 0 ? finalPrice : 0;
      
    default:
      
      throw new Error("Неизвестный тип скидки");
  }