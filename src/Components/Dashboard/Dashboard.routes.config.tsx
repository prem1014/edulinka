import React from 'react';
import Student from './Student/Student.component';
import StudentList from './Student/List/Studentlist.component';
import AddStaff from './Staff/Staff.component';
import StaffList from './Staff/List/StaffList.component';
import AppEnum from '../../app-enums/constant.enum';
import PrivateRoute from '../Routes/Private-Route.component';
import Teacher from './Teacher/Teacher.component';
import TeacherList from './Teacher/List/TeacherList.component';
import OrgList from '../Organisation/OrganisationList.component';
import Result from './Result/Result.component';
import AddSubject from './Subject/Subject.Component';
import ViewResult from './Result/ViewResult.component';
import AddExam from './Exam/AddExamSchedule';
import ViewExam from './Exam/ViewExam';
import AddStudentFee from './Fee/AddFee';
import FeeMain from './Fee/FeeMain';
import AddFeeStructure from './Fee/AddFeeStructure.component';
import PaymentReport from './Payment/Payment.component';
import BusFee from './Fee/BusFee';
import FinReports from './FinReports/FinReports.component';
import AddAttendance from './Attendance/AddAttendance';
import ViewAttendance from './Attendance/ViewAttendance.component';
import HomeWork from './HomeWork/HomeWork.component';
import ViewHomeWork from './HomeWork/ViewHomeWork.component';
import CreateEvents from './Events/Events.component';
import EventList from './Events/EventList.component';
import Expense from './Expense/Expense.component';
import ExpenseList from './Expense/ExpenseList.component';
import PostJob from './Job/Job.component';
import JobList from './Job/JobsList.component';

const DashboardRoutesConfig = [
    {
        path: 'newstudent',
        text: 'New Student',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><Student /></PrivateRoute>,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'editstudent',
        text: 'Edit Student',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><Student /></PrivateRoute>,
        icon: '',
        align: 'left',
        hidden: true,
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'student-list',
        text: 'Student List',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><StudentList /></PrivateRoute>,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'newsteacher',
        text: 'New Teacher',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><Teacher /></PrivateRoute>,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'teacher-list',
        text: 'Teacher List',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><TeacherList /></PrivateRoute>,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'editteacher',
        text: 'Edit Teacher',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><Teacher /></PrivateRoute>,
        icon: '',
        align: 'left',
        hidden: true,
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'staff',
        text: 'Add New Staff',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN]}><AddStaff /></PrivateRoute>,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN]
    },
    {
        path: 'staff-list',
        text: 'Staff List',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN]}><StaffList /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN]
    },
    {
        path: 'org-list',
        text: 'Organisations List',
        element: <PrivateRoute roles={[AppEnum.ROLE_SUPER_ADMIN]}><OrgList /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_SUPER_ADMIN]
    },
    {
        path: 'result',
        text: 'Update Result',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_TEACHER]}><Result /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_TEACHER]
    },
    {
        path: 'subject',
        text: 'Update Subjects',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF]}><AddSubject /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF]
    },
    {
        path: 'view-result',
        text: 'View Result',
        element: <PrivateRoute roles={[AppEnum.ROLE_STUDENT]}><ViewResult /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STUDENT]
    },
    {
        path: 'exam-schedule',
        text: 'Exam Schedule',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF]}><AddExam /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF]
    },
    {
        path: 'view-exam',
        text: 'Exam Schedule',
        element: <PrivateRoute roles={[AppEnum.ROLE_STUDENT]}><ViewExam /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STUDENT]
    },
    {
        path: 'fee',
        text: 'Student Fee',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><AddStudentFee /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'fee-structure',
        text: 'Fee Structure',
        element: <PrivateRoute roles={[AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]}><AddFeeStructure /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STAFF, AppEnum.ROLE_ADMIN]
    },
    {
        path: 'fin-reports',
        text: 'Finance Reports',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN]}><FinReports /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN]
    },
    {
        path: 'add-homework',
        text: 'Home Work',
        element: <PrivateRoute roles={[AppEnum.ROLE_TEACHER]}><HomeWork /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_TEACHER]
    },
    {
        path: 'add-attendance',
        text: 'Add Attendance',
        element: <PrivateRoute roles={[AppEnum.ROLE_TEACHER]}><AddAttendance /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_TEACHER]
    },
    {
        path: 'view-attendance',
        text: 'View Attendance',
        element: <PrivateRoute roles={[AppEnum.ROLE_STUDENT]}><ViewAttendance /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STUDENT]
    },
    {
        path: 'view-homework',
        text: 'Home Work',
        element: <PrivateRoute roles={[AppEnum.ROLE_STUDENT]}><ViewHomeWork /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_STUDENT]
    },
    {
        path: 'reports',
        text: 'Payment Reports',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN]}><PaymentReport /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN]
    },
    {
        path: 'create-event',
        text: 'Create Event',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]}><CreateEvents /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]
    },
    {
        path: 'edit-event',
        text: 'Edit Event',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]}><CreateEvents /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF],
        hidden: true,
    },
    {
        path: 'event-list',
        text: 'Events',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF, AppEnum.ROLE_STUDENT]}><EventList /></PrivateRoute> ,
        icon: '',
        align: 'left',
        hidden: true,
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF, AppEnum.ROLE_STUDENT]
    },
    {
        path: 'expense',
        text: 'Expense',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]}><Expense /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]
    },
    {
        path: 'expense-list',
        text: 'Expense',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF, AppEnum.ROLE_STUDENT]}><ExpenseList /></PrivateRoute> ,
        icon: '',
        align: 'left',
        hidden: true,
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF, AppEnum.ROLE_STUDENT]
    },
    {
        path: 'post-job',
        text: 'Post Job',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]}><PostJob /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]
    },
    {
        path: 'edit-job',
        text: 'Update Job',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]}><PostJob /></PrivateRoute> ,
        icon: '',
        align: 'left',
        hidden: true,
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]
    },
    {
        path: 'job-list',
        text: 'View Jobs',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]}><JobList /></PrivateRoute> ,
        icon: '',
        align: 'left',
        roles: [AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF]
    }
]

export default DashboardRoutesConfig;