class A {
    show() {
        console.log("Class A");
    }
}

interface B {
    displayB(): void;
}

interface C {
    displayC(): void;
}

class D extends A implements B, C {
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