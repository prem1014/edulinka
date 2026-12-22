import ApiConfig from "../api.config";

export const saveExpenseDetails = async (expense: any) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}expense`, expense, {headers: {
        'Content-Type': 'multipart/form-data'
    }});
}

export const getExpense = async (query: any) => {
    return query ?  ApiConfig.get(`${ApiConfig.getApiBaseUrl()}expense?${query}`) : ApiConfig.get(`${ApiConfig.getApiBaseUrl()}expense`)
}

export const deleteExpense = async (expenseId: any) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}expense/${expenseId}`);
}