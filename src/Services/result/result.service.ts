import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class ResultService {
    private static url: string = APIConfig.getApiBaseUrl() + AppEnum.RESULT;

    public static saveResult(result: any) {
        return APIConfig.post(this.url, {result: result});
    }

    public static updateResult(result: any) {
        return APIConfig.put(this.url, {result: result});
    }

    public static getResult(query?: string) {
        if(query) {
            return APIConfig.get(this.url + '?' + query);
        } else {
            return APIConfig.get(this.url);
        }
    }

}

export default ResultService;