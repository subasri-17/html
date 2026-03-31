let fruits=["Apple","Banana","Mango"]
console.log(fruits)

console.log(fruits[0])
console.log(fruits[1])
console.log(fruits[2])

console.log(fruits.length)

fruits.push("orange")
console.log(fruits)

fruits.pop()
console.log(fruits)

fruits.shift()
console.log(fruits)

fruits.unshift("Apple")
console.log(fruits)

//for each method
let numbers=[10,20,30]
numbers.forEach(function(num){
    console.log(num)
})

//map method
let number=[1,2,3]
let result=number.map(function(num){
    return num*3;
})
console.log(result)

//filter method
let a=[10,20,30,40]
let results=a.filter(function(num){
    return num>20;
})
console.log(results)