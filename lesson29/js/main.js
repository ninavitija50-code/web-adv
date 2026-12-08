var emrat=["Donjeta","Puhiza","Tuana","Uma","Dua"];

console.log(emrat);

console.log(emrat[1]);

console.log(emrat[0]);

console.log(emrat[2]);

//kjo metod shton nje element ne fund te listes
emrat.push("Uma")
console.log(emrat)

//metoda pop e largon elementin e fundit ne array
emrat.pop()
console.log(emrat)

//kjo metod shton nje element ne fillim te array ose listes
emrat.unshift("Dua")
console.log(emrat)

//kjo metod largon elementin e pare ne list
emrat.shift()
console.log(emrat)

//kjo metod tregon se sa elementa ka ne nje list
console.log(emrat.length)

console.log(emrat.indexOf("Tuana"))

console.log(emrat.includes("Donjeta"))
console.log(emrat.includes("Puhiza"))

var number=[22,16,12,54,18,22]

console.log(number)

console.log(number.reverse())

number.sort()
console.log(number)

var list1=[26,58,71]
var list2=[31,56,83,47,76]
//concat i bashkon dy lista
var rezultat= list1.concaty(list2)

console.log(rezultat)

console.log(Math.floor(Math.random()*5))
