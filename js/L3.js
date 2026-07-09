//push-data will added to last index - or it is faster then the shift and unshift. 
// pop- data will removed from last index - or it is faster then the shift and unshift
// unshift-data will added to Fast index - or it is slower
// shift-data will remove from Fast index - or it is slower

// var arr = [22,33,44,55,66,77]
// arr.splice(startindex, deletecount, newItems)
//lets delete items
// arr.splice(1,2)
// console.log(arr);

// arr.splice(2,0,75)
// console.log(arr);

// arr.splice(2,1,75,46,23)
// console.log(arr);

// arr.reverse()
// console.log(arr);

// arr.sort((a,b) => a-b)
// console.log(arr);

// for(value of arr){
//     console.log(value);
    
// }

// var arr = []

// for(let i = 0; i <= 100; i++){
//     if( i % 2 == 0 ){
//         arr.push(i)
//     }    
// }
//     console.log(arr);


// var arr = [10,20,30,40];
// var arr2 = [arr[0],arr[1],arr[2],arr[3]] //=> [...arr] they are same way to copy array 

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//foreach - for iteration(iss main return nhi hota )
//map - for transform(iss main return hota hai)
// filter - for filter
//reduce -for reduce

// var arr = [10,20,30,40,50,60,70,80]
// arr.forEach(function(elam , index){
//     console.log(elam, index);
    
// })

// var arr2 = arr.map(double = (x)=>{
//     return 2*x
// })

// function square(x){
//     return x * x
// }

// arr3 = arr.map(square)
// console.log(arr2);
// console.log(arr3);


// var arr = [1,-2,4,76,-6,4]

// var arr2 = arr.filter(function (elem){
//     // return condition
//     return elem>0; 
// })
// console.log(arr2);
// --------------------------------------------------------------------------------------------------------------------------------------------------
// var crr = [`aman`,`bhanumati`,`chinki`,`diya`,`elina`,`fatima`,`giya`]
  
// //itearation

// var drr = crr.forEach((elem,index)=>{
//     console.log(elem, index);
    
// })

// //Transformation

// var err = crr.map((elem)=>{
//     return `Welcome ` + elem.toUpperCase() 
// })

// //Filteration

// var frr = crr.filter((elem)=>{
//     return elem.includes('a')
// })

// console.log(drr);
// console.log(err);
// console.log(frr);

// ----------------------------------------------------------------------------------------------------------------------------------------------------

// var arr = [10,20,30,40]
// //        acc,val,val,val
// //arr.reduce(function(accumulator, value){return acc+value or anything},initial value)

// var ans = arr.reduce(function(acc, val){
//     return acc + val
// },0)
// console.log(ans);


var arr = [10,43,320,440,40,64]
var han = arr.reduce(function(acc,val){
    if (val>acc){
        return val
    }
        return acc
},0)
console.log(han);
// step1 - 0 >10
// step2- 10, 43
// step3- 43, 320
// step4- 320, 440
// step5- 440, 40
// step6- 440, 64
// final 440