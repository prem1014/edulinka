import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class FeeService {

    public static getFee(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.FEE;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static saveFee(feeDeatils: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.FEE;
        return APIConfig.post(url, {fee: feeDeatils});
    }

    public static updateFee(feeDeatils: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.FEE;
        return APIConfig.put(url, {fee: feeDeatils});
    }

    public static getFeeStructure(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.FEE_STRUCTURE;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static saveFeeStructure(feeDeatils: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.FEE_STRUCTURE;
        return APIConfig.post(url, {feeStructure: feeDeatils});
    }
}

export default FeeService;