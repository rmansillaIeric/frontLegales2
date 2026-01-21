import { ACEPTAR,CANCELAR } from "./actions";

const initialState = {
	aceptar: {
		timeStamp: null,
		item: null,
	},
	cancelar: {
		timeStamp: null,
	},
};

export const reducer = (state = initialState, action) => {
	const newState = {
		...state,
	};

	switch (action.type) {
		case ACEPTAR:
			newState.aceptar.timeStamp = new Date().getTime();
			newState.aceptar.item = action.item || action.param?.item;
			break;
		case CANCELAR:
			newState.cancelar.timeStamp = new Date().getTime();
			break;
	}
	return newState;
};
