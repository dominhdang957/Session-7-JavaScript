//Function declaration
function averageum (...number) {
    let sum = 0
    for (let i = 0; i < number.length;i++) {
        sum += number[i]
    }
    return sum / number.length
} 
let result =  averageum(3,4,4,5,4,34)

(function(...number) {
     let sum = 0
    for (let i = 0; i < number.length;i++) {
        sum += number[i]
    }
    let average =  sum / number.length
    console.log(average)

}) (2,3,4,5,6,6,4);

