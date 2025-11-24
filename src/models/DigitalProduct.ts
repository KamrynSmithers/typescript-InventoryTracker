import {product} from "./product.ts"

export class DigitalProduct extends product {
    fileSize: number

constructor (weight: number, sku:string, name:string, price:number, fileSize:number)
super (weight, sku, name, price, fileSize)
}

getPriceWithTax () : string {
    return this.price
}

get forFileSize () : string {
    return `Occupies ${this.fileSize} `
}

isDigital(): boolean {
return true
}