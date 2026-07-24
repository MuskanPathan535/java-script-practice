// practice ques 1:-
// let num = prompt("enter a number");
// if(num%5 ===0){
//     console.log("num is multiple of 5");
// }
// else{
//     console.log("not a multiple");
// }

// 2 :-
// let grade=90;
// if(grade>80 && grade<100){
//     console.log("A");
// }

// 3 :-
// for(let i=0;i<=100;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// 4 :-
// let gamenum = 25;
// let usernum = prompt("guess:");
// while(usernum != gamenum){
//     usernum = prompt("wrong entered.guess again");

// }
// console.log("correct guessed.");

// 5:-
// let str = "  shradha khapra";
// console.log(str.toUpperCase());
// console.log(`hello ${str}`);
// console.log(str.trim(" "));
// console.log(str.slice(1,5));
// console.log(str.charAt(3));
// console.log(str.replace("h","f"));

// 6:-
// let user=prompt("enter full name:-");
// let len = user.length;
// console.log(`@${user}${len}`);

// let student={
//     name:"muskan",
//     age:21
// }
// console.log(student["name"]);
// console.log(typeof student["age"]);

// let students = [85, 97, 44, 37, 76, 60];
// console.log(students[0]);
// let sum=0;
// let n = students.length;
// for(let i=0;i<n;i++){
//     sum+= students[i];
// }
// console.log(sum/n);

// let price = [250, 645, 300, 900, 50];
// for(let i=0;i<price.length;i++){
//     price[i]= price[i]*0.1;
// }
// console.log(typeof price);
// price.push(39,56,78);
// price.pop();
// console.log(price);
// console.log(price.toString());

// let price = [250, 645, 300, 900, 50];
// let marks=[23,45];
// console.log(price.concat(marks));
// marks.unshift(12,14,15)
// let val = marks.shift();
// marks.slice(1,3);
// console.log(marks);
// console.log(marks.slice(1,3));
// marks.splice(1,2,20,40)
// console.log(marks);

// let companies =["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
// companies.shift();
// companies.splice(2,1,"ola");
// companies.push("amazon")
// console.log(companies);

// function func(str){
//     let count=0;
//     const vowels = "aeiouAEIOU";
//     for(let char of str){
//         if (vowels.includes(char)) {
//       count++;
//     }
//     }
//     return count;
// }
// arrow function:-
// const func= (str)=>{
//     let count=0;
//     const vowels = "aeiouAEIOU";
//     for(let char of str){
//         if (vowels.includes(char)) {
//       count++;
//     }
//     }
//     return count;
// }
// let ans=func("muskanaec");
// console.log(ans);


// array methods:-
// let nums = [1,2,3,4,5];
// nums.forEach(num => {
//     console.log(num*num);
// });

// let arr = [1, 2, 3];
// let newArr = arr.map((val) => {
//     return val * 2;
// });
// console.log(newArr);


// let arr = [1, 2, 3];
// let newArr = arr.filter((val) => {
//     return (val%2==0);
// });
// console.log(newArr);

// const arr1= [1,2,3,4];
// const initialval=0;
// const suminitial = arr1.reduce(
//     (accumulator,currentval)=> accumulator+currentval,
//     initialval,
// );
// console.log(suminitial);

// ques:-
// const marks = [80,78,95,93,90];
// const newarr = marks.filter((val)=>{
//      return val>=90;
// }
// );
// console.log(newarr);

// ques:-
// let n = prompt("Enter a number:");

// // Create the array from 1 to n
// let arr = [];
// for (let i = 1; i <= n; i++) {
//     arr[i - 1] = i;
// }
// const sum = arr.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// }, 0);
// console.log("sum:",sum);
// // Use reduce to calculate the product (factorial) of all numbers
// const product = arr.reduce((accumulator, currentValue) => {
//     return accumulator * currentValue;
// }, 1);

// console.log("Product of all numbers:", product);

// change mode
// let modebtn = document.querySelector("#modebtn");
// let currmode = "light";
// modebtn.addEventListener("click",()=>{
//     if(currmode ==="light"){
//         currmode = "dark";
//         document.querySelector("body").classList.add("dark-mode");
//     }
//     else{
//         currmode = "light";
//         document.querySelector("body").classList.remove("dark-mode");
//     }
//     console.log(`Mode changed to: ${currmode}`);
// });

