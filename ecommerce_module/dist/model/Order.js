export class Order {
    constructor(orderDetails) {
        this.orderDetails = orderDetails;
    }
    getOrders() {
        return this.orderDetails;
    }
}
export function callorder(details) {
    let o1 = new Order(details);
    return o1.getOrders();
}
//# sourceMappingURL=Order.js.map