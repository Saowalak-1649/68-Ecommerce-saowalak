import { useState } from "react";

const RadioForm = () => {
    const [dept, setDept] = useState('');
    const departments = ['DBT', 'IT', 'Food', 'Marketing'];

    const containerStyle = {
        fontFamily: 'Segoe UI, sans-serif',
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        maxWidth: '420px',
        margin: '40px auto',
        padding: '25px',
        borderRadius: '15px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
        color: '#333',
    };

    const titleStyle = {
        color: '#ff4081',
        textAlign: 'center',
        fontSize: '24px',
        marginBottom: '25px',
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '12px',
        padding: '10px 15px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '2px solid #ff80ab',
        fontWeight: 'bold',
        color: '#444',
        cursor: 'pointer',
        transition: 'transform 0.2s, background 0.2s',
    };

    const radioStyle = {
        marginRight: '12px',
        accentColor: '#ff4081',
    };

    const resultStyle = {
        textAlign: 'center',
        marginTop: '30px',
        fontWeight: 'bold',
        fontSize: '20px',
        color: dept ? '#009688' : '#888',
    };

    return (
        <div style={containerStyle}>
            <h2 style={titleStyle}>💼 What is your department?</h2>
            {departments.map((d) => (
                <label
                    key={d}
                    style={{
                        ...labelStyle,
                        backgroundColor: dept === d ? '#ffe0ec' : '#fff',
                        transform: dept === d ? 'scale(1.02)' : 'scale(1)',
                    }}
                >
                    <input
                        type="radio"
                        name="rdDept"
                        value={d}
                        checked={dept === d}
                        onChange={(e) => setDept(e.target.value)}
                        style={radioStyle}
                    />
                    {d}
                </label>
            ))}
            <hr />
            <h3 style={resultStyle}>
                🎯 Your department: {dept || 'None selected'}
            </h3>
        </div>
    );
};

export default RadioForm;
