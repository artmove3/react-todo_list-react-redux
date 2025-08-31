export const addTodo = (newTodo) => (dispatch) =>
	fetch('http://localhost:3000/todos', {
		method: 'POST',
		headers: { 'Content-type': 'application/json;charset=utf-8' },
		body: JSON.stringify({
			id: Date.now(),
			title: newTodo.trim(),
		}),
	})
		.then((rawResponse) => rawResponse.json())
		.then((response) => {
			dispatch({ type: 'ADD_NEW_TODO', payload: response });
			dispatch({ type: 'SET_NEW_TODO', payload: '' });
		})
		.finally(() => dispatch({ type: 'RESET_SEARCH' }));
