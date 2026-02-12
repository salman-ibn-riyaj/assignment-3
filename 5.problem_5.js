function analyzeText(str) {
    // console.log(str);

    // condition part

    if (typeof str !== 'string' || str === '') {
        return 'Invalid'
    }
    // Main part start:

    const withoutSpace = str.split(' ');
    // console.log(withoutSpace);
    const withoutSpaceJoin = withoutSpace.join('');
    // console.log(withoutSpaceJoin);
    const length = withoutSpaceJoin.length;

    let longwords = [0];

    for (const word of withoutSpace) {
        if (word.length > longwords.length) {
            longwords = word;
        }

    }

    // Return part:

    return {
        longwords,
        token: length,
    }
}

