import { CAMBIAR_ANCHO } from "./actions";

const initialState = {
	cambiar_ancho: {
		timeStamp: null,
		ancho: null,
	},
};

export const reducer = (state = initialState, action) => {
	const newState = {
		...state,
	};

	switch (action.type) {
		case CAMBIAR_ANCHO:
			newState.cambiar_ancho.timeStamp = new Date().getTime();
			newState.cambiar_ancho.ancho = action.ancho || action.param?.ancho;
			break;
	}
	return newState;
};
