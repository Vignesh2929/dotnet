function course(Target:Function){
    console.log("Course decorator");
    console.log("Class Name",Target);
}
@course
export class subject{
    name:string;
    constructor(name:string){
        this.name=name;
        console.log("Subject object created");
    }
}
function university(Target:Function){
console.log("university decorator");
console.log("Class Name",Target);
}
@university
export class college{
    name:string;
    constructor(name:string){
        this.name=name;
        console.log("college object created");
    }
}