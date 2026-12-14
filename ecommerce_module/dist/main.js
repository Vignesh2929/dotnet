// import { callUsers } from "./model/User.js";
// import { Product } from "./model/Product.js";
// import {callorder, Order} from "./model/Order.js";
// let user=callUsers({name:"sai",phoneNo:9876543210,age:25,email:"sai@gmail.com",address:"Machilipatnam"})
// console.log(user);
// let order=callorder({orderid:1,productid:1,userid:1,orderDate:new Date(),deliveryData:new Date()})
// console.log(order);
// class Display extends Product{
//     static callProductProperties(){
//         let p1=new Product({name:"laptop",brand:"Hp",price:5200});
//         console.log(p1.getProducts());
//         p1.productDetails.name="Mobile";
//         p1.productDetails.brand="One Plus";
//         console.log("Updated Product Name:",p1.getProducts());
//     }
// }
import { subject } from "./decorator/subject.js";
let n = new subject("Hello");
console.log(n.name);
//# sourceMappingURL=main.js.map