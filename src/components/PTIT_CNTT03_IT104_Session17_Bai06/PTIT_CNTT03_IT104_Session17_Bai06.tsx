import React, { useState } from 'react';

type Message = {
  content: string;
};
export default function PTIT_CNTT03_IT104_Session17_Bai06() {
  const [message, setMessage] = useState<Message>({ content: '' });

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage({ content: event.target.value });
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
        <textarea style={{ border: 'none' }} name="" id="" onChange={handleChange}></textarea>
        <p>Kí tự chuỗi vừa nhập: {message.content.length}</p>
      </div>
    </div>
  );
}
