import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class FinReportService {
    public static getEarning(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.EARNING;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static getEarningByClassId(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.CLASSEARNING;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }
}

export default FinReportService;