// the distructuring assignment syntax is a javaScript experssion that make its possible to unpack values
// from aarays , or properties from object into distinct variables.
 


// distructring the array
let array = ['Hi', 'I', 'am', 'manish']

let a = array[0];
let b = array[1];
console.log(a);
console.log(b);


// the distructuring assignment syntax is a javaScript experssion that make its possible to unpack values
let [c, d , e, f] = array;

// distructuring an object



let myObject = {
    Name :"manish", 
    Age: 25,
    Gender:"M"
}

// can not pass the variable without key name 

// let { g, h, i}= myObject;
// console.log(i)

// output  is undefiend
// correct way 
let {Name, Age, Gender}= myObject;
// or 
let {Name:g , Age:h, Gender:i}= myObject;



console.log(g)
console.log(h)
console.log(i)

// output 
// manish
// 25
// M


// Nested object distructring


let myObject2 = {
    Name1 :"manish", 
    Age1: 25,
    adrress:{
        Postcode:263601,
        City:'Almora',
        Landmark:'Near district Hospital'
    }

}


// let {Name1, Age1, adrress}= myObject2;
// // or 
// let {Name1:j , Age1:k, adrress:l}= myObject2;

// inside of nested object 
let { Name1, Age1, adrress: { City } } = myObject2;
console.log(City); // Almora
// or 
let {
  Name1: j,
  Age1: k,
  adrress: { City: l }
} = myObject2;

console.log(l); // Almora
