import AppEnum from "../../app-enums/constant.enum";
import ApiConfig from "../api.config"
export const SaveOrg = async (organisation: any) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}organisation`, {organisation: organisation});
}

export const getOrg = async (queryParam?: string) => {
    return ApiConfig.get(queryParam ? `${ApiConfig.getApiBaseUrl()}organisation?${queryParam}` : `${ApiConfig.getApiBaseUrl()}organisation`);
}

export const deleteOrgDataById = async (orgId: string) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}organisation/${orgId}`);
}

export const updateOrgDetails = async (orgData: string) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}organisation`, {organisation: orgData});
}

export const saveOrgClass = async (orgClass: any): Promise<any> => {
    const url = ApiConfig.getApiBaseUrl() + AppEnum.ORG_CLASS;
    return ApiConfig.post(url, {orgClasses: orgClass});
}

export const getOrgClass = async (query: any): Promise<any> => {
    const url = ApiConfig.getApiBaseUrl() + AppEnum.ORG_CLASS;
    return ApiConfig.get(url + query);
}

export const getOrgName = async (orgId: string): Promise<any> => {
    const resp: any = await getOrg(`orgId=${orgId}`);
    if(resp.success) return Promise.resolve(resp.data[0]?.name);
    else return Promise.reject('');
}