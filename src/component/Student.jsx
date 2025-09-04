import { onBackgroundMessage } from 'firebase/messaging/sw';
import myPro from '../moey.jpg';
import './student-css.css';

function student(props) {
    const myStyle = {
        color: 'purple',
        onBackgroundColor : '#FFFFFF'
    }
    return (
        <div>
            <h3 className='Stname'> student name : {props.name}</h3>
            <h3 className='Stname'> student No : {props.no}</h3>
            <h3 className='Stname'> section : {props.section}</h3>
            <img src={myPro} alt= "Profile" style={{width : '100px' , height: '100px'}}/>


        </div>
    );
}
export default student;