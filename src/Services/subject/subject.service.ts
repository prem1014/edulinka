import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class SubjectService {
    public static getSubject(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.SUBJECT;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static saveSubject(subjectDeatils: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.SUBJECT;
        return APIConfig.post(url, {subject: subjectDeatils});
    }
}

export default SubjectService;