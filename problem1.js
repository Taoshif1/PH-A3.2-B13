// problem 1- New Price for Eid Sale
// ==========================================================

// let price = 150000;
// let discount = 20;

// const newPrice = (price, discount) => {
//     const discountAmount = (price * discount / 100);
//     const discountedPrice = price - discountAmount;
//     return { discountAmount, discountedPrice };
// }

// const discountnewPrice = newPrice(15000, 20);

// console.log("After 20% discount," + " the discount amount is: " + discountnewPrice.discountAmount + " Taka & the new price is: " + discountnewPrice.discountedPrice + " Taka.");

// =========================================================

const newPrice = (price, discount) => {
  if (
    typeof price !== "number" ||
    typeof discount !== "number" ||
    price <= 0 ||
    discount < 0 ||
    discount > 100
  ) {
    return "Invalid";
  }
  const discountAmount = (price * discount) / 100;
  const finalPrice = price - discountAmount;

  return finalPrice.toFixed(3);
};

console.log("Discount Price: ", newPrice(2000.1717, 20))