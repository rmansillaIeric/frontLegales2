export const GET = "[tipoDocumentacion] GET";
export const GETALL = "[tipoDocumentacion] GETALL";
export const ADD = "[tipoDocumentacion] ADD";
export const PATCH = "[tipoDocumentacion] PATCH";
export const UPDATE = "[tipoDocumentacion] UPDATE";
export const REMOVE = "[tipoDocumentacion] REMOVE";
export const EDIT = "[tipoDocumentacion] EDIT";

export const GET_SUCCESS = "[tipoDocumentacion] GET success";
export const GETALL_SUCCESS = "[tipoDocumentacion] GETALL success";
export const ADD_SUCCESS = "[tipoDocumentacion] ADD success";
export const PATCH_SUCCESS = "[tipoDocumentacion] PATCH success";
export const UPDATE_SUCCESS = "[tipoDocumentacion] UPDATE success";
export const REMOVE_SUCCESS = "[tipoDocumentacion] REMOVE success";

export const GET_ERROR = "[tipoDocumentacion] GET error";
export const GETALL_ERROR = "[tipoDocumentacion] GETALL error";
export const ADD_ERROR = "[tipoDocumentacion] ADD error";
export const PATCH_ERROR = "[tipoDocumentacion] PATCH error";
export const UPDATE_ERROR = "[tipoDocumentacion] UPDATE error";
export const REMOVE_ERROR = "[tipoDocumentacion] REMOVE error";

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
