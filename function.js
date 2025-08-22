// //Functions--->

// /*function add(num1,num2){
//     return(num1+num2);
// }                                                   //Named function//
// let results=add(6,8);
// console.log("Sum is: ",results);  */





// /*const greet=function(num1,num2,name){
//     console.log(num1*num2);
//     console.log(name)                               //Anonymos  function//
// }
// greet(5,8,"Lucky"); */




// /*const greet=name=>console.log(name);
// greet("Hello lucky");

// let sai=(v1,v2) => console.log(v1/v2);               //Arrow functions//
// sai(8,4);*/

             

                //Heigher order functions//

/*const numbers=[1,2,3,4,5,7];
const double=numbers.map(item=>item*2);            //map//
console.log(double);*/









/*const numbers=[1,2,3,4,5,6,7,8,9,10];
const even=numbers.filter(item=>item%2==0);
console.log(even);



const students=[                                              //Filter//

    {name:"lucky",age:20},
    {name:"surya",age:25},
    {name:"sunny",age:11},
    {name:"ammu",age:14}
]
const age=students.filter(stud=>stud.age<=20);
console.log(age)




const employee=[
    {name:"suraj",salary:40000},
    {name:"Mujahid",salary:20000}
]
const names=employee.filter(emp =>emp.name=="suraj");
console.log(names);           */





//const numbers=[1,2,3,4,5,6,7,8,9,10];
//const sum=numbers.reduce(function(acc,item){
  //  return acc+item;
//},0)
//console.log("sum is:",sum);



const quizScore={
    correct:0,
    wrong:0,
    skipped:0
};

function markCorrect(){
    quizScore.correct++;
    displayScore();
}

function markWrong(){
    quizScore.wrong++;
    displayScore();
};

function markskipped(){
    quizScore.skipped++;
    displayScore();
};

function displayScore(){
    console.log(`correct:${quizScore.correct}
        wrong:${quizScore.wrong} 
                   skipped:${quizScore.skipped}`
    );
}
markCorrect(5);
markWrong(3);
markskipped(1);
displayScore(4);
