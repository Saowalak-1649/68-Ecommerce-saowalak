function Header() {
  const headerStyle = {
    textAlign: 'center',
    color: '#4A4A4A',
    fontSize: '36px',
    marginTop: '40px',
    fontFamily: "'Prompt', sans-serif",
    textShadow: '1px 1px 3px rgba(0,0,0,0.1)'
  };

  return (
    <>
      {/* นำเข้า Google Font แบบ inline */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@600&display=swap');`}
      </style>
      <h1 style={headerStyle}>Digital Business Technology</h1>
    </>
  );
}

export default Header;
