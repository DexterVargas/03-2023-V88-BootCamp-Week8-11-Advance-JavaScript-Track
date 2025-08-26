/**
 * You'll do this in three different approaches:
    1. Use traditional callbacks to accomplish the desired tasks.
    2. Use promises this time.
    3. Use purely async/await
 */

// //1. Use traditional callbacks to accomplish the desired tasks.----------------------------------------
// let attempt = 10;
// function EmitRandomNumber(callback){//callback, errCallback
//     if (attempt==0) {
//         console.log('No more attempts.');
//         return;
//     }
//     console.log(`Attempt #${attempt}. EmitRandomNumber is called.`)
//     attempt-=1;
//     //setTimeout(() => {
//         delay(2000);
//         console.log('2 seconds have lapsed.');
//         let randNumber = Math.floor(Math.random()*101);
//         if (randNumber>=80) {
//             callback({
//                 log: "Random number generated is",
//                 number: randNumber
//             });
//         } else {
//             console.log("Random number generated is "+randNumber);
//             console.log('----------------------');
//             return EmitRandomNumber(function(res) {
//                 console.log(res.log+' '+res.number+'!!!.🎉🎉🏆');
//             }); 
//         }
//    // }, 2000);
// }
// EmitRandomNumber(function(res) {
//     console.log(res.log+' '+res.number+'!!!.🎉🎉🏆');
// });   
// //---------------end of 1-------------------------

// //2. Use promises this time.--------------------------------------------------------------------------------
// let attempt = 10;
// const EmitRandomNumber = new Promise(function (resolve,reject) {
//     startAttempt()
//     function startAttempt() {
//         if (attempt==0) {
//             console.log('No more attempts.');
//             return;
//         }
//         console.log(`Attempt #${attempt}. EmitRandomNumber is called.`)
//         attempt-=1;
//         //setTimeout(() => {
//             delay(2000);
//             console.log('2 seconds have lapsed.');
//             let randNumber = Math.floor(Math.random()*101);
//             if (randNumber>=80) {
//                 resolve({
//                     log: "Random number generated is",
//                     number: randNumber
//                 });
//             } else {
//                 console.log("Random number generated is "+randNumber);
//                 console.log('----------------------');
//                 startAttempt();
//             }
//         //}, 2000);
//     }

// });
// EmitRandomNumber.then(function(res) {
//     console.log(res.log+' '+res.number+'!!!.🎉🎉🏆');
// });   
// //---------------end of 2-------------------------


//3. Use purely async/await.--------------------------------------------------------------------------------
let attempt = 10;
async function EmitRandomNumber () {
        if (attempt==0) {
            console.log('No more attempts.');
            return;
        }
        console.log(`Attempt #${attempt}. EmitRandomNumber is called.`)
        attempt-=1;
        delay(2000);
        console.log('2 seconds have lapsed.');
        const res = await rand_attempt();
        if (res) {
            console.log("Random number generated is "+res+'!!!.🎉🎉🏆');
        }
}
EmitRandomNumber();

async function rand_attempt() {
    let randNumber = Math.floor(Math.random()*101);
    if (randNumber>=80) {
        return randNumber;
    } else {
        console.log("Random number generated is "+randNumber);
        console.log('----------------------');
        EmitRandomNumber();
    }
}

//---------------end of 3-------------------------

// //delay function 2s
// function delay(milliseconds) {
//     const date = Date.now();
//     let currentDate = null;
//     do {
//       currentDate = Date.now();
//     } while (currentDate - date < milliseconds);
// }



// //3. Use purely async/await.--------------------------------------------------------------------------------
// let attempt = 10;
// async function EmitRandomNumber () {
//         if (attempt==0) {
//             console.log('No more attempts.');
//             return;
//         }
//         console.log(`Attempt #${attempt}. EmitRandomNumber is called.`)
//         attempt-=1;
//         await delay(2000);
//         console.log('2 seconds have lapsed.');
//         let randNumber = Math.floor(Math.random()*101);
//         if (randNumber>=80) {
//             console.log("Random number generated is "+randNumber+'!!!.🎉🎉🏆');
//         } else {
//             console.log("Random number generated is "+randNumber);
//             console.log('----------------------');
//             EmitRandomNumber();
//         }
// }
// EmitRandomNumber();

// //delay function 2s
// async function delay(milliseconds) {
//   const date = Date.now();
//   let currentDate = null;
//   do {
//     currentDate = Date.now();
//   } while (currentDate - date < milliseconds);
// }
// //---------------end of 3-------------------------