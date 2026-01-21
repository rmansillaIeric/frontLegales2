/** @format */

import { ODataEntity, ODataFetchFactory } from "@brunomon/odata-fetch-factory";
import { fetchFactory } from "../libs/fetchFactory";

let webApiExpedientes = SERVICE_URL;
let webApi = SERVICE_URL;
let webApiOspeconServicios = OSPECON_SERVICIOS;

const ospeconOdataFactory = ODataFetchFactory({
	fetch: fetch,
	domain: webApiOspeconServicios,
});

export const afiliadosFetch = ODataEntity(ospeconOdataFactory, "vAfiliados");
export const autorizacionFetch = fetchFactory(webApi, "Autorizacion");
export const CemapFetch = fetchFactory(webApiOspeconServicios, "api/Cemap");
export const MotivoFetch = fetchFactory(webApi, "Motivos/getAll");
export const TipoExpedientesFetch = fetchFactory(webApi, "TipoExpedientes/getAll");

export const amparosByDocumentoFetch = fetchFactory(webApi, "Amparos/getByDocumento");
export const amparosGetByIdFetch = fetchFactory(webApi, "Amparos/getbyId");
export const amparosGetByCarpetaAndSubcarpetaFetch = fetchFactory(webApi, "Amparos/getByCarpetaSubcarpeta");
export const ImagensByIdAmparoFetch = fetchFactory(webApi, "AmparosImagenes/getAmparoImagenByIdAmparo");

export const amparosAddFetch = fetchFactory(webApi, "Amparos/agregar");
export const amparosUpdateFetch = fetchFactory(webApi, "Amparos/modificar");

export const amparosImagenesAddFetch = fetchFactory(webApi, "AmparosImagenes/agregar");
export const amparosImagenesUpdateFetch = fetchFactory(webApi, "AmparosImagenes/modificar");
export const amparosImagenesDeleteFetch = fetchFactory(webApi, "AmparosImagenes/borrar");

export const logueoFetch = fetchFactory(webApi, "referenteByUsuario");
export const sinVotarFetch = fetchFactory(webApi, "referidosByReferenteSinIngreso");
export const modificarReferidosFetch = fetchFactory(webApi, "referidosModificar");
export const sinVotarRangoFetch = fetchFactory(webApi, "referidosByReferenteSinIngresoRango");
