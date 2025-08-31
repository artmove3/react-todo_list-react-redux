export const deleteTodo = (id) => (dispatch) =>
	fetch(`http://localhost:3000/todos/${id}`, {
		method: 'DELETE',
	}).then(() =>
		dispatch({
			type: 'DELETE_TODO',
			payload: id,
		}),
	);
