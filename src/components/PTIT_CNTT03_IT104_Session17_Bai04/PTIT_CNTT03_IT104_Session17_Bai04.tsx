import { useState } from 'react';

type Toggle = {
  status: boolean;
};

export default function PTIT_CNTT03_IT104_Session17_Bai04() {
  const [toggle, setToggle] = useState<Toggle>({
    status: false
  });

  const handleClick = () => {
    setToggle(prevState => ({
      ...prevState,
      status: !prevState.status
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
          boxShadow: '1px 3px 4px rgba(92, 255, 51, 0.97)',
          textAlign: 'center'
        }}
      >
        <button
          style={{
            fontSize: '20px',
            color: '#333',
            backgroundColor: '#f0f0f0',
            padding: '7px 15px',
            borderRadius: '10px',
            textAlign: 'center',
            border: 'none'
          }}
          onClick={handleClick}
        >
          {toggle.status ? 'Ẩn' : 'Hiện'}
        </button>
        <div>{toggle.status ? 'Tran Khanh An' : ''}</div>
      </div>
    </div>
  );
}
