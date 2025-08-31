import { applyMiddleware, combineReducers, createStore, compose } from 'redux';
import { thunk } from 'redux-thunk';
import { todoControllerReducer } from './reducers/todo-controller-reducer';
import { todosReducer } from './reducers/todos-reducer.jsx';

const reducer = combineReducers({
	todosState: todosReducer,
	todoControllerState: todoControllerReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(reducer, composeEnhancers(applyMiddleware(thunk)));
