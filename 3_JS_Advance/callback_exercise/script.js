
// 1. Create a function that takes another function as its argument.  Have the function execute the passed function.
function my_function(param_func) {
    let word = "I love Javascript!!!";
    return param_func(word);
}
let another_function = function (str) {//-> takes another function as its argument
    console.log(str);
}
my_function(another_function);



// 2. Create a function that returns a function.  Have the returned function be executed.
const my_function1 = (function () {
    return function (get_even) {
        let arr = [];
        for (let num = 0; num <= get_even; num++) {
            if (num%2==0) {
                arr.push(num);
            }
        }
        return arr;
    }
})();
console.log(my_function1(10));
//or
function my_function2(para_num) {
    const another_function = function (get_even) {
        let arr = [];
        for (let num = 0; num <= get_even; num++) {
            if (num%2==0) {
                arr.push(num);
            }
        }
        return arr;
    }
    return another_function(para_num);
};

console.log(my_function2(10));

// 3. Create a function that takes two functions as its arguments.  Randomly, either execute the first function or the second function.

let first_function = () => "✅! Javascript Callback is Hard!!!😰";
let second_function = () => "NO!...Javascript Callback is Super Hard🥶😵‍💫!!!";

function random_Function(function1, function2) {
    console.log('Your thought on Callbacks? hard?');
    let randomizer = Math.floor(Math.random()*2);
    if (randomizer == 0) {
        console.log(function1());
    }else {
        console.log(function2());
    }
}
random_Function(first_function,second_function);