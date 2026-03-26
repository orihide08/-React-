import { useState } from "react";
import TodoInputComponent from "./TodoInputComponent";
import TodoListComponent from "./TodoListComponent";

const TodoCOmponent = () => {

    const [tasks,setTasks] = useState(["Todo1","Todo2"]);
    const addTaskHandler = (task) => {
        setTasks([...tasks,task]);
    }
    const deleteTaskHandler = (index) => {
        let deleted = [...tasks];
        deleted.splice(index,1);
        setTasks(deleted);
    }
    return (
        <div>
            <TodoListComponent tasks={tasks} onDeleteTask={deleteTaskHandler}></TodoListComponent>
            <TodoInputComponent onAddTask={addTaskHandler}></TodoInputComponent>
        </div>
    )
}
export default TodoCOmponent;