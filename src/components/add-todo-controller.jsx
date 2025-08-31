import { useDispatch, useSelector } from 'react-redux';
import styles from '../App.module.css';
import { addTodo } from '../actions/add-todo';

export const AddTodoController = () => {
	const { newTodo } = useSelector((state) => state.todoControllerState);
	const dispatch = useDispatch();

	const addTodoButtonHandle = () => {
		if (!newTodo) {
			dispatch({ type: 'SET_NEW_TODO', payload: '' });
			return;
		}
		dispatch(addTodo(newTodo));
	};

	return (
		<>
			<input
				type="text"
				value={newTodo}
				className={styles.addTodoInput}
				onChange={({ target }) => {
					dispatch({ type: 'SET_NEW_TODO', payload: target.value });
				}}
			/>
			<button onClick={addTodoButtonHandle}>Добавить дело</button>
		</>
	);
};
