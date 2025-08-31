import { useEffect } from 'react';
import styles from './App.module.css';
import { AddTodoController, SearchInputContainer, TodoListContainer } from './components';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos } from './actions/fetch-todos';

function App() {
	const { isSorted } = useSelector((state) => state.todosState);

	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(fetchTodos(isSorted));
	}, [dispatch, isSorted]);

	return (
		<div className={styles.appContainer}>
			<SearchInputContainer />
			<TodoListContainer />
			<AddTodoController />
		</div>
	);
}

export default App;
