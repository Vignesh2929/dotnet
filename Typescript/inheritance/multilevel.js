"use strict";
class A {
    displayA() {
        console.log("Class A");
    }
}
class B extends A {
    displayB() {
        console.log("Class B");
    }
}
class C extends B {
    displayC() {
        console.log("Class C");
    }
}
const obj = new C();
obj.displayA();
obj.displayB();
obj.displayC();
