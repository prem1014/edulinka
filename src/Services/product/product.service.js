import ApiConfig from "../api.config"

let productList = [];
let inventry = null;

export const SaveProduct = (product) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}product`, {product: product});
}

export const updateProduct = (product) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}product`, {product: product});
}

export const getProducts = (query) => {
    return ApiConfig.get(query ? `${ApiConfig.getApiBaseUrl()}product?${query}` : `${ApiConfig.getApiBaseUrl()}product`)
}

export const createProductInventry = (product) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}inventry`, {product: product});
}

export const updateProductInventry = (product) => {
    return ApiConfig.put(`${ApiConfig.getApiBaseUrl()}inventry`, {product: product});
}

export const getProductInventry = (query) => {
    return ApiConfig.get(`${ApiConfig.getApiBaseUrl()}inventry?${query}`);
}

export const removeInventry = (id) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}inventry/${id}`);
}

export const removeProduct = (id) => {
    return ApiConfig.delete(`${ApiConfig.getApiBaseUrl()}product/${id}`);
}

export const uploadPhoto = (productId, formData) => {
    return ApiConfig.post(`${ApiConfig.getApiBaseUrl()}uploadphoto?productId=${productId}`, formData)
}

export const getPhotoByProductId = (productIds, isMultiple) => {
    if(isMultiple) {
        const urls = productIds.map( (prId) => {
            return `${ApiConfig.getApiBaseUrl()}uploadphoto/${prId}`
        });
        return ApiConfig.all(urls);
    }
    return ApiConfig.get(`${ApiConfig.getApiBaseUrl()}uploadphoto/${productIds}`)
}

export const cacheProductList = (products) =>  {
    productList = [...products ]
};

export const getProductListFromCache = () => productList;

export const cacheInventry = (inventry) =>  {
    sessionStorage.setItem('inventry', JSON.stringify(inventry))
};

export const getInventryFromCache = () => JSON.parse(sessionStorage.getItem('inventry'));