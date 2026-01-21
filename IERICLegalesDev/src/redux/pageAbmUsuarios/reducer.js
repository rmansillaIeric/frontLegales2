import { SHOW } from "./actions";

const initialState = {
	show: {
		timeStamp: null,
	},
};

export const reducer = (state = initialState, action) => {
	const newState = {
		...state,
	};

	switch (action.type) {
		case SHOW:
			newState.show.timeStamp = new Date().getTime();
			break;
	}
	return newState;
};
