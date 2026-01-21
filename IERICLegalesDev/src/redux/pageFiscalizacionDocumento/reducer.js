import { ELIMINAR } from "./actions";

const initialState = {
	eliminar: {
		timeStamp: null,
	},
};

export const reducer = (state = initialState, action) => {
	const newState = {
		...state,
	};

	switch (action.type) {
		case ELIMINAR:
			newState.eliminar.timeStamp = new Date().getTime();
			break;
	}
	return newState;
};
