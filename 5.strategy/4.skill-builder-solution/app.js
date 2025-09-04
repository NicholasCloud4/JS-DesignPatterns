class Discount {
    constructor(strategy) {
        this.strategy = strategy;
    }

    applyDiscount(price) {
        return this.strategy.calculate(price);
    }
}

class PercentageDiscount {
    constructor(percentage) {
        this.percentage = percentage;
    }

    calculate(price) {
        return price * (1 - this.percentage / 100);
    }
}

class FixedAmountDiscount {
    constructor(amount) {
        this.amount = amount;
    }

    calculate(price) {
        return Math.max(0, price - this.amount);
    }
}


class ThresholdDiscount {
    constructor(threshold, discountAmount) {
        this.threshold = threshold;
        this.discountAmount = discountAmount;
    }

    calculate(price) {
        if (price > this.threshold) {
            return price - this.discountAmount;
        }
        return price;
    }
}



const percentageDiscount = new Discount(new PercentageDiscount(10));
console.log('percentage', percentageDiscount.applyDiscount(100)); // Output: 90

const fixedAmountDiscount = new Discount(new FixedAmountDiscount(35));
console.log('fixedAmount', fixedAmountDiscount.applyDiscount(100)); // Output: 70



const thresholdDiscount = new Discount(new ThresholdDiscount(100, 20));
console.log('over threshold', thresholdDiscount.applyDiscount(130));
console.log('under threshold', thresholdDiscount.applyDiscount(90));