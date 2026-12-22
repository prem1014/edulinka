import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class AttendanceService {
    private static url: string = APIConfig.getApiBaseUrl() + AppEnum.ATTENDANCE;

    public static saveAttendance(attendance: any) {
        return APIConfig.post(this.url, {attendance: attendance});
    }

    public static updateAttendacne(attendance: any) {
        return APIConfig.put(this.url, {attendance: attendance});
    }

    public static getAttendance(query?: string) {
        if(query) {
            return APIConfig.get(this.url + '?' + query);
        } else {
            return APIConfig.get(this.url);
        }
    }

}

export default AttendanceService;