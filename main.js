// Write a JavaScript program to create a class called "Person" with properties for name, age and country.
// Include a method to display the person's details.
// Create two instances of the 'Person' class and display their details.

class Person {
  constructor(name, age, country) {
    this.n = name;
    this.a = age;
    this.c = country;
  }
  getDetails() {
    console.log(
      `userName is: ${this.n}, user age is: ${this.a}, country is: ${this.c}`
    );
  }
}

let person1 = new Person("amany", 22, "Minya ElQamh");
let person2 = new Person("esraa", 23, "Cairo");

console.log(person1);
console.log(person2);

person1.getDetails();
person2.getDetails();


//  Write a JavaScript program to create a class called 'Rectangle' with properties for width and height.
//  Include two methods to calculate rectangle area and perimeter.
// Create an instance of the 'Rectangle' class and calculate its area and perimeter.

class Rectangle {
  constructor(width, height) {
    this.w = width;
    this.h = height;
  }

  calcArea() {
    return `Rectangle Area IS : ${this.w * this.h}`;
  }
  calcPerimeter() {
    return `Perimeter IS : ${2 * (this.w + this.h)}`;
  }
}

let rectangle1 = new Rectangle(12, 15);

console.log(rectangle1.calcArea());
console.log(rectangle1.calcPerimeter());


// Write a JavaScript program that creates a class called 'Vehicle' with properties for make, model, and year.
// Include a method to display vehicle details.
//  Create a subclass called 'Car' that inherits from the 'Vehicle' class and includes an additional property for the number of doors.
//  Override the display method to include the number of doors.

class Vehicle {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  getVehicleDetails() {
    return `Vehicle make:${this.make} ,Vehicle Model : ${this.model}, Vehicle year : ${this.year} `;
  }
}

let vehicle1 = new Vehicle("bm", "2020", 2021);
console.log(vehicle1.getVehicleDetails());

class Car extends Vehicle {
  constructor(make, model, year, numDoors) {
    super(make, model, year);
    this.nDoors = numDoors;
  }
  getVehicleDetails() {
    return `${super.getVehicleDetails()},num of doors: ${this.nDoors}`;
  }
}

let car1 = new Car("Jeep", "2019", 2020, 4);
console.log(car1.getVehicleDetails());



// Write a JavaScript program that creates a class called "BankAccount" with properties for account number and balance.
// Include methods to deposit and withdraw money from the account.
// Create some instances of the "BankAccount" class, deposit some money, and withdraw a portion of it.

class BankAccount {
  constructor(accNum, balance) {
    this.accNum = accNum;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`Deposit : ${this.balance}`);
  }

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdraw : ${this.balance}`);
    } else {
      console.log(`${amount} not found to withdraw`);
    }
  }
}

let bank1 = new BankAccount(20, 2000);
console.log(bank1);
bank1.deposit(1000);
bank1.withdraw(2000);

// Write a JavaScript program that creates a class called 'Shape' with a method to calculate the area.
// Create two subclasses, 'Circle' and 'Triangle', that inherit from the 'Shape' class and override the area calculation method.
// Create an instance of the 'Circle' class and calculate its area. Similarly, do the same for the 'Triangle' class.

class Shape {
  getArea() {
    console.log("method-> calc area");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super(); // شغل الكونستركتور الاب الاول
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius * this.radius;
  }
}

let circle1 = new Circle(7);
console.log(circle1.getArea());

class Rectangles extends Circle {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  getArea() {
    console.log(`Rectangle Area -> ${this.width * this.height}`);
  }
}
let rectangle2 = new Rectangles(8, 9);
rectangle2.getArea();

// Write a JavaScript program that creates a class called 'Employee' with properties for name and salary.
// Include a method to calculate annual salary.
// Create a subclass called 'Manager' that inherits from the 'Employee' class and adds an additional property for department.
// Override the annual salary calculation method to include bonuses for managers. Create two instances of the 'Manager' class
// and calculate their annual salary.

class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  calcAnnualSalary() {
    return this.salary * 12;
  }
}
class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);
    this.department = department;
  }
  calcAnnualSalary() {
    let baseSalary = super.calcAnnualSalary(); // 6000*12
    let bonuses = 0.1; //10%                          // 72000*10%---->bonuses

    return baseSalary * bonuses + baseSalary;
  }
}

let manager1 = new Manager("ali", 6000, "IT");

console.log(manager1.department);
console.log(manager1.calcAnnualSalary());


// Write a JavaScript program that creates a class called University with properties for university name and departments.
// Include methods to add a department, remove a department, and display all departments.
// Create an instance of the University class and add and remove departments.

class University {
  constructor(uName) {
    this.name = uName;
    this.departments = [];
  }

  addDepartment(depart) {
    this.departments.push(depart);
  }

  removeDepartment(department) {
    let index = this.departments.indexOf(department);
    if (index !== -1) {
      //(index = -1) -> department not exist
      this.departments.splice(index, 1);
      console.log(`this department ${department} is deleted successfully`);
    } else {
      console.log(`this department ${department} not found`);
    }
  }

  displayDepartments() {
    if (this.departments.length === 0) {
      console.log("no departments available");
    } else {
      console.log(`All Departments in ${this.name} :-`);
      this.departments.forEach((dep) => console.log(dep));
    }
  }
}

let cairoUni = new University("Cairo University");
cairoUni.displayDepartments();
cairoUni.removeDepartment("ggggg");

cairoUni.addDepartment("AI");
cairoUni.addDepartment("IT");
cairoUni.displayDepartments();

cairoUni.removeDepartment("IT");
cairoUni.displayDepartments();


// write a program class that takes name and password and protect once and another private

class Users {
  #password; //private
  constructor(name, password) {
    this._name = name; //protected-like
    this.#password = password;
  }

  #getPass() {
    return this.#password;
  }

  showPrivateDate() {
    return this.#getPass();
  }
}

let userOne = new Users("amany", 5555555);
// console.log(userOne.#password)       //error (property private)
// userOne.getPass()                   //error  (method private)
console.log(userOne.showPrivateDate());

console.log(userOne._name);



// This code defines a Product class with basic product information,
// and a DiscountedProduct class that extends it to calculate the final price after discount
// and show a warning when the discount exceeds 50%.

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}
class DiscountedProduct extends Product {
  constructor(name, price, discountPercentage) {
    super(name, price);
    this.discountPercentage = discountPercentage;
  }

  getFinalPrice() {
    if (this.discountPercentage > 50) {
      console.warn("High Discount!");
    }
    const discAmount = this.price * (this.discountPercentage / 100);
    const finalResult = this.price - discAmount;
    return finalResult;
  }
}

let bag = new DiscountedProduct("bag", 1000, 50);
console.log(bag.getFinalPrice());

let laptop = new DiscountedProduct("laptop", 10000, 60);
console.log(laptop.getFinalPrice());


// This class maps user data coming from an API into a User object
// and provides a getter to return a formatted full name using the user's name and username.

class User{
  constructor(userData){
   this.name=userData.name;
   this.username=userData.username;
  }
  get FullName(){
    return `name is : ${this.name} || username is : ${this.username}`
  }
}

async function getAllUsers() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let usersData = await response.json();
    let userInstances=usersData.map(u=>new User(u));
    userInstances.forEach(user=>{
      console.log(user.FullName)
    })
  } catch (error) {
    console.error(error);
  }
}
getAllUsers();



// create class "HotelRoom" uses a static property to track
// how many rooms have been created, with a static method to display that count.

class HotelRoom{
  static totalRoomsCreated=0;
  constructor(roomNum,daysReserved){
    this.roomNum=roomNum;
    this.daysReserved=daysReserved

    HotelRoom.totalRoomsCreated++;
  }

  static getTotalRoomsCreated(){
    return this.totalRoomsCreated
  }
}

let room1=new HotelRoom(325,2);
let room2=new HotelRoom(782,1);
let room3=new HotelRoom(212,3);
console.log(HotelRoom.getTotalRoomsCreated())
// console.log(room2.getTotalRoomsCreated())       //error (static method access only class not object)


//Digital Library System

class Book{
  #price;
  constructor(title,author,price){
    this.title=title;
    this.author=author;
    this.#price=price;
  }
  getDetails(){
    return `Book Title:- ${this.title} ,Author :- ${this.author}`
  }
  getPrice(){
    return this.#price;
  }
}

class EBook extends Book{
  constructor(title,author,price,fileSize){
    super(title,author,price);
    this.fileSize=fileSize;
  }

  getDetails(){
    return `${super.getDetails()},fileSize :${this.fileSize}MB`
  }
}

class Library{
  static totalBooks=0;
  #books=[];
  addBook(book){
    // اتاكد ان اللي بعته فعلا كتاب 
    if(book instanceof Book){
      this.#books.push(book);
      Library.totalBooks++;
    }else{
      console.log('only objects of type Book can be added!!')
    }  
  }
  listBooks(){
    this.#books.forEach((book)=>{
      console.log(book.getDetails())
    })
  }
}

let book1=new Book("Clean Code", "Robert Martin", 800)
let ebook1 =new EBook("Learn JS", "John Doe", 200, 15);
let ebook2 =new EBook("React Guide", "Jane Smith", 300, 25);

let library=new Library();

//add Books to Library
library.addBook(book1)
library.addBook(ebook1)
library.addBook(ebook2)

//display allBooks in Library
library.listBooks();

console.log(Library.totalBooks)   //3