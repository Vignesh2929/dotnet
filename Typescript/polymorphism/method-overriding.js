"use strict";
class Animal {
    sound() {
        console.log("Animal makes sound");
    }
}
class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}
class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}
const a = new Dog();
const b = new Cat();
a.sound();
b.sound();
