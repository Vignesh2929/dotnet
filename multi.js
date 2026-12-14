"use strict";
class A {
    title = "Hello world";
    display() {
        console.log("Welcome to the typescript");
    }
}
class B extends A {
    displaytext() {
        console.log("Text is typescript");
    }
}
class C extends B {
    displayname() {
        console.log("My name is Vignesh");
    }
}
let obj = new C();
console.log(obj.display());
console.log(obj.displaytext());
console.log(obj.displayname());
console.log(obj.title);
