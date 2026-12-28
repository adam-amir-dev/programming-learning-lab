
export default function Invoice() {

    const products = [
        { item: "Laptop", quantity: 1, price: 500000 },
        { item: "Mouse", quantity: 2, price: 10000 },
        { item: "Keyboard", quantity: 1, price: 20000 },
        { item: "Speaker", quantity: 2, price: 30000 }
    ];

    const prices = products.map((product) => {
        return product.price * product.quantity;
    });

    const subtotal = prices.reduce((sum, price) => {
        return sum + price;
    }, 0);

    const vat = subtotal * 0.075;

    const grandTotal = subtotal + vat;

    return (
        <div>
            <h1>Invoice Summary</h1>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product, index) => (
                        <tr key={index}>
                            <td>{product.item}</td>
                            <td>{product.quantity}</td>
                            <td>₦{product.price.toLocaleString()}</td>
                            <td>₦{prices[index].toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Subtotal: ₦{subtotal.toLocaleString()}</h3>

            <h3>VAT (7.5%): ₦{vat.toLocaleString()}</h3>

            <h2>Grand Total: ₦{grandTotal.toLocaleString()}</h2>
        </div>
    );
}
