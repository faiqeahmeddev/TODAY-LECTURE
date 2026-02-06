function myFunction() {
    console.log("Hello World");}
    myFunction();



   ( function test () {
        console.log("This is a test function");
    })();
    

   ( function () {

        console.log("Anonymous function");
    })();   

(function  (mname ,cast) {
    console.log("Name is:", mname , cast);
}
)("John" , "Doe");






// let result = (function  data ( uname , age ) {
// return uname + " is " + age + " years old.";
// } ) (" ali ", 24 )


const obj = {
    uname : "ali ",
    uage : 24,
    data: ( ) => {
        console.log(obj.uname + " is " + obj.uage + " years old.");
    }}
    
obj.data();


function add ( num ){
    if ( num <= 1 ) return 1; 
    return num * add ( num - 1 );
}
console.log (add(4))