import {product} from "./product.ts"

export class PhysicalProduct extends product {
weight: number

constructor (weight: number, sku:string, name:string, price:number) {
super (sku, name, price)
this.weight = weight 
}

getPriceWithTax () : string {
    return ( 1 * .1) * this.price
}

get forWeight () {
    return `${this.weight}`
}

isPhysical(): boolean {
return true
}}