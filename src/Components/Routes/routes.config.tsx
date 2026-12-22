import React from 'react';
import { faUserPlus, faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import Home from '../Home/Home.component';
import Login from '../Login/Login.component';
import PrivateRoute from './Private-Route.component';
import ForgotPassword from '../ForgotPassword/ForgotPassword.component';
import RMSignUp from '../Login/SignUp.component';
import Dashboard from '../Dashboard/Dashboard.component';
import DashboardRoutesConfig from '../Dashboard/Dashboard.routes.config';
import Orgainisation from '../Organisation/Organisation.component';
import AppEnum from '../../app-enums/constant.enum';
import UnAuthorized from '../UnAuthorized/UnAuthorized.component';
import AboutUs from '../Home/AboutUs';
import KnowMore from '../Home/KnowMore';
import MSPricing from '../Pricing/Pricing.component';
import ViewJobs from '../ViewJobs/ViewJobs.component';

const routesConfig = [
    {
        path: '/',
        element: <Home />,
        name: 'Home',
        align: 'left'
    },
    {
        path: '/dashboard',
        element: <PrivateRoute roles={[AppEnum.ROLE_ADMIN, AppEnum.ROLE_STAFF, AppEnum.ROLE_TEACHER, AppEnum.ROLE_STUDENT, AppEnum.ROLE_SUPER_ADMIN]}><Dashboard /></PrivateRoute>,
        children: [...DashboardRoutesConfig],
        name: 'Dashboard',
        align: 'left'
    },
    {
        path: '/login',
        element: <Login />,
        name: 'Sign In',
        align: 'right',
        icon: faSignInAlt
    },
    {
        path: '/signup',
        element: <RMSignUp />,
        name: 'Sign Up',
        align: 'right',
        icon: faUserPlus
    },
    {
        path: '/school-registration',
        element: <Orgainisation />,
        name: 'Free School Registration',
        align: 'left',
        icon: faUserPlus,
        hideIfLoggedIn: true
    },
    {
        path: '/pricing',
        element: <MSPricing />,
        name: 'Pricing',
        align: 'left'
    },
    {
        path: '/jobs',
        element: <ViewJobs />,
        name: 'Jobs',
        align: 'left'
    },
    {
        path: '/org-edit',
        element: <Orgainisation />,
        name: 'Org Edit',
        align: 'left',
        icon: faUserPlus,
        hidden: true
    },
    {
        path: '/forgotpassword',
        element: <ForgotPassword />,
        name: 'Forgot Password',
        align: 'left',
        hidden: true,
    },
    {
        path: '/unauthorized',
        element: <UnAuthorized />,
        name: 'Unauthorized',
        align: 'left',
        hidden: true,
    },
    {
        path: '/aboutus',
        element: <AboutUs />,
        name: 'About Us',
    },
    {
        path: '/knowmore',
        element: <KnowMore />,
        name: 'Know More',
    },
];

export default routesConfig;