interface Father {
    father() : void;
}

interface Mother {
    mother() : void;
}

class Child implements Father, Mother {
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