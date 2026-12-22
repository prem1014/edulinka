import ApiConfig from "../api.config"

export const saveTeacher = (teacherDetails) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}teacher`, teacherDetails, {headers: {
        'Content-Type': 'multipart/form-data'
    }});
}

export const updateTeacher = (teacherDetails) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}teacher`, teacherDetails, {headers: {
        'Content-Type': 'multipart/form-data'
    }});
}

export const getTeachers = (query) => {
    if(query) {
        return ApiConfig.get(`${ApiConfig.getApiBaseUrl()}teacher?${query}`);
    }
    return ApiConfig.get(`${ApiConfig.getApiBaseUrl()}teacher`);
}

export const deleteTeacher = (id) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}teacher/${id}`);
}