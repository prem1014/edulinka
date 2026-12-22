import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class ExamService {
    public static getExam(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.EXAM;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static saveExam(examDeatils: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.EXAM;
        return APIConfig.post(url, {exam: examDeatils});
    }
}

export default ExamService;