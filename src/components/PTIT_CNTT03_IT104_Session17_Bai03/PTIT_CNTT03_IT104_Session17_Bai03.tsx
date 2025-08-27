import { useState } from 'react';

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  color?: string;
};

export default function PTIT_CNTT03_IT104_Session17_Bai03() {
  const [product, setProduct] = useState<Product>({
    id: 1,
    name: 'Iphone 14 Pro Max',
    price: 2500,
    quantity: 5,
    color: 'black'
  });

  const handleClick = () => {
    setProduct(prevProduct => ({
      ...prevProduct,
      id: 2,
      name: 'Iphone 15 Pro Max',
      price: 1000,
      quantity: 10,
      color: 'red'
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
      <div>
        <h4 style={{ color: product.color }}>Thong tin san pham :</h4>
        <div style={{ color: product.color }}>Id : {product.id}</div>
        <div style={{ color: product.color }}>Name : {product.name}</div>
        <div style={{ color: product.color }}>Price : {product.price}</div>
        <div style={{ color: product.color }}>Quantity : {product.quantity}</div>
        <button style={{ color: product.color, marginTop: '20px', border: 'none' }} onClick={handleClick}>
          Click
        </button>
      </div>
    </div>
  );
}
