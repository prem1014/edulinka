import ApiConfig from "../api.config";

export const saveStudentDetails = async (student) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}student`, student, {headers: {
        'Content-Type': 'multipart/form-data'
    }});
}

export const updateStudentDetails = async (student) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}student`, student, {headers: {
        'Content-Type': 'multipart/form-data'
    }});
}

export const getStudentDetails = async (query) => {
    return query ? ApiConfig.get(`${ApiConfig.getApiBaseUrl()}student?${query}`) : ApiConfig.get(`${ApiConfig.getApiBaseUrl()}student`);
}

export const deleteStudent = async (studentId) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}student/${studentId}`);
}