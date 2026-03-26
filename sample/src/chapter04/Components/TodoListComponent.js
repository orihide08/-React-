import styles from '../Css/Todo.module.css';
const TodoListComponent = ({tasks,onDeleteTask}) => {
    const deleteTask = index => {
        onDeleteTask(index);
    }
    return (<div>
        <h1>Todoリスト</h1>
        <ul>
            {tasks.map((task,index) => 
                <li key={index}>{task}
                    <button className={styles['delete-button']} onClick={() => deleteTask(index)}>完了</button>
                </li>
            )}
        </ul>
    </div>);
}
export default TodoListComponent;
