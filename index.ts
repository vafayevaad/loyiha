// class Car {
//   model: string;
//   year: number;
//   color: string;

//   constructor(model: string, year: number, color: string) {
//     this.model = model;
//     this.year = year;
//     this.color = color;
//   }

//   changeColor(newColor: string): void {
//     this.color = newColor;
//   }

//   displayInfo(): void {
//     console.log(`Model: ${this.model}, Yil: ${this.year}, Rang: ${this.color}`);
//   }
// }

// const car1 = new Car("Chevrolet Cobalt", 2022, "Oq");

// car1.changeColor("Qora");
// car1.displayInfo();

// // 2-masala

// class Student {
//   firstName: string;
//   lastName: string;
//   grade: number;

//   constructor(firstName: string, lastName: string, grade: number) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.grade = grade;
//   }

//   getFullName(): string {
//     return `${this.firstName} ${this.lastName}`;
//   }

//   changeGrade(newGrade: number): void {
//     this.grade = newGrade;
//   }
// }

// const student1 = new Student("Ali", "Valiyev", 9);
// console.log(student1.getFullName());
// console.log(`Sinf: ${student1.grade}`);

// // 3-masala

// class BankAccount {
//   private balance: number;

//   constructor(initialBalance: number) {
//     this.balance = initialBalance;
//   }

//   deposit(amount: number): void {
//     this.balance += amount;
//     console.log(`${amount} qo'shildi. Joriy balans: ${this.balance}`);
//   }

//   withdraw(amount: number): void {
//     if (amount > this.balance) {
//       console.log("Xatolik: balansdan ortiq pul yechib bo'lmaydi!");
//       return;
//     }
//     this.balance -= amount;
//     console.log(`${amount} yechildi. Joriy balans: ${this.balance}`);
//   }
// }

// const account1 = new BankAccount(1000);

// account1.deposit(500);
// account1.withdraw(2000); 
// account1.withdraw(300);

// // 4-masala

// class UserAccount {
//   public username: string;
//   private password: string;
//   protected isActive: boolean;

//   constructor(username: string, password: string) {
//     this.username = username;
//     this.password = password;
//     this.isActive = true;
//   }

//   changePassword(oldPassword: string, newPassword: string): void {
//     if (oldPassword === this.password) {
//       this.password = newPassword;
//       console.log("Parol muvaffaqiyatli o'zgartirildi.");
//     } else {
//       console.log("Xatolik: eski parol noto'g'ri.");
//     }
//   }

//   protected checkActivity(): boolean {
//     return this.isActive;
//   }
// }

// const user1 = new UserAccount("ali_valiyev", "12345");

// console.log(user1.username); 

// user1.changePassword("12345", "newpass1");   
// user1.changePassword("wrong", "hack123");    

// // 5-masala

// interface Animal {
//   name: string;
//   age: number;
//   speak(): void;
// }

// class Dog implements Animal {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   speak(): void {
//     console.log(`${this.name} vov-vov deydi!`);
//   }
// }

// class Cat implements Animal {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   speak(): void {
//     console.log(`${this.name} miyov-miyov deydi!`);
//   }
// }

// const dog1 = new Dog("Rex", 3);
// const cat1 = new Cat("Murka", 2);

// dog1.speak();
// cat1.speak();

// 6-masala

// interface RentalItem {
//   id: number;
//   name: string;
//   pricePerDay: number;
//   rentItem(): void;
//   returnItem(): void;
// }

// class CarRental implements RentalItem {
//   id: number;
//   name: string;
//   pricePerDay: number;

//   constructor(id: number, name: string, pricePerDay: number) {
//     this.id = id;
//     this.name = name;
//     this.pricePerDay = pricePerDay;
//   }

//   rentItem(): void {
//     console.log(`${this.name} ijaraga berildi. Kunlik narx: ${this.pricePerDay}`);
//   }

//   returnItem(): void {
//     console.log(`${this.name} qaytarildi.`);
//   }
// }

// class HouseRental implements RentalItem {
//   id: number;
//   name: string;
//   pricePerDay: number;

//   constructor(id: number, name: string, pricePerDay: number) {
//     this.id = id;
//     this.name = name;
//     this.pricePerDay = pricePerDay;
//   }

//   rentItem(): void {
//     console.log(`${this.name} ijaraga berildi. Kunlik narx: ${this.pricePerDay}`);
//   }

//   returnItem(): void {
//     console.log(`${this.name} qaytarildi.`);
//   }
// }

// const car1 = new CarRental(1, "Chevrolet Nexia", 50);
// const house1 = new HouseRental(2, "2 xonali kvartira", 100);

// car1.rentItem();
// car1.returnItem();

// house1.rentItem();
// house1.returnItem();

// // 7-masala

// abstract class Calculator {
//   abstract add(a: number, b: number): number;
//   abstract subtract(a: number, b: number): number;
//   abstract multiply(a: number, b: number): number;
// }

// class BasicCalculator extends Calculator {
//   add(a: number, b: number): number {
//     return a + b;
//   }

//   subtract(a: number, b: number): number {
//     return a - b;
//   }

//   multiply(a: number, b: number): number {
//     return a * b;
//   }
// }

// const calc1 = new BasicCalculator();
// console.log(`Qo'shish: ${calc1.add(5, 3)}`);        
// console.log(`Ayirish: ${calc1.subtract(5, 3)}`);     
// console.log(`Ko'paytirish: ${calc1.multiply(5, 3)}`); 

// // 8-masala

// abstract class Shape {
//   name: string;

//   constructor(name: string) {
//     this.name = name;
//   }

//   abstract getArea(): number;
//   abstract getPerimeter(): number;
// }

// class Circle extends Shape {
//   radius: number;

//   constructor(radius: number) {
//     super("Doira");
//     this.radius = radius;
//   }

//   getArea(): number {
//     return Math.PI * this.radius ** 2;
//   }

//   getPerimeter(): number {
//     return 2 * Math.PI * this.radius;
//   }
// }

// class Rectangle extends Shape {
//   width: number;
//   height: number;

//   constructor(width: number, height: number) {
//     super("To'rtburchak");
//     this.width = width;
//     this.height = height;
//   }

//   getArea(): number {
//     return this.width * this.height;
//   }

//   getPerimeter(): number {
//     return 2 * (this.width + this.height);
//   }
// }

// const circle1 = new Circle(5);
// console.log(`${circle1.name} - Yuza: ${circle1.getArea().toFixed(2)}, Perimetr: ${circle1.getPerimeter().toFixed(2)}`);

// const rect1 = new Rectangle(4, 6);
// console.log(`${rect1.name} - Yuza: ${rect1.getArea()}, Perimetr: ${rect1.getPerimeter()}`);

// // 9-masala

// class Counter {
//   static count: number = 0;

//   constructor() {
//     Counter.count++;
//   }
// }

// const obj1 = new Counter();
// const obj2 = new Counter();
// const obj3 = new Counter();

// console.log(`Obyektlar soni: ${Counter.count}`); 

// // 10-masala

// class Logger {
//   private static instance: Logger;
//   private logs: string[] = [];

//   private constructor() {}

//   static getInstance(): Logger {
//     if (!Logger.instance) {
//       Logger.instance = new Logger();
//     }
//     return Logger.instance;
//   }

//   log(message: string): void {
//     this.logs.push(message);
//     console.log(`LOG: ${message}`);
//   }

//   showAllLogs(): void {
//     console.log("--- Barcha loglar ---");
//     this.logs.forEach((log, index) => {
//       console.log(`${index + 1}. ${log}`);
//     });
//   }
// }

// const logger1 = Logger.getInstance();
// logger1.log("Dastur ishga tushdi");

// const logger2 = Logger.getInstance();
// logger2.log("Foydalanuvchi tizimga kirdi");
// console.log(`Ikkalasi bir xil obyektmi? ${logger1 === logger2}`); 

// logger1.showAllLogs();

// // 11-masala

// class Account {
//   protected accountNumber: string;
//   protected holderName: string;
//   protected balance: number;

//   constructor(accountNumber: string, holderName: string, balance: number) {
//     this.accountNumber = accountNumber;
//     this.holderName = holderName;
//     this.balance = balance;
//   }

//   deposit(amount: number): void {
//     this.balance += amount;
//     console.log(`${amount} qo'shildi. Yangi balans: ${this.balance}`);
//   }

//   withdraw(amount: number): void {
//     if (amount > this.balance) {
//       console.log("Xatolik: balansdan ortiq pul yechib bo'lmaydi!");
//       return;
//     }
//     this.balance -= amount;
//     console.log(`${amount} yechildi. Yangi balans: ${this.balance}`);
//   }

//   checkBalance(): void {
//     console.log(`${this.holderName} (${this.accountNumber}) balansi: ${this.balance}`);
//   }
// }
// class AdminAccount extends Account {
//   private managedAccounts: Account[] = [];

//   addAccount(account: Account): void {
//     this.managedAccounts.push(account);
//     console.log("Yangi hisob qo'shildi.");
//   }

//   closeAccount(account: Account): void {
//     const index = this.managedAccounts.indexOf(account);
//     if (index !== -1) {
//       this.managedAccounts.splice(index, 1);
//       console.log("Hisob yopildi.");
//     } else {
//       console.log("Bunday hisob topilmadi.");
//     }
//   }
// }

// class CustomerAccount extends Account {

// }

// const admin1 = new AdminAccount("A001", "Admin Aliyev", 0);
// const customer1 = new CustomerAccount("C001", "Vali Valiyev", 1000);

// admin1.addAccount(customer1);

// customer1.deposit(500);
// customer1.withdraw(200);
// customer1.checkBalance();

// admin1.closeAccount(customer1);

// // 12-masala

// interface Sellable {
//   getPrice(): number;
// }

// class Product implements Sellable {
//   name: string;
//   price: number;
//   category: string;

//   constructor(name: string, price: number, category: string) {
//     this.name = name;
//     this.price = price;
//     this.category = category;
//   }

//   getPrice(): number {
//     return this.price;
//   }
// }

// class DiscountedProduct extends Product {
//   discountPercent: number;

//   constructor(name: string, price: number, category: string, discountPercent: number) {
//     super(name, price, category);
//     this.discountPercent = discountPercent;
//   }

//   getDiscountedPrice(): number {
//     return this.price - (this.price * this.discountPercent) / 100;
//   }

//   getPrice(): number {
//     return this.getDiscountedPrice();
//   }
// }

// const product1 = new Product("Noutbuk", 1000, "Elektronika");
// console.log(`${product1.name}: ${product1.getPrice()} so'm`);

// const discountedProduct1 = new DiscountedProduct("Telefon", 500, "Elektronika", 20);
// console.log(`${discountedProduct1.name}: asl narx ${discountedProduct1.price}, chegirmali narx ${discountedProduct1.getDiscountedPrice()}`);

// // 13-masala

// abstract class Character {
//   name: string;
//   health: number;

//   constructor(name: string, health: number) {
//     this.name = name;
//     this.health = health;
//   }

//   abstract attack(): void;
//   abstract defend(): void;
// }

// class Warrior extends Character {
//   attack(): void {
//     console.log(`${this.name} qilich bilan zarba beradi!`);
//   }

//   defend(): void {
//     console.log(`${this.name} qalqon bilan himoyalanadi!`);
//   }
// }

// class Mage extends Character {
//   attack(): void {
//     console.log(`${this.name} olov to'pi bilan hujum qiladi!`);
//   }

//   defend(): void {
//     console.log(`${this.name} sehrli to'siq yaratadi!`);
//   }
// }
// const warrior1 = new Warrior("Konan", 100);
// const mage1 = new Mage("Merlin", 80);

// warrior1.attack();
// warrior1.defend();

// mage1.attack();
// mage1.defend();