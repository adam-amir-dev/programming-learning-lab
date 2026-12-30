
export default function Product() {

    const products = {
        title: "Iphone", price: 500
    }

    const { title, price} = products

    return (
        <>
            <div>{title}</div>
            <div>{price}</div>
        </>
    )
}