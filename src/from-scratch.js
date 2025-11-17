class Rectangle {
  constructor(length, width){
    this.length = length;
    this.width = width;
  }

  getArea(){
    return this.length * this.width;
  }

  getPerimeter(){
    return this.length * 2 + this.width * 2;
  }

  isSquare(){
    return this.length === this.width;
  }
}

class Vehicle {
  passengers = [];
  constructor(type, capacity, color = 'black'){
    this.type = type;
    this.capacity = capacity;
    this.color = color;
  }

  paint(color) {
    this.color = color;
    return this.color;
  }

  addPassenger(passenger) {
    if(this.passengers.length  < this.capacity){
      this.passengers.push(passenger);
      return this.passengers.length;
    }
    return -1;
  }
}

class PasswordManager {
  #password;
  constructor(password){
    this.#password = password;
  }
  checkPassword(attempt){
    return this.#password === attempt;
  }
  setPassword(oldPassword, newPassword){
    if(oldPassword !== this.#password){
      return false;
    }
    this.#password = newPassword;
    return true;
  }
}

class TodoList {
  #items = [];
  constructor(title){
    this.title = title;
  }

  addItem(description) {
    this.#items.push(description);
    return this.#items.length;
  }

  removeItem(description){
    const index = this.#items.findIndex((item) => item === description);
    if(index === -1){
      return null;
    }
    const oldElement = this.#items.splice(index, 1);
    return oldElement[0];
  }
  getItems(){
    return [...this.#items];
  }
}


class BankAccount {
  #balance;
  static #totalBalances = 0;
  constructor(firstName, lastName, balance = 0){
    this.firstName = firstName;
    this.lastName = lastName;
    this.#balance = balance;
    BankAccount.#totalBalances += balance;
  }
  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  deposit(amount){
    this.#balance += amount;
    BankAccount.#totalBalances += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  withdraw(amount){
    if(this.#balance < amount){
      return 'You do not have enough funds.';
    }
    this.#balance -= amount;
    BankAccount.#totalBalances -= amount;
    return `Your balance is $${this.#balance.toFixed(2)}.`
  }
  static getTotalHoldings(){
    return BankAccount.#totalBalances;
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
