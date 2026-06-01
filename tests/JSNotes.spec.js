console.log("Hello world") // to print something in console
//these are comments
/* 
Variables will decide the type on run time based on the nature of the value passed 
till es5 -var represents the variables 
from es6 - var, let, const are avaibale to represt the variables.
*/
let a = 4
console.log(a)
console.log(typeof (a))//to know the data type of the variable use the function : typeof(variable)

let b = 25.266
console.log(b)
console.log(typeof (b))// all numbers are distinguised as type number irrespective of interger or float

let c = "Riyamol"
console.log(typeof (c)) //Identified as string data type

let bbol = true
console.log(typeof (bbol))//Identified as Boolean data type

let expire = "true"
console.log(typeof (expire))//Identified as string data type

let d
console.log(typeof (d))//Identified as Undefined data type

let e = 0
console.log(typeof (e))// Identified as number data type

let f = null
console.log(typeof (f))// Identified data type as object

// operators 
var g = a + b // +,-,*,/,%,++,--,**(exponential) are the arithmetoical operators

//var vs let vs const

var g = a + b
var g = "Riya"
console.log(g) // variables can be redeclared with var keyword and cant be redeclared using let keyword
// if var variables are declared globally it has global scope and if declared in function level it has function level scope only
let L = 10
L = "Reassigned"// variables can be reassigned using the var and let key words. But with const unable to reassign.
Console.log(L) // prints the value "reassigned" --
// let variables scope is either global level or block level.

const M = 10
M = " const Reassigned"
console.log(M) // Throws error as const cant be reassigned.

// not operator to reverese the boolean values
console.log(!required) // works only for boolean operators
____________________________________________________________________________________________________________
//loops
/* 3 loops, while : used when conditions are checked true or false to enter the loop
for : used when the number of iterations are known 
do while; used when action has to be executed atleast once. use semicolon mandatorily after the while condition 

use break statement anytime to terminate the loop if the condition satisfies.

 Conditional statements
 1.If {} else 
 2.If {} else If{} else

Logical operators: 
1. && return true when both conditions are true 
2. || return true if one of thecondition is true
3.! reverese the result 
*/
-----------------------------------------------------------------------------------------------------
    //Arrays
    /*
    var marks=Array(6)// to initialize the array and its size
    console.log(marks)// prints : [ <6 empty items> ]
    var marks = new Array(1, 2, 3, 4, 5, 6)// to initialize the elements
    console.log(marks)// prints: [1,2,3,4,5,6]
    var marks = new Array(6)   // same as Array(6) → empty slots
    var marks=[1, 2, 3, 4, 5, 6]// simple way of initialization of array
    console.log(marks)//prints: [1,2,3,4,5,6]
    
    marks[2]=8 // to assign the value to a particular index. console.log(marks): [0,1,8,3,4,5,6]
    
    Array Methods:
    1. marks.length // Print the size of the array. 
    2.marks.push(7) // appends 7 at the end of the array. console.log(marks)//prints: [1,2,3,4,5,6,7]
    3.marks.pop()// removes last element of the array. console.log(marks)//prints: [1,2,3,4,5,6]
    4.marks.unshift(0)// adds 0 at the starting of the array. console.log(marks)//prints: [0,1,2,3,4,5,6]
    5.marks.indexof(2) // prints the index of the element 2-- second index 
    6.console.log(marks[1]) // print the first index value which is 1
    7.subarray = marks.slice(1,4) // to make an array from the part of an existing array.start index vlaue is included but end index value is not included. console.log(subarray): [1,2,3]. 
                                    Since its a subarray no need to mention the variable type as var again. it will be automatically assigned as var.
    8.subarray = marks.slice(-4,-1)// array will be created from the end of the array .console.log(subarray): [3,4,5].  
    9.subarray = marks.slice(undefined,4) // subarray will be created from the beggining of the array. console.log(subarray): [0,1,2,3].
    10.console.log(marks.includes(8)) // prints false: Used to verify whether the element is present in the array or not. prints the boolan value as true or false.
    11.marks.shift() // remove the element from beginning.If the array is empty undefined is retured. console.log(marks)//prints: [1,2,3,4,5,6]. 
    12.marks.splice(start index,delete count,newelement,new element) //To remove,insert or replace the elemnts of an array and returns the modified array.
                      marks.splice(2,1,8,9,10); console.log(marks)// [0,1,8,9,10,3,4,5,6]
                      marks.splice(2, 0, 2); console.log(marks)// [0,1,2,8,9,10,3,4,5,6]
                      marks.splice(3, 3); console.log(marks)// [0,1,2,3,4,5,6]
    13. marks.reduce((acc,curr)=>{logic},Initial value) // To do aggregation(sum,count,grouping), single result from array, transforming structure
    14, let newarray=marks.filter(x=> filter condition for x) // to filter the array values and return the filtered array
    15. var mappedarray=newarray.map(x=>x*2) // transforms each element of an array and returns a new array.Take every item → modify it → give me a new array
        filter,map and reduce can be chained as :  var totalsum= marks.filter(x=>x%2==0).map(x=>x*2).reduce((sum,value)=>sum+value,0)
    
    16. console.log(marks.sort((a, b) => a - b));// prints array in ascending order
    17. console.log(marks.reverse((a, b) => a - b));//prints array in descending order
    18. let stringarray = ["Apple","apple","banana","orange"]
        console.log(stringarray.sort());  // print the sorted string array in ascending order 
    19.console.log(stringarray.reverse()); // print the sorted string array in descending order
    */
    -------------------------------------------------------------------------------------------------------
        //Functions

        /* 3 ways of declaring a function 
        
        1. using function key word: function add(a, b) {
                                                    return a+b
                                                }
                                                let sum = add(2 , 3)
                                                 console.log(sum) // prints the sum and the function can be called using the function name 'add'
        
        2. Anonymous functions :  let sum = (a, b) => {
                                        return a+b
                                    }
                                    console.log(sum(2,3)) // Only anonymous functions can be ssigned to a variable. Variable name can be used to reuse the functin.
        3.Anonymous function with out return statement : let sum = (a, b) => a+b
                                                         console.log(sum(2,3))  // Function can be used using the variable and in runtime the compiler converts the statement as like in point number 2
        */
        -----------------------------------------------------------------------------------------------------
            Strings: strings can be initialized using single quotes ' ' or double quotes "".
    /*
    Methods for strings:

    let day = 'Tuesday'
1. console.log(day.length) //to find the length of the string. Output:7 
2. console.log(day[1]) // to find the character at an index in the strings.Output:u 
3. console.log(day.slice(4, undefined)) // To create a substring from the string. Output:day
4. console.log(day.split('s')) // To create the array of string with respect to the  charater passed. Output:['tue','day']
5. console.log(day.indexOf('d')) // to find the index of the characters in the strings.Output:4
6. console.log(day.indexOf('d',5))// To find the index of an element after a particular index. If element not fount prints -1 as output
7.console.log(day + " is holiday") // To concatenate 2 string use '+' .Output: Tuesday is holiday
8.let date1 = '23'; let date2="24" ;
    console.log(parseInt(date1) + parseInt(date2)) // to convert string to integer type. output: 47
9.let num1 = 47; let num2 = 50;
    console.log(num1.toString() + " "+num2.toString()) // to convert integer to string.output: 47 50
10.let day = ' Tuesday ' 
    console.log(day.trim()) // to trim the white spaces from the starting and end of the string. output:Tuesday
11. console.log(day.includes("success")) // to check the existence. writed true or false. Output: false
12. let str = 'hello world'; 
    console.log(str.replace('world','Riya')) // to replace the same string and returns the modified string. Output: hello Riya
13. let str2 = 'apple apple banana Apple'
    console.log(str2.replaceAll('apple','Orange')) // to replace all the occurance of a content in a string and retuens the modified string. Output: 'Orange Orange banana Apple'
14. console.log(day.toUpperCase()) // to convert the string to upper case. Output: TUESDAY
15. console.log(day.toLowerCase()) // to convert the string to lower case. Output: tuesday
16. let str = 'hello world'
    console.log(str.startsWith('hello')) // verify the search string matching with starting of the string and returns true or false. Outpt: True
17. console.log(str.endsWith('worlD')) // verify the search string matching with end of the stringand returns true or false. Outpt: false
18. let array1 = ['a', 'b', 'c']
    console.log(array1.join('-')) //adds all the elements in the array as a string seperated by the string passed over the parameter. Output: 'a-b-c'
19. console.log(day.concat('concated ', str)) // to concatenate 2 string. But normally use + operator, to do the same. Output: Tuesday concated hello world
*/
---------------------------------------------------------------------------------------------

    Objects :  is a group of properties.property can be defined in key value pairs.It contains variables, array, functions and sub objects.
        json: Java script object notation
//Sample program
let person = {
    Firstname: 'Riya',
    MiddleName: 'Sussan',
    LastName: 'Easow',
    Age: 29, // Integer value 
    Status: "Open",
    Skills: ['Selenium', 'Java', 'Playwright', 'Javascript', 'TypeScript'],
    jobs: {
        TCS: {
            Title: "System engineer",
            Years: 3
        },
        Samsotech: {
            Title: 'Software QA',
            Years: 4
        }
    },
    Currentstatus: function () {   //Function inside an object
        console.log(this.Status)
    }
}
console.log(person.Firstname + person.MiddleName + person.LastName) // To access the properties of object use the object name and . operator
console.log(person['Firstname']) //This syntax also can be used for accessing the properties of the object. Object['property']
person.Currentstatus()
person.Status = "Open to work and learn"   // Object properties can be reassigned 
person.Currentstatus()
delete person.Age             // To delete the object property
console.log('age' in person)  //to check whether the property is present in object or not returns the boolean value. True or false
console.log(person)
for (let key in person.Skills) {     //to iterate over the object or the array property in an object use loops
    console.log(person.Skills[key])
}
let totalexperience = 0
for (let key in person.jobs) {
    totalexperience += person.jobs[key].Years
}
console.log(totalexperience)
totalexperience = Object.values(person.jobs).reduce((exp, company) => exp + company.Years, 0) // Object.values(person.jobs)-- this returns the array of the values from object avoiding the key
console.log(totalexperience)
if (totalexperience > 5 && person.Skills.includes("Javascript")) {
    console.log("Eligible candidate")
}
------------------------------------------------------------------------------------------
    Classes : from ES6 engine onwards class is introduced.Use keyword "class" to create a class
    // Sample program
    module.exports = class person { //modules.exports = this syntax is used to make the class available public 
        //so that other files can  access this class by importing using the keyword require('./filename)
        Age = 29;                           // Class variables and have scope throughout the class
        get Status() {            // if the class property contains multiple line then use getter method to define it.
            console.log(this.Age)
        }
        constructor(firstname, lastname) {     // Constructor is created using the key word constructor.Every time object is created constructor is executed.
            this.firstname = firstname;         //Instance variables have scope inside the constructor only.Constructor will activate the object instance variables using this keyword.
            this.lastname = lastname;
        }
        Fullname() {
            console.log(this.firstname + this.lastname)
        }
    }
let object = new person()    // Object is the instance of the class.to access the class properties create object of the class using new keyword. 
//everytime one object is created constructed is executed by default
let object1 = new person("riya", "Easow") //Parameterizes objects and this will invoke te constructor with parameter.
console.log(object.Age)
object.Status           // Using the getter class property can be accessed via class object
object1.Fullname()  // while accessing the functions via object use paranthesis () after the function name.

//To import in another class use the below syntax in new file to access the class
const personclass = require('./Basics.js')   // veriable name used to store the file path should be used to create the object of this
let obj1 = new personclass("riya", "easow") // constructor in initialized and activated.
obj1.Fullname()

/*Inheritance is the main pillar of the object oriented programming
one class can aquire the properties from another class. 
The class which inherits the properties is called subclass or derived class or child class. 
The class from which the properties are inherited is called super class or parent class. */

//Sample code 
const inheritclass = require('./Basics.js')   // super class file path should be saved as a variable using require keyword
class pet extends inheritclass {      // use extends keyword to inherit the super class. 
    //Here pet is the subclass.class available in the path pointed in the inheritclass variable is the superclass
    get status() {                    // if sub class and super class has properties of same name then priority will be given to sub class property.
        console.log("this is child class property")
    }
    constructor(Firstname, Lastname) {  //subclass constructor has to be created as exactly matching the signature of the super class constructor while inheriting.
        super(Firstname, Lastname)   //in subclass constructor first line should be the calling/activating of super class constructor using the "super" keyword.
    }
}
let petobj1 = new pet("Romin", "Joseph")  // child class constructor will be executed and thus superclass constructor will be executed.
petobj1.Fullname()  // child class object can be used to access the parent class properties.




