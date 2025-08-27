import React, { useState } from 'react';

export default function PTIT_CNTT03_IT104_Session17_Bai05() {
  const [inputValue, setInputValue] = useState<string>('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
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
        <input type="text" value={inputValue} onChange={handleChange} />
        <p>{inputValue}</p>
      </div>
    </div>
  );
}
