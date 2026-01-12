let add= function(a, b){
    let c = a+b;
    console.log(c)
}
let sub= function(a, b){
    let c = a-b;
    console.log(c)
}
let mul= function(a, b){
    let c = a*b;
    console.log(c)
}
let div= function(a, b){
    let c = a/b;
    console.log(c)
}


module.export={
addition:add,
substraction:sub,
multiply: mul,
division:div
}