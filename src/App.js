import './App.css';
import myPro from './moey.jpg';

// Components
import Header from './component/header';
import Student from './component/Student';
import ReactState from './component/ReactState';
import FormText from './component/FormText';
import RadioForm from './component/RadioForm';
import MultiCheckBox from './component/MultiCheckBox';

function App() {
  return (
    <div className="App">
      <Header />
      <Student 
        name="Saowalak Srinuanpan" 
        no="12" 
        section="Digital Business Technology" 
        pic={myPro} 
      />
      <ReactState />
      <FormText />
      <RadioForm />
      <MultiCheckBox />
    </div>
  );
}

export default App;
