import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class HomwWorkService {
    public static getHomeWork(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.HOMEWORK;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static saveHomeWork(homeWorkDeatils: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.HOMEWORK;
        return APIConfig.post(url, {homework: homeWorkDeatils});
    }
}

export default HomwWorkService;