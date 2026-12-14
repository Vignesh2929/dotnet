"use strict";
class Child {
    father() {
        console.log("Father's property");
    }
    mother() {
        console.log("Mother's property");
    }
}
const obj = new Child();
obj.father();
obj.mother();
