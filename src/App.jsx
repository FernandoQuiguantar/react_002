import HelloWorldTailwind from './components/HelloWorldTailwind'
import { useEffect, useState } from 'react'
import ButtonComponent from './components/ButtonComponent.jsx'
import ProductList from './components/ProductList.jsx'
import ProductForm from './components/ProductForm.jsx'
import './App.css'

/*function App() {
  return <HelloWorldTailwind />;
}

export default App;*/

import { productService } from './services/productService.js'


function App() {
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data =await productService.getAllProducts();
      setProducts(data);
      printProducts(data);
    } catch (error) {
      console.error('Error loading products in App:', error);
    }
  };

  async function printProducts(products) {
    products.forEach(product => {
      console.log(product);
    });
  } 

  return (
    <>
      {
        !showForm && (
      <ButtonComponent
        type="primary"
        text="Nuevo Producto"
        onClick={() => setShowForm(true)}
        disabled={false}
      />
       ) 
      }
      {
        showForm && (
          <ButtonComponent
        type="secondary"
        text="Guardar"
        onClick={() =>  setShowForm(false)}
        disabled={false}
      />
        ) 
      }

      {
        !showForm && (
           <ProductList products={products} 
           
      />
        )
      }
      
      {
        showForm && (
          <ProductForm
          onSubmit={() =>  setShowForm(false)}
          onCancel={() =>  setShowForm(false)}
          />
        )
      }
     
    </>
  )
}

export default App