import ApiConfig from "../api.config";

export const saveJobDetails = async (job: any) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}job`, {job: job});
}

export const getJobs = async (query: any) => {
    return query ?  ApiConfig.get(`${ApiConfig.getApiBaseUrl()}job?${query}`) : ApiConfig.get(`${ApiConfig.getApiBaseUrl()}job`)
}

export const deleteJob = async (jobId: any) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}job/${jobId}`);
}

export const applyJob = async (job: any) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}apply-job`, {job: job});
}

export const updateJobDetails = async (job: any) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}job`, {job: job});
}