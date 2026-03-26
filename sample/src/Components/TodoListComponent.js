import styles from '../Css/Todo.module.css';
const TodoListComponent = ({tasks,onDeleteTask}) => {
    const deleteTask = (index) => {
        onDeleteTask(index);
    }
    return(
        <div>
            <h1>Todoリスト</h1>
            {tasks.map((tasks,index) =>
                <li key={index}>{tasks}
                    <button className={styles['delete-button']} onClick={() => deleteTask(index)}>完了</button>
                </li> 
            )}
        </div>
    )
}
export default TodoListComponent;