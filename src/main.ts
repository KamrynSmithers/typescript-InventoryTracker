import { PhysicalProduct } from "./models/PhysicalProduct"
import { DigitalProduct } from "./models/DigitalProduct"
import { calcTax } from "./utils/taxCalculator"
import { product } from "./models/product"

let item1 = new PhysicalProduct (2,"Perfumee", "string", 50)
let item2 = new DigitalProduct (333, "50", "Frame", 12, 50)
let products: product = [Perfumee, Frame]

for (let product of products) {
    console.log(product.displayDetails())


if ("isPhysical" in product && product.isPhysical()){
    console.log(`Weight: ${product.forWeight}`)
}

if ("isDigital" in product && product.isDigital()) {
    console.log(`File Size: ${product.forFileSize}`)
}

let priceTax = calcTax (product)
console.log(`Tax Included: $${priceTax}`)
}

let finalPrice = 0
for (let product of products) {
    finalPrice = finalPrice + calcTax(product)
}
console.log(`Complete Total: ${finalPrice}`)
