// let result = intersectionObserver([1,2,3,4])();

// function intersectionObserver(arr){
//     for (let index in arr){
//         arr[index] = arr[index] + 10;
       
//     }

//     return function () {
//         for(let index in arr){
//             arr[index] =  arr[index]**2;
//         }
//         return arr;
//     };
// }
// console.log(result);


// phân tích 

let result = applyFormula([1,2,3,4], function(el) {
    el = el + 10;
    return el;
});

function applyFormula(arr, fn){
    let result = [];
    for(let index in arr){
       let el =  fn(arr[index]);
       result.push(el);
    }
    return result;
}