import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as Uitility from '../../../Shared/Utils/Utility';
import FeeService from '../../../Services/fee/fee.service';
import { getStudentDetails } from '../../../Services/student/student.service';
import MSDataGrid from '../../Shared/Data-Grid/Data-Grid.component';

const PaymentReport = () => {
    const authState = useSelector((state: any) => state.auth);
    const [feeStructure, setFeeStructure] = useState<Array<any>>([]);
    const [students, setStudents] = useState<Array<any>>([]);

    const getFeeStructure = async () => {
        const query = `orgId=${authState?.user?.orgId}&sessionYear=${Uitility.getSessionYear(new Date())}`;
        const resp = await FeeService.getFeeStructure(query);
        if (resp.data?.length > 0) setFeeStructure(resp.data[0].feeStructure);
    }

    const getStudents = async () => {
        const query = `orgId=${authState?.user?.orgId}&sessionYear=${Uitility.getSessionYear(new Date())}`;
        const resp = await getStudentDetails(query);
        if (resp.data?.length > 0) setStudents(resp.data[0].feeStructure);
    }

    useEffect( () => {
        getFeeStructure();
        getStudents();
    }, [])

    const columns = [
        { key: 'studentId', name: 'Student Id' },
        { key: 'firstName', name: 'First Name' },
        { key: 'surName', name: 'Last Name' },
        { key: 'classStandard', name: 'Class' },
        { key: 'sessionYear', name: 'Session' }
    ];

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Payment Reports</h2>
                <p className="mt-1 text-sm text-slate-500">Session-wide fee structures and collected payments.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <MSDataGrid rows={students} cols={columns} emptyMessage="No payment records found for this session." />
            </div>
        </section>
    )
}

export default PaymentReport;
