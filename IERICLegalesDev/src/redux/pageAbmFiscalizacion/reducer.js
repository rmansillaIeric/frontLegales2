import { EXPORT_EXCEL_OK } from "./actions";

const initialState = {
	exportarExcelOk: {
		timeStamp: null,
	},
};

export const reducer = (state = initialState, action) => {
	const newState = {
		...state,
	};

	switch (action.type) {
		case EXPORT_EXCEL_OK:
			newState.exportarExcelOk.timeStamp = new Date().getTime();
			break;
	}
	return newState;
};
