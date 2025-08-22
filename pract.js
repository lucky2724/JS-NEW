// // // // //practice

// // // // /*let veg=["onion","poatoto","chilli","brinjal","bottle guard"]
// // // // for (let veggies of veg)
// // // // {
// // // //     console.log("My vegetables are : "+veggies);
// // // // }*/



// // // // let Heros=["prabas","mahesh babu","NTR","VDK","PK"];
// // // // for(let i=0;i<Heros.length;i++){
// // // //     console.log("I love "+Heros[i]);
// // // // }





// // //               //FUNCTIONS//

// // // function sai(){
// // //     console.log("Sai gadu bokada gadu");
// // // }                                                     //named
// // // sai();


// // // function mul(a1,a2){
// // //     return a1*a2;
    
// // //                                                       //named
// // // }
// // // console.log("sum is",mul(10,39));

// // /*const def=function(name1,name2,v1,v2,v3){
// //     let sum=v1+v2+v3;
// //     console.log(name1,sum);
// //     console.log(sum*v1);
// //     console.log(v1*v2*v3,name2);

// // }                                                    //Anonymous
// // def("lucky","raju",4,4,3);


// // console.log("finish")*/





// // /*const lucky=name=>console.log(name);
// // lucky("pandu");


// // const numbers=(n1,n2,n3,n4,n5 )=>console.log(n1*n2*n3*n4*n5);        //Arrow=>Functions
// // numbers(1,2,3,4,5);



// // const sum=(n1,n3)=>console.log(n1+n3);
// // sum(1,42);*/






// // //Higher order functions ===>map,filter,reduce



// // const numbers =[25,35,12,15,30,];
// // const mul=numbers.map(item=>item*item);     //MAp
// // console.log(mul);



// /*const arr=[1,2,3,6,4,3,12,34,36];
// const div3=arr.filter(num=>num%3==0);
// console.log(div3);


// //json

// const names=[
//     {name:"kuyya",number:45},        ///filter
//     {name:"bokada", number:18},
//     {name:"dhobi",number:7}

// ]
// const dhoni=names.filter(virat=>virat.number==7);
// console.log("Thala for a reason",dhoni);*/




// const numbers=[10,20,30,40,50];
// const  sum=numbers.reduce(function(acc,stu){
//     return acc+stu;
// },0)
// console.log(sum);

//const total=165.00;
//console.log("order total:",total)

//let name="lakshman pala";
//console.log(`My name is ${name}`);


/*let coffee=50;
let bagles=30;
let soup=90;
cost=2*coffee+2*bagles+1*soup;
console.log(`Cost of food :${cost}`);

let tax=cost/10;
console.log(`tax is :${tax}`);
console.log(`Total cost is: ${cost+tax}`)*/



/*let currentTemparature=25;
if (currentTemparature>=25){
    console.log("It's warm day!!");
}else{
    console.log("it's bit cool");
}*/



/*let personAge=23;
console.log(personAge>=18);
console.log(personAge<18);*/


/*let isPremiumMember=true;
let CustomerTotalspent=150;
let discount=CustomerTotalspent/10
if ((isPremiumMember===true || CustomerTotalspent>=100 )){
    console.log("Eligible for discount");
    console.log(`Discount is ${discount}`);

}else{
    console.log("Not eligible for discount");
}   */


    /*let coinFlip=Math.random();
    let result='';
    if (coinFlip<0.5){
        result="its Head"
    }
    else{
        result="its tails"
    }
    console.log(result)*/


    /*let userPassword="Surya@1234";
    let isPasswordstrong='';
    if (userPassword.length>8){
        isPasswordstrong=true;
    }else{
        isPasswordstrong="false";
    }
    console.log(`Its a ${isPasswordstrong} and the password is ${userPassword} `);*/



    /*let dayoFtheweek=5;
    if (dayoFtheweek===0 || dayoFtheweek===6){
        console.log("Its weekend ochh!!");
    }else{
        console.log("Its weekday!!")
    }*/



      /*  let studetscore=76;
        if (studetscore>=90 && studetscore<=100){
            console.log("A");
        }else if(studetscore>=80 && studetscore<90){
            console.log("B");
        }else if (studetscore>=70 && studetscore<80){
            console.log("C");
        }else{
            console.log("Fail");
        }  */


          /*  let applicantCGPA=3.2;
            let applicantSATscore=100;
            let isAdmit;
            if (applicantCGPA>=3.5 && applicantSATscore>=120){
                isAdmit=true;
            }else if(applicantCGPA<3.5 && applicantSATscore>=1400){
                isAdmit=true;
            }else{
                isAdmit=false;
            }
            console.log(isAdmit);  */



            /* let var1=0 ? 'Hello':'haii';
             console.log(var1);

             let var2=5 && "Hii";
            console.log(var2);              //=>IF SHORTCUTS


            let var3="lucky"/2 || "surya";
            console.log(var3);*/




            ///==>Objects practice
            const car={
                brand:"toyota",
                model:"Innova",
                year:2020
    

            };
            console.log(car);
            console.log(car.model);
            console.log(car.year);
            car.year=2022;
            console.log(car);
            car.color="black";
            console.log(car);
            delete car.model;
            console.log(car);


