let fruits=["Apple","Orange","Mango"]
console.log(fruits)
//array accessing
console.log(fruits[0])
console.log(fruits[1])
console.log(fruits[2])

//array length
console.log(fruits.length)

//pushing
fruits.push("orange")
console.log(fruits)

//pop last element will be removed automatically
fruits.pop()
console.log(fruits)

//first element remove
fruits.shift()
console.log(fruits)

//fruits element will be added
fruits.unshift("Apple")
console.log(fruits)

//for each type
let numbers=[10,20,30]
numbers.forEach(function(num){
    console.log(num)
})

//map
let number=[1,2,3]
let result=number.map(function(num){
    return num*3;
})
console.log(result)

//filter
let number1=[10,20,30,40]
let results=number1.filter(function(num){
    return num>20
})
console.log(results)