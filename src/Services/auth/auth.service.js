import ApiConfig from "../api.config";

export const authenticate = async (token) => {
    const headers = {
        headers: { Authorization: token},
        byPassToken: true
    }

    return await ApiConfig.post(`${ApiConfig.getApiBaseUrl()}auth/signin`, null, headers)
}

export const signup = async (user) => {
    return await ApiConfig.post(`${ApiConfig.getApiBaseUrl()}user`, {user})
}

export const updatePassword = async (user, userName) => {
    return await ApiConfig.put(`${ApiConfig.getApiBaseUrl()}user/${userName}`, {user})
}

export const validateToken = async (token) => {
    return await ApiConfig.get(`${ApiConfig.getApiBaseUrl()}validateToken?token=${token}`)
}