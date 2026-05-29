// /**
//  * 
//  * @param {number} num Szám
//  * @returns {Promise<number|string>}
//  */
// const buyApple1 = (num) => {
//     if (num < 5) {
//         return Promise.resolve(num);
//     } else {
//         return Promise.reject("hiba");
//     }
// };

// console.log("Indul a program");
// const res1 = buyApple1(3);
// console.log(res1);
// res1.then((value) => {
//     console.log(value);
// }).catch((e) => {
//     console.log(e)
// });
// console.log("Vége a programnak");

const buyApple2 = (num) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (num < 5) {
                resolve(num);
            }
            else {
                reject(num);
            }
        }, 3000);
    });
}

console.log("buyApple2 indul");
const res2 = buyApple2(3);
res2.then((value) => {
    console.log(`Megvásárolt almák száma: ${value}`);
}).catch((e) => {
    console.log(`Nincs ennyi alma: ${e}`);
});
console.log("buyApple2 vége");


console.log("buyApple2 indul");
const res3 = buyApple2(3);
res2.then((value) => {
    console.log(`Megvásárolt almák száma: ${value}`);
}).catch((e) => {
    console.log(`Nincs ennyi alma: ${e}`);
}).finally(() => {
    console.log("Vége");
});
console.log("buyApple2 vége");
