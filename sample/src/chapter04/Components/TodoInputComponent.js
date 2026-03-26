import {useState} from 'react';
const TodoInputComponent = ({onAddTask}) => {
    const [inputText,setInputText] = useState("");
    const onInputChange = (event) => {
        setInputText(event.target.value);
    }
    const onButtonClick = (event) => {
        onAddTask(inputText);
        setInputText("");
    }
    return (<div>
        <input type="text" value={inputText} onChange={onInputChange}></input>
        <button onClick={onButtonClick}>追加</button>
    </div>);
}
export default TodoInputComponent;
