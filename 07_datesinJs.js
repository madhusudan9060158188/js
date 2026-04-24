// Dates


let myDate = new Date();
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);


// let CreateMyDate = new Date(2023,0,32);
// console.log(CreateMyDate);
// let CreateMyDate = new Date(2025,0,21,5,3)
// console.log(CreateMyDate);
// let CreateMyDate= new Date("2026-04-24");
// console.log(CreateMyDate);

let CreateMyDate = new Date ("01-04-2026");
// console.log(CreateMyDate);

// let myTimeStamp = Date.now();
// console.log(myTimeStamp);


let myTimeStamp = Date.now()

console.log(myTimeStamp);
console.log(CreateMyDate.getTime());
console.log(Math.floor(Date.now()/1000));

// `${newDate.getDay()} and the time `


newDate.toLocaleString('default', {
    weekday: "long",
    
})


console.log(newDate);
