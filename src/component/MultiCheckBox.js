import { useState } from "react";

export default function MultiCheckBox() {
  const programs = ["C", "Java", "Python", "JavaScript"];
  const [prgs, setPrgs] = useState([]);

  const handleChange = (e) => {
    if (e.target.checked) setPrgs([...prgs, e.target.value]);
    else setPrgs(prgs.filter((p) => p !== e.target.value));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Programs that you can choose:</h2>
      <div style={styles.checkboxGroup}>
        {programs.map((p) => (
          <label key={p} style={styles.checkboxLabel}>
            <input
              type="checkbox"
              value={p}
              checked={prgs.includes(p)}
              onChange={handleChange}
              style={styles.checkboxInput}
            />
            <span style={styles.customCheckbox}></span>
            {p}
          </label>
        ))}
      </div>

      <hr style={styles.hr} />

      <h3 style={styles.selectionTitle}>
        You chose:
        {prgs.length > 0 ? (
          prgs.map((p, i) => (
            <span key={i} style={styles.selectedItem}>
              {p}
            </span>
          ))
        ) : (
          <span style={styles.noneSelected}>None</span>
        )}
      </h3>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 450,
    margin: "50px auto",
    padding: 25,
    fontFamily: "'Prompt', sans-serif",
    borderRadius: 16,
    boxShadow: "0 6px 20px rgba(255, 143, 163, 0.3)",
    background:
      "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)",
  },
  title: {
    marginBottom: 20,
    color: "#5d2c46",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 24,
  },
  checkboxGroup: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: 20,
  },
  checkboxLabel: {
    position: "relative",
    paddingLeft: 35,
    cursor: "pointer",
    userSelect: "none",
    fontWeight: "600",
    color: "#5d2c46",
    fontSize: 18,
  },
  checkboxInput: {
    position: "absolute",
    opacity: 0,
    cursor: "pointer",
    height: 0,
    width: 0,
  },
  customCheckbox: {
    position: "absolute",
    top: "50%",
    left: 0,
    transform: "translateY(-50%)",
    height: 22,
    width: 22,
    backgroundColor: "#fff",
    borderRadius: 6,
    border: "2px solid #ff6b81",
    transition: "background-color 0.3s, border-color 0.3s",
  },
  // เราจะใช้ selector ผ่าน CSS แทน inline style สำหรับ checked state — ดังนั้นเพิ่ม style tag:
  hr: {
    margin: "30px 0",
    borderColor: "#ffc1c8",
    borderStyle: "dashed",
  },
  selectionTitle: {
    color: "#5d2c46",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 20,
  },
  selectedItem: {
    display: "inline-block",
    backgroundColor: "#ff6b81",
    color: "#fff",
    borderRadius: 20,
    padding: "6px 16px",
    margin: "8px 6px",
    fontWeight: "700",
    fontSize: 16,
    boxShadow: "0 4px 8px rgba(255,107,129,0.3)",
  },
  noneSelected: {
    marginLeft: 8,
    fontStyle: "italic",
    color: "#a88",
  },
};

// เพิ่ม style สำหรับเช็คบ็อกซ์ที่ถูกติ๊ก
// เพราะ inline style ไม่สามารถทำ pseudo-class :checked ได้ ต้องใส่ผ่าน <style> tag ใน JSX

const checkboxStyle = `
  input[type="checkbox"]:checked + span {
    background-color: #ff6b81;
    border-color: #ff3b5c;
  }
  input[type="checkbox"]:checked + span:after {
    content: "";
    position: absolute;
    left: 7px;
    top: 3px;
    width: 6px;
    height: 12px;
    border: solid white;
    border-width: 0 3px 3px 0;
    transform: rotate(45deg);
  }
`;

// แก้ไข component เพื่อใส่ style tag นี้

export function MultiCheckBoxWithStyle() {
  const programs = ["C", "Java", "Python", "JavaScript"];
  const [prgs, setPrgs] = useState([]);

  const handleChange = (e) => {
    if (e.target.checked) setPrgs([...prgs, e.target.value]);
    else setPrgs(prgs.filter((p) => p !== e.target.value));
  };

  return (
    <>
      <style>{checkboxStyle}</style>
      <div style={styles.container}>
        <h2 style={styles.title}>Programs that you can choose:</h2>
        <div style={styles.checkboxGroup}>
          {programs.map((p) => (
            <label key={p} style={styles.checkboxLabel}>
              <input
                type="checkbox"
                value={p}
                checked={prgs.includes(p)}
                onChange={handleChange}
                style={styles.checkboxInput}
              />
              <span style={styles.customCheckbox}></span>
              {p}
            </label>
          ))}
        </div>

        <hr style={styles.hr} />

        <h3 style={styles.selectionTitle}>
          You chose:
          {prgs.length > 0 ? (
            prgs.map((p, i) => (
              <span key={i} style={styles.selectedItem}>
                {p}
              </span>
            ))
          ) : (
            <span style={styles.noneSelected}>None</span>
          )}
        </h3>
      </div>
    </>
  );
}

