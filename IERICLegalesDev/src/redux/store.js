/** @format */

import { applyMiddleware, createStore, compose } from "redux";
import { logger } from "redux-logger";
import { rootReducer as reducers } from "./reducers";

import { middleware as ui } from "./ui/middleware";
import { middleware as api } from "./api/middleware";
import { middleware as rest } from "./rest/middleware";
import { middleware as route } from "./routing/middleware";

import { middleware as autorizacion } from "./autorizacion/middleware";

import { middleware as usuarios } from "./usuarios/middleware";

import { middleware as popup } from "./popup/middleware";
import { middleware as estados } from "./estados/middleware";
import { middleware as giros } from "./giros/middleware";
import { middleware as tipoDocumentacion } from "./tipoDocumentacion/middleware";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

let mdw = [api, rest, ...ui, ...route, ...autorizacion, ...usuarios,...popup,...estados,...giros,...tipoDocumentacion];

if (process.env.NODE_ENV !== "production") {
	mdw = [...mdw, logger];
}

const initialData = {};

export const store = createStore(reducers, initialData, composeEnhancers(applyMiddleware(...mdw)));
