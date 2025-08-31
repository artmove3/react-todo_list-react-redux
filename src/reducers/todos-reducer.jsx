const initialTodosState = {
	todos: [],
	findedTodos: [],
	updatingTodoId: '',
	isSorted: false,
};

export const todosReducer = (state = initialTodosState, action) => {
	const { type, payload } = action;

	switch (type) {
		case 'FETCH_TODOS': {
			return {
				...state,
				todos: payload,
			};
		}
		case 'DELETE_TODO': {
			const newTodos = state.todos.filter((todo) => todo.id !== payload);
			return {
				...state,
				todos: newTodos,
			};
		}
		case 'SET_UPDATING_TODO_ID': {
			return {
				...state,
				updatingTodoId: payload,
			};
		}
		case 'RESET_SEARCH': {
			return {
				...state,
				findedTodos: [],
			};
		}
		case 'ADD_NEW_TODO': {
			return {
				...state,
				todos: [...state.todos, payload],
			};
		}
		case 'CHANGE_SORTED': {
			return {
				...state,
				isSorted: !state.isSorted,
			};
		}
		case 'FIND_TODOS': {
			const newFindedTodos = state.todos.filter((todo) =>
				todo.title.includes(payload),
			);
			return {
				...state,
				findedTodos: [...newFindedTodos],
			};
		}
		case 'UPDATE_TODO': {
			const updatedTodos = state.todos.map((todo) =>
				todo.id === payload.id ? payload : todo,
			);
			return {
				...state,
				todos: [...updatedTodos],
			};
		}
		case 'SET_FINDED_TODOS': {
			return {
				...state,
				findedTodos: [...payload],
			};
		}
		default:
			return state;
	}
};
