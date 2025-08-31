import { useDispatch, useSelector } from 'react-redux';
import styles from '../App.module.css';
import { deleteTodo } from '../actions/delete-todo';
import { updateTodo } from '../actions/update-todo';

export const TodoListContainer = () => {
	const dispatch = useDispatch();

	const { todos, findedTodos, updatingTodoId, isSorted } = useSelector(
		(state) => state.todosState,
	);

	const deleteTodoButtonHandler = (targetId) => dispatch(deleteTodo(targetId));

	const onUpdateButtonClick = (id) => {
		dispatch({ type: 'SET_UPDATING_TODO_ID', payload: id });
	};
	const updateButtonHandler = (e, targetId) => {
		if (e.code === 'Enter') {
			if (!e.target.value) {
				dispatch({ type: 'SET_UPDATING_TODO_ID', payload: '' });
				return;
			}
			dispatch(updateTodo(targetId, e));
		}
	};

	const sortTodosButtonHandler = () => {
		dispatch({ type: 'CHANGE_SORTED' });
		dispatch({ type: 'RESET_SEARCH' });
	};

	return (
		<>
			{Object.entries(findedTodos.length === 0 ? todos : findedTodos).map(
				([key, { id, title }]) => {
					return (
						<div className={styles.todoItem} key={key}>
							<p id={id}>{title}</p>
							<div className={styles.todoItemOptionsContainer}>
								<button
									id={id}
									onClick={() => deleteTodoButtonHandler(id)}
								>
									Удалить дело
								</button>
								{updatingTodoId === id ? (
									<input
										onKeyUp={(event) =>
											updateButtonHandler(event, id)
										}
										placeholder="Нажми Enter, чтобы обновить"
									></input>
								) : (
									<button onClick={() => onUpdateButtonClick(id)}>
										Обновить дело
									</button>
								)}
							</div>
						</div>
					);
				},
			)}
			<button onClick={sortTodosButtonHandler} disabled={todos.length <= 1}>
				{isSorted ? 'Отменить сортировку' : 'По алфавиту'}
			</button>
		</>
	);
};
