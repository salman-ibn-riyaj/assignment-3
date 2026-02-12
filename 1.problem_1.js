function newPrice(currentPrice, discount) {

    if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return 'Invalid';
    }
    else if (discount < 0 || discount > 100) {
        return 'Invalid'
    }

    const discountAmount = currentPrice * discount / 100;
    // console.log(discountAmount);
    const newPrice = currentPrice - discountAmount;
    // console.log(newPrice);




    return newPrice.toFixed(3);
}



