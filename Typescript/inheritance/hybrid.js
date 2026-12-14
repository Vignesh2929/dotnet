"use strict";
class A {
    show() {
        console.log("Class A");
    }
}
class D extends A {
    displayB() {
        console.log("Interface B");
    }
    displayC() {
        console.log("Interface C");
    }
}
const obj = new D();
obj.show();
obj.displayB();
obj.displayC();
