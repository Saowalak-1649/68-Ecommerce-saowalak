import { useState } from 'react';

const FormText = () => {
  const [name, setName] = useState('');

  const formHandler = (event) => {
    event.preventDefault(); // ป้องกันการรีเฟรชหน้าเว็บ
    alert('Name : ' + name.trim());
  };

  return (
    <div style={styles.wrapper}>
      {/* ฟอนต์ Google */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@400;600&display=swap');

        * {
          box-sizing: border-box;
          font-family: 'Prompt', sans-serif;
        }
      `}</style>

      <form style={styles.form} onSubmit={formHandler}>
        <label htmlFor="name" style={styles.label}>👤 ชื่อของคุณ:</label>
        <input
          id="name"
          type="text"
          value={name}
          placeholder="กรอกชื่อที่นี่..."
          onChange={e => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="submit"
          value="ส่งเลย ✨"
          style={styles.button}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#ff6b81')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#ff8fa3')}
        />
      </form>
    </div>
  );
};

// ✨ สไตล์สดใสแบบเบาๆ (ไม่แตะพื้นหลังเว็บ)
const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '80px',
  },
  form: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
    width: '300px',
    textAlign: 'center',
  },
  label: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '10px',
    display: 'block',
    color: '#444',
  },
  input: {
    padding: '10px',
    width: '100%',
    borderRadius: '8px',
    border: '2px solid #ddd',
    fontSize: '16px',
    marginBottom: '20px',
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

export default FormText;
