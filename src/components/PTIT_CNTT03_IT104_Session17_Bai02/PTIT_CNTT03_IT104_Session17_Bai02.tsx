import { useState } from 'react';

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function PTIT_CNTT03_IT104_Session17_Bai02() {
  const [product, setProduct] = useState<Product>({
    id: 1,
    name: 'Iphone 14 Pro Max',
    price: 2500,
    quantity: 5
  });

  const handleClick = () => {
    setProduct(prevProduct => ({
      ...prevProduct,
      id: 2,
      name: 'Iphone 15 Pro Max',
      price: 1000,
      quantity: 10
    }));
  };
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '100vh',
        alignItems: 'center'
      }}
    >
      <div
        style={{
          fontSize: '24px',
          color: '#333',
          backgroundColor: '#f0f0f0',
          padding: '10px 20px',
          borderRadius: '5px',
          boxShadow: '1px 3px 4px rgba(92, 255, 51, 0.97)'
        }}
      >
        <h3>Thong tin san pham</h3>
        <div>Id : {product.id}</div>
        <div>Name : {product.name}</div>
        <div>Price : {product.price}</div>
        <div>Quantity : {product.quantity}</div>
        <button
          style={{
            fontSize: '24px',
            color: '#333',
            backgroundColor: '#f0f0f0',
            borderRadius: '5px',
            boxShadow: '1px 3px 4px rgba(92, 255, 51, 0.97)',
            textAlign: 'center',
            border: 'none'
          }}
          onClick={handleClick}
        >
          Click
        </button>
      </div>
    </div>
  );
}
