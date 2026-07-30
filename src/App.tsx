import ProductGrid from './components/ProductGrid';
import Filters from './components/Filters';
import './App.css';

function App() {
  return (
    <div className="App">
      <main className="app-main">
        <section className="hero">
          <h1>Product Catalog</h1>
          <p>Browse available products and add items to your cart.</p>
        </section>

        <div className="app-layout">
          <aside className="app-sidebar">
            <Filters />
          </aside>
          <section className="app-content">
            <ProductGrid />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
