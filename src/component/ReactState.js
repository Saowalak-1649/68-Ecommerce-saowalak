import { useState } from 'react';

const ReactState = () => {
  const [name, setName] = useState('Moey');
  const [age, setAge] = useState(19);

  const updateInfo = () => {
    setName('moey');
    setAge(19);
  };

  return (
    <div style={styles.wrapper}>
      {/* ฟอนต์ Google + reset บางส่วน */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@400;600&display=swap');

        * {
          box-sizing: border-box;
          font-family: 'Prompt', sans-serif;
        }
      `}</style>

      <div style={styles.card}>
        <h1 style={styles.text}>💖 Name: <span style={styles.value}>{name}</span></h1>
        <h1 style={styles.text}>🎂 Age: <span style={styles.value}>{age}</span></h1>
        <button
          style={styles.button}
          onClick={updateInfo}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#ff6b81')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#ff8fa3')}
        >
          อัปเดตข้อมูล ✨
        </button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '80px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    width: '300px',
  },
  text: {
    fontSize: '20px',
    marginBottom: '10px',
    color: '#333',
  },
  value: {
    color: '#ff5e7e',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#ff8fa3',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '10px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default ReactState;

