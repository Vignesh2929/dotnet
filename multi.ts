class A{
    title:string="Hello world";
    display():void{
        console.log("Welcome to the typescript")
    }
}
class B extends A{
    displaytext(): void {
        console.log("Text is typescript");
    }
}
class C extends B{
    displayname():void{
        console.log("My name is Vignesh");
    }
}
let obj=new C();
console.log(obj.display());
console.log(obj.displaytext());
console.log(obj.displayname());
console.log(obj.title);