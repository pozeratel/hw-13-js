const delay = ms => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(ms)
        }, ms)
    })
};

const logger = time => console.log(`Resolved after ${time}ms`);
// Виклич функції для перевірки
delay(2000).then(logger); // Resolved after 2000ms
delay(1000).then(logger); // Resolved after 1000ms
delay(1500).then(logger); // Resolved after 1500msF


// Завдання 2

function randomDelay(value) {
    return new Promise(resolve => {
        const delay = Math.floor(Math.random () * (5000 - 1000) + 1000);
        setTimeout(() => {
            resolve(`promise ${value} resolved in ${delay} ms`)
        }, delay);
    })
}

const promise = [
    randomDelay("1"),
    randomDelay("2"),
    randomDelay("3"),
    randomDelay("4"),
    randomDelay("5"),
];
Promise.race(promise).then(result => console.log(result));