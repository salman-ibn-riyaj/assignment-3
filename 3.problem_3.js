function finalScore(omr) {
    console.log(omr);

    if (typeof omr !== 'object' || Array.isArray(omr)) {
        return 'Invalid'
    }



    for (const key in omr) {
        // console.log(key);
        const value = omr[key];
        // console.log(value);

        const rightValue = omr['right']
        // console.log(rightValue);
        const wrongValue = omr['wrong'];
        // console.log(wrongValue);
        const skipValue = omr['skip'];
        // console.log(skipValue);

        const totalQuestion = rightValue + wrongValue + skipValue;
        console.log(totalQuestion);
        if(totalQuestion > 100 || totalQuestion < 100){
            return 'Invalid'
        }

        const rightValueTotalMark = rightValue * 1;
        // console.log(rightValueTotalMark);
        const wrongValueTotalMark = wrongValue * -0.5;
        // console.log(wrongValueTotalMark);
        const skipValueTotalMark = skipValue * 0;
        // console.log(skipValueTotalMark);
        const subTotalMark = rightValueTotalMark + wrongValueTotalMark + skipValueTotalMark;
        // console.log(subTotalMark);
        const subTotalMarkRound = Math.round(subTotalMark);
        // console.log(subTotalMarkRound);

        return subTotalMarkRound;
    }

}


