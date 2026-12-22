import ApiConfig from "../api.config"

export const SaveStaff = (staff: any) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}staff`, {staff: staff});
}

export const updateStaff = (staff: any) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}staff`, {staff: staff});
}

export const getStaff = (query: any) => {
    return ApiConfig.get(query ? `${ApiConfig.getApiBaseUrl()}staff?${query}` : `${ApiConfig.getApiBaseUrl()}staff`)
}



export const removeStaff = (id: string) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}staff/${id}`);
}
