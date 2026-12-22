import ClassList from '../../data/classList.json';
import moment from 'moment'

export const getValueById = (data: Array<any>, id: any, key: string = 'id') => {
    return data.find(d => String(d[key]) === id).name;
}

export const convertDateToString = (date: Date) => {
    const year = date.getFullYear();
    const d = date.getDate();
    const day = d <= 9 ? '0' + d : d;
    const month = date.getMonth() + 1;
    let m = month <= 9 ? '0' + month : month;
    return year + '-' + m + '-' + day;
}

export const getClassNameById = (id: string) => {
    return ClassList.item.find(d => d.id === Number(id))?.name;
}

export const getClassDetailsById = (data: Array<any>, id: string) => {
    return data.find(d => d.classId === Number(id));
}

export const getMonthFromTimeStamp = (time: any) => {
    const date = new Date(time);
    return date.getMonth() + 1;
}

export const getDateFromTimeStamp = (time: any) => {
    const date = new Date(time);
    return date.getDate();
}

export const getFullDateFromTimeStamp = (time: any) => {
    const date = new Date(time);
    return date.toDateString();
}

export const getFullYearFromTimeStamp = (time: any) => {
    const date = new Date(time);
    return date.getFullYear();
}

export const getSessionYear = (date: Date) => {
    let sessionYear;
    const resultDate = getMonthFromTimeStamp(new Date(date).getTime());
    const fullYear = getFullYearFromTimeStamp(new Date(date).getTime())
    if (resultDate <= 3) {
        sessionYear = (fullYear - 1) + ' - ' + (fullYear);
    } else {
        sessionYear = (fullYear) + ' - ' + (fullYear + 1);
    }

    return sessionYear;
}


export const getMonthNameByValue = (value: number) => {
    switch (value) {
        case 1:
            return getMonthList()[0]?.name;
        case 2:
            return getMonthList()[1]?.name
        case 3:
            return getMonthList()[2]?.name
        case 4:
            return getMonthList()[3]?.name
        case 5:
            return getMonthList()[4]?.name
        case 6:
            return getMonthList()[5]?.name
        case 7:
            return getMonthList()[6]?.name
        case 8:
            return getMonthList()[7]?.name
        case 9:
            return getMonthList()[8]?.name
        case 10:
            return getMonthList()[9]?.name
        case 11:
            return getMonthList()[10]?.name
        case 12:
            return getMonthList()[11]?.name
        default:
            return getMonthList()[0]?.name
    }
}

export const getMonthList = (ql?: boolean) => {
    const monthList =
        [
            {
                _id: 'January',
                name: 'January'
            },
            {
                _id: 'February',
                name: 'February'
            },
            {
                _id: 'March',
                name: 'March'
            },
            {
                _id: 'April',
                name: 'April'
            },
            {
                _id: 'May',
                name: 'May'
            },
            {
                _id: 'June',
                name: 'June'
            },
            {
                _id: 'July',
                name: 'July'
            },
            {
                _id: 'August',
                name: 'August'
            },
            {
                _id: 'September',
                name: 'September'
            },
            {
                _id: 'October',
                name: 'October'
            },
            {
                _id: 'November',
                name: 'November'
            },
            {
                _id: 'December',
                name: 'December'
            }
    ]

    const quarterList = [
        {
            _id: '1',
            name: 'Apr-June'
        },
        {
            _id: '2',
            name: 'July-Sept'
        },
        {
            _id: '3',
            name: 'Oct-Dec'
        },
        {
            _id: '1',
            name: 'Jan-March'
        }
    ]

    return ql ? quarterList : monthList;
}

export const isEmpty = (obj: any) => {
    return Object.keys(obj).length === 0;
}

export const getAttendancePerByMonth = (data: Array<any>, month: any) => {
    const thisMonthData = data.filter( it => {
        const attendanceData = new Date(it.date);
        if(attendanceData.getMonth() === month) {
            return it;
        } else return '';
    }).filter( el => el);
    let data1: Array<any> = [];
    thisMonthData.forEach( it => {
        data1.push(it.attendance[0]);
    })
    const present = data1.filter( item => item.status === 'P');
    const leave = data1.filter( item => item.status === 'L');
    const absent = data1.filter( item => item.status === 'A');

    return Number((((present.length)/(present.length + leave.length + absent.length)) * 100).toFixed(2));
}

const arrayBufferToBase64 = (buffer: any) => {
    var binary = '';
    var bytes = [].slice.call(new Uint8Array(buffer));
    bytes.forEach((b) => binary += String.fromCharCode(b));
    return window.btoa(binary);
}

export const getImageFromArrayBuffer = (data: any) => {
    const img = arrayBufferToBase64(data?.data?.data);
    return 'data:image/jpeg;base64,' + img
}

export const formatDate = (format: string, d: Date) => {
    return moment(d).format(format)
}

export const compareDate = (d1: string, d2: string) => {
    return new Date(d1).getTime() > new Date(d2).getTime()
}