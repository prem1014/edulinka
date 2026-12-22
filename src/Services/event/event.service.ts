import APIConfig from '../api.config';
import AppEnum from '../../app-enums/constant.enum';

class EventService {
    public static getEvents(query: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.EVENT;
        if(query) {
            return APIConfig.get(url + '?' + query);
        } else {
            return APIConfig.get(url);
        }
    }

    public static saveEvents(eventDetails: any) {
        const url = APIConfig.getApiBaseUrl() + AppEnum.EVENT;
        return APIConfig.post(url, {event: eventDetails});
    }
}

export default EventService;