// var a = Number(prompt('Give the no. which you want table.'))
// var b=1

// while(b <= 10){
//     console.log(a * b)
//     b++;
// }

// Type of Functions
// 1. Function Declaration

function a1() {
    console.log('Hello Guyss!');
}

//2.Function expression

var b1 = function () {
    console.log(`Byee Guysss!`);

}

// Arrow Function

var c1 = () => {
    console.log(`Namestay Bhai Log 🙏`);

}

var a2 = d => console.log('Hey Man no.' + d);

a2(5)
a1()
b1()
c1()

    //⭐WHat is IIFE = Immediatelly Invoke Function Expression - IIFE is function that runs the moment it's defined

    ; (function () {
        console.log('This is IIFE');
    })();

(() => console.log('hello'))()

// Callback Function : A fun that is passed as an arguement  to another function, to be called later.

var a = function () {
    console.log('Hey I an callback function.');

}

var b = function (c) {
    console.log('Main hoon herooo');
    c();
    return 'Yahoooooooo'
}

console.log(b(a));

//


function e() {
    console.log('Main hoon herooo');
    function f(){
    console.log('Hey I an chota hero.');
    return 40;
    }
    return f
}
 
var x = e()

x()

// we do like this 
e()()




