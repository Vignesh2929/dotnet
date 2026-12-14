class Animal {
    sound() {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal {
    override sound() {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    override sound() {
        console.log("Cat meows");
    }
}

const a: Animal = new Dog();
const b: Animal = new Cat();

a.sound();
b.sound();