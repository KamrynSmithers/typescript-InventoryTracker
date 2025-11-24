export class product {
    sku: string;
    name: string;
    price: number;

constructor (sku:string, name:string, price:number) {
this.sku = sku
this.name = name
this.price = price
}

displayDetails () : string {
    return `sku: ${this.sku} "belongs to" ${this.name} and costs ${this.price}` }

getPriceWithTax (tRate = 0.07) : string {
    return (number: 1 *taxR) * this.price
}
}