

function gonoVote(array) {
    // console.log(array);

    if(Array.isArray(array) === false){
        return 'Invalid'
    }

    let haCount = 0;
    let naCount = 0;

    for(const voteStatus of array){
        // console.log(voteStatus);

        if(voteStatus === 'ha'){
            haCount++;
        }
        if(voteStatus === 'na'){
            naCount++;
        }
       
    }
    
    if(haCount > naCount){
        return true;
    }
    else if(haCount === naCount){
        return 'equal';
    }
    else{
        return false;
    }
          
}


