const initialTodoCOntrollerState = {
	newTodo: '',
	searchValue: '',
};

export const todoControllerReducer = (state = initialTodoCOntrollerState, action) => {
	const { type, payload } = action;

	switch (type) {
		case 'RESET_SEARCH': {
			return {
				...state,
				searchValue: '',
			};
		}
		case 'SET_NEW_TODO': {
			return {
				...state,
				newTodo: payload,
			};
		}
		case 'SET_SEARCH_VALUE': {
			return {
				...state,
				searchValue: payload,
			};
		}
		default:
			return state;
	}
};
