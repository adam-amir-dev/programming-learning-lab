import { useState } from "react"

export default function Invoice() {
    const products = [
        { item: "Laptop", quantity: 1, price: 500000 },
        { item: "Mouse", quantity: 2, price: 10000 },
        { item: "Keyboard", quantity: 1, price: 20000 },
        { item: "Speaker", quantity: 2, price: 30000 }
    ]

    const prices = products.map((product) => {
        return product.quantity * product.price
    })

    const subTotal = prices.reduce((price, total) => {
        return price + total
    })

    console.log(subTotal)

}