import { useState } from 'react';

export default function PTIT_CNTT03_IT104_Session17_Bai01() {
  const [name, setName] = useState<string>('Tran Khanh An');

  const handleClick = () => {
    setName('Tran Huu Khang');
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '100vh',
        alignItems: 'center',
        textAlign: 'center'
      }}
    >
      <h3
        style={{
          fontSize: '24px',
          color: '#333',
          backgroundColor: '#f0f0f0',
          padding: '10px 20px',
          borderRadius: '5px',
          boxShadow: '1px 3px 4px rgba(92, 255, 51, 0.97)',
          textAlign: 'center'
        }}
      >
        User: {name}
        <br />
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
      </h3>
    </div>
  );
}
