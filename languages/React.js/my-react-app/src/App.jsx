import ProductCard from "../exercises/example";

function App() {
  return (
    <>
    <div>
      <h3>Expense</h3>
      <ProductCard ProductName="iPhone 13" price={450000}  category="phones" inStock={true}/>
      <ProductCard ProductName="Dell laptop" price={350000}  category="computers" inStock={false}/>
      <ProductCard ProductName="Samsung S24" price={700000}  category="phones" inStock={true}/>
    </div>
    </>
  );
}


export default App
