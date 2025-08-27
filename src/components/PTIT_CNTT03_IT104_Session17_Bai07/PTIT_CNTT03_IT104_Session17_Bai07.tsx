import React, { useState } from 'react';

type city = {
  name: string;
};

export default function PTIT_CNTT03_IT104_Session17_Bai07() {
  const [city, setCity] = useState<city>({ name: '' });

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCity({ name: event.target.value });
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
          color: '#333',
          backgroundColor: '#f0f0f0',
          padding: '20px 30px',
          borderRadius: '5px',
          boxShadow: '1px 5px 4px rgba(92, 255, 51, 0.97)'
        }}
      >
        <h4>Thành phố : {city.name}</h4>
        <select name="" id="" onChange={handleChange}>
          <option value="">--Chọn Thành Phố-- </option>
          <option value="Hà Nội">Hà Nội</option>
          <option value="TP Hồ Chí Minh">TP Hồ Chí Minh</option>
          <option value="Đà Nẵng">Đà Nẵng</option>
        </select>
      </div>
    </div>
  );
}
