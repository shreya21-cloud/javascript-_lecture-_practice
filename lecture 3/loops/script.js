//loops

// for(let count=1; count<=5;count++){
//     console.log("hii");
// }


//  Q--Calculate sum of 1 to5

//  let sum=0;
//  for(let i=1 ; i<=5; i++){
//     sum=sum+i;
//  }
//  console.log("sum= " ,sum);


//while loop

// let i=1;
// while(i<=10){
//     console.log("i=" ,i);
//     i++;
// }

//do while loop
// let i=1;
// do{
//     console.log("i=", i) ;
//     i++;
// }while(i<=5);

//for off loop
// let str="shreya";
// let length=0;
// for(let i of str){
//     console.log("i=",i);
//     length++;
// }
// console.log("string length=",length);


//for in loop
// let student={
//     name: "shreya sharma",
//     age:19,
//     cgpa:7.5,
//     isPass: true
// };
// for(let key in student){
//     console.log("key=",key,"value=",student[key]);
// }



//print 0 to 100 even no

// for(let i=0; i<=100;i++){
//     if(i%2 === 0){
//     console.log(i);
//     }
// }

let gameNum=25;

 let userNum = prompt("Guess the game number");

 while( userNum !== gameNum ){  //game
    userNum= prompt("Wrong guess, try again!");

 }
 console.log("congrats,you guess the right number");
