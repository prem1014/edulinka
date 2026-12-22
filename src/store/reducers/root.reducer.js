import appCommonSlice from './common/common.reducer';
import authSlice from './auth/auth.reducer';
import studentSlice from './student/student.reducer';
import cartSlice from './cart/cart.reducer';
import teacherSlice from './teacher/teacher.reducer';
import staffSlice from './staff/staff.reducer';
import orgSlice from './org/org.reducer';
import eventSlice from './event/event.reducers';
import expenseSlice from './expense/expense.reducer';


const appReducer = {
    appCommon: appCommonSlice.reducer,
    auth: authSlice.reducer,
    student: studentSlice.reducer,
    cart: cartSlice.reducer,
    teacher: teacherSlice.reducer,
    staff: staffSlice.reducer,
    organisation: orgSlice.reducer,
    events: eventSlice.reducer,
    expense: expenseSlice.reducer
}

export default appReducer