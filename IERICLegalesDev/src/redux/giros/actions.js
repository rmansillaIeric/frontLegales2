export const GET = "[giros] GET";
export const GETALL = "[giros] GETALL";
export const ADD = "[giros] ADD";
export const PATCH = "[giros] PATCH";
export const UPDATE = "[giros] UPDATE";
export const REMOVE = "[giros] REMOVE";
export const EDIT = "[giros] EDIT";

export const GET_SUCCESS = "[giros] GET success";
export const GETALL_SUCCESS = "[giros] GETALL success";
export const ADD_SUCCESS = "[giros] ADD success";
export const PATCH_SUCCESS = "[giros] PATCH success";
export const UPDATE_SUCCESS = "[giros] UPDATE success";
export const REMOVE_SUCCESS = "[giros] REMOVE success";

export const GET_ERROR = "[giros] GET error";
export const GETALL_ERROR = "[giros] GETALL error";
export const ADD_ERROR = "[giros] ADD error";
export const PATCH_ERROR = "[giros] PATCH error";
export const UPDATE_ERROR = "[giros] UPDATE error";
export const REMOVE_ERROR = "[giros] REMOVE error";

export const get = (options) => ({
	type: GET,
	options: options,
	success: GET_SUCCESS,
	error: GET_ERROR,
});

export const getAll = () => ({
	type: GETALL,
	success: GETALL_SUCCESS,
	error: GETALL_ERROR,
});

export const add = (body, token) => ({
	type: ADD,
	body: body,
	token: token,
});

export const update = (id, body, token) => ({
	type: UPDATE,
	id: id,
	body: body,
	token: token,
});

export const patch = (id, body, token) => ({
	type: PATCH,
	id: id,
	body: body,
	token: token,
});

export const remove = (id, token) => ({
	type: REMOVE,
	id: id,
	token: token,
});

export const edit = (modo, item) => ({
	type: EDIT,
	item: item || {
		Descripcion: 0,
		Activo: 1,
	},
	modo: modo,
});
