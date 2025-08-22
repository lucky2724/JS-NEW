/*var num=20;
function square(){
    var sqr=num**2;
    console.log("square is:",sqr);
}
console.log("num is:",num);
square()*/



/*let a=20;
let b=30.36;                                             type
let c="Lucky pala";
console.log(a);
console.log(b);
console.log(c);
console.log(typeof(a));
console.log(typeof(b));
console.log(typeof(c));*/


/*let users={
    name:"lucky",
    age:20                                            objects
}
console.log(users.age);                               */

//let arr=[1,4,2,"lucky",23,"Boww"];
//console.log(arr);                                                      #ARRAy

 function convertTofahrenheit(celsius){
            return(celsius*9/5)+32;
        }
        console.log(convertTofahrenheit(25))


        function convertToCelsius(Fahrenheit){
            return(Fahrenheit-32)*5/9;
        }
        console.log(convertToCelsius(86))


        function convertTemparature(degrees,unit){
            if (unit==='C'){
                return `${(convertTofahrenheit(degrees))}F`;

            }else if(unit==='F'){
                return `${convertToCelsius(degrees)}C`;

            }else{
                return 'Invalid';
            }

        }
        console.log(convertTemparature(25,'C'));
        console.log(convertTemparature(86,'F'));