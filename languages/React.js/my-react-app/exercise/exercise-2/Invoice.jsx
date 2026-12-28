import { useState } from "react"

export default function Invoice() {
    const [itemsPrice, setItemsPrice] = useState([])
    const products = [
        { item: "Laptop", quantity: 1, price: 500000 },
        { item: "Mouse", quantity: 2, price: 10000 },
        { item: "Keyboard", quantity: 1, price: 20000 },
        { item: "Speaker", quantity: 2, price: 30000 }
    ]

    function priceTotal() {
        products.map((product) => {
            const [productPrice, setProductPrice] = useState(product.price)
            const [savePrice, setSavePrice] = useState()

        })
    }

    priceTotal()

}