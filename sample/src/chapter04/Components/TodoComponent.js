import {useState} from 'react';
import TodoListComponent from './TodoListComponent';
import TodoInputComponent from './TodoInputComponent';

const TodoComponent = () => {
    //管理するものはTodoリスト。初期値は空の配列。
    const [tasks,setTasks] = useState([]);
    const addTaskHandler = task => {
        setTasks([...tasks,task]); 
    }
    const deleteTaskHandler = index => {
        let deleted = [...tasks];
        deleted.splice(index,1);
        setTasks(deleted);
    }
    //JSXでリスト部分とタスク追加部分を表示する
    return (<div>
        <TodoListComponent tasks={tasks} onDeleteTask={deleteTaskHandler}></TodoListComponent>
        <TodoInputComponent onAddTask={addTaskHandler}></TodoInputComponent>
    </div>);
}
export default TodoComponent;
