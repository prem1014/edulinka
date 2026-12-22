import React from 'react';
import RMDataGrid from '../../Shared/Data-Grid/Data-Grid.component';
import AppEnum from '../../../app-enums/constant.enum';
import { Users } from 'lucide-react';

// Literal class maps only: Tailwind must see complete class strings.
const STATUS_CHIP_CLASSES: Record<string, string> = {
    [AppEnum.PENDING]: 'bg-amber-50 text-amber-700',
    [AppEnum.APPROVED]: 'bg-emerald-50 text-emerald-700',
    [AppEnum.REJECTED]: 'bg-rose-50 text-rose-700',
};

const ViewApplicants = (props: any) => {
    const { applicants } = props;
    const cols = [
        {
            key: 'name',
            name: 'Name'
        },
        {
            key: 'emailId',
            name: 'Email Id'
        },
        {
            key: 'mobileNumber',
            name: 'Mobile Number'
        },
        {
            key: 'status',
            name: 'Status',
            formatter: (row: any) => {
                const chipClass = STATUS_CHIP_CLASSES[row.status];
                return chipClass
                    ? <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${chipClass}`}>{row.status}</span>
                    : <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{AppEnum.PENDING}</span>
            }
        }
    ]
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Users className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold tracking-tight text-slate-900">Job Applicants</h3>
            </div>
            <RMDataGrid rows={applicants} cols={cols} emptyMessage="No applicants yet." />
        </div>
    )
}

export default ViewApplicants;
