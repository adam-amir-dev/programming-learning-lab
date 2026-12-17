
function ProductCard({ ProductName, price, category, inStock}) {
    return (
        <>
            <p>{ProductName}</p>
            <p>{price}</p>
            <p>{category}</p>
            <p>{inStock? "Available":"Out of stock"}</p>
        </>
    )
}

export default ProductCard;