function* genFunction(){
    yield "One"
    yield "Two"
    yield "Three"
}
                                //forOf can be used to get values from iterators
let iterator = genFunction()

for( let val of iterator){
    console.log(val);
}


//let obj = {
//    id : 1
//}
                              //forOf cannot Access object elements as they are key-value pair
                              // hence we use forIn loop
//for(let key of obj){
//    console.log(key);
//}