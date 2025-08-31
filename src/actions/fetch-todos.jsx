export const fetchTodos = (todosIsSorted) => (dispatch) =>
	fetch('http://localhost:3000/todos')
		.then((response) => response.json())
		.then((json) => {
			if (todosIsSorted) {
				const filteredTodos = json.sort((a, b) =>
					a.title.toLowerCase().localeCompare(b.title.toLowerCase()),
				);
				dispatch({
					type: 'FETCH_TODOS',
					payload: filteredTodos,
				});
			} else {
				dispatch({
					type: 'FETCH_TODOS',
					payload: json,
				});
			}
		});
