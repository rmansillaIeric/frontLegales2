export const GET = "[estados] GET";
export const GETALL = "[estados] GETALL";
export const ADD = "[estados] ADD";
export const PATCH = "[estados] PATCH";
export const UPDATE = "[estados] UPDATE";
export const REMOVE = "[estados] REMOVE";
export const EDIT = "[estados] EDIT";

export const GET_SUCCESS = "[estados] GET success";
export const GETALL_SUCCESS = "[estados] GETALL success";
export const ADD_SUCCESS = "[estados] ADD success";
export const PATCH_SUCCESS = "[estados] PATCH success";
export const UPDATE_SUCCESS = "[estados] UPDATE success";
export const REMOVE_SUCCESS = "[estados] REMOVE success";

export const GET_ERROR = "[estados] GET error";
export const GETALL_ERROR = "[estados] GETALL error";
export const ADD_ERROR = "[estados] ADD error";
export const PATCH_ERROR = "[estados] PATCH error";
export const UPDATE_ERROR = "[estados] UPDATE error";
export const REMOVE_ERROR = "[estados] REMOVE error";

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
