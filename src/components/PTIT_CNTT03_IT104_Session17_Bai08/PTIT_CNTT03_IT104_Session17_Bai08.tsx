import { useState } from 'react';

type Interest = {
  name: string;
  selected: boolean;
};

export default function PTIT_CNTT03_IT104_Session17_Bai08() {
  const [interests, setInterests] = useState<Interest[]>([
    { name: 'Thể thao', selected: false },
    { name: 'Âm nhạc', selected: false },
    { name: 'Du lịch', selected: false },
    { name: 'Công nghệ', selected: false }
  ]);

  const handleCheckboxChange = (index: number) => {
    const newInterests = [...interests];
    newInterests[index].selected = !newInterests[index].selected;
    setInterests(newInterests);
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
        <h4>Sở thích :</h4>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {interests.map((interest, index) => (
            <li key={index}>
              <label>
                <input type="checkbox" checked={interest.selected} onChange={() => handleCheckboxChange(index)} />
                {interest.name}
              </label>
            </li>
          ))}
        </ul>
        <h4>Sở thích bạn chọn:</h4>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {interests
            .filter(interest => interest.selected)
            .map((interest, index) => (
              <li key={index}>{interest.name}</li>
            ))}
        </ul>
      </div>
    </div>
  );
}
