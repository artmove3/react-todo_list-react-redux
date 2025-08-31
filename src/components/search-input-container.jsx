import { useDispatch, useSelector } from 'react-redux';
import styles from '../App.module.css';

export const SearchInputContainer = () => {
	const { todos } = useSelector((state) => state.todosState);
	const { searchValue } = useSelector((state) => state.todoControllerState);

	const dispatch = useDispatch();

	const searchInputHandler = (value) => {
		dispatch({ type: 'SET_SEARCH_VALUE', payload: value });
		if (value && value.length > 2) {
			dispatch({ type: 'FIND_TODOS', payload: value });
		} else dispatch({ type: 'SET_FINDED_TODOS', payload: [] });
	};

	return (
		<>
			{todos.length > 0 && (
				<div className={styles.searchContainer}>
					<h3>Поиск в списке дел:</h3>
					<input
						className={styles.searchInput}
						type="text"
						value={searchValue}
						placeholder="Поиск начинается с трех символов"
						onChange={({ target }) => searchInputHandler(target.value)}
					/>
				</div>
			)}
		</>
	);
};
