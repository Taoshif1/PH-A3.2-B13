// problem 1- New Price for Eid Sale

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

