import ApiConfig from "../api.config"

export const getOtp = async (user) => {
    return await ApiConfig.post(`${ApiConfig.getApiBaseUrl()}otp/${user}`, user)
}

export const getAndValidateOTP = async (otp) => {
    return await ApiConfig.get(`${ApiConfig.getApiBaseUrl()}otp/${otp}`)
}