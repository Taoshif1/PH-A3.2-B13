# 🛍️ Problem-01: New Price for Eid Sale

## 📌 Description

During the upcoming Eid festival, we want to apply discounts to store products. Instead of manually calculating discounted prices every time, we created a reusable function called `newPrice()`.

This function takes:

- `price` → The original product price (Number)
- `discount` → Discount percentage (Number)

And returns:

- The final price after applying the discount
- Rounded to **3 decimal places**
- Returns `"Invalid"` for incorrect inputs

---

## ⚙️ Function Implementation

```js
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
```
## 🧠 Validation Rules

The function will return `"Invalid"` if:

- `price` is not a number
- `discount` is not a number
- `price` is less than or equal to `0`
- `discount` is less than `0`
- `discount` is greater than `100`

---

## 🧮 Formula Used

```js
Discount Amount = (price × discount) / 100
Final Price = price − Discount Amount
```
---

## 🧪 Example Usage

```js
console.log("Discount Price: ", newPrice(2000.1717, 20));
```

## ✅ Output
```js
Discount Price: 1600.137
```

## 📊 Sample Test Cases

| Price  | Discount | Output   |
| ------ | -------- | -------- |
| 1500   | 20       | 1200.000 |
| 2000   | 15       | 1700.000 |
| 1200   | 7        | 1116.000 |
| "1000" | 10       | Invalid  |
| 500    | "5"      | Invalid  |

---

# Problem 2 - 
