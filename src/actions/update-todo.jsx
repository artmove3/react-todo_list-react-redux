export const updateTodo = (id, event) => (dispatch) =>
	fetch(`http://localhost:3000/todos/${id}`, {
		method: 'PUT',
		headers: { 'Content-type': 'application/json;charset=utf-8' },
		body: JSON.stringify({
			id: id,
			title: event.target.value.trim(),
		}),
	})
		.then((response) => response.json())
		.then((updatedTodo) => dispatch({ type: 'UPDATE_TODO', payload: updatedTodo }))
		.finally(() => {
			dispatch({ type: 'SET_UPDATING_TODO_ID', payload: '' });
			dispatch({ type: 'RESET_SEARCH' });
		});
