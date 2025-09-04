function calculateDiscount(type, price, discountValue) {
    if (type === 'fixedAmount') {
        return Math.max(0, price - discountValue);
    } else if (type === 'threshold') {
        const threshold = 100;
        if (price > threshold) {
            return Math.max(0, price - discountValue);
        }
        return price; // No discount
    } else {
        return price;
    }
}

console.log('fixedAmount', calculateDiscount('fixedAmount', 100, 35));

console.log('over threshold', calculateDiscount('threshold', 150, 20)); // 20 off if over 100
console.log('under threshold', calculateDiscount('threshold', 90, 20)); // No discount


// Task 1: refactor this code so that it uses Strategy Design Pattern.
// Task 2: add PercentageDiscount strategy to the mix
// Hint: do not forget the main service for all the strategies










