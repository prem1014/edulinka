import React, { useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../Shared/Data-Grid/Data-Grid.component';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MSModal from '../Shared/MS-Modal/MS-Modal.component';
import { deleteOrgDataById, getOrg } from '../../Services/org/org.service';
import { getOrgAPICompleted } from '../../store/actions/org/org.actions';

// Literal class maps keep Tailwind's scanner able to generate every variant used.
const STATUS_BADGE_CLASSES: Record<string, string> = {
    approved: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    rejected: 'bg-rose-100 text-rose-700'
}

const statusBadgeClass = (status: any) =>
    STATUS_BADGE_CLASSES[String(status || '').toLowerCase()] || 'bg-slate-100 text-slate-700'

const OrgList = () => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const authState = useSelector((state: any) => state.auth);
    const [orgId, setOrgId] = useState('');
    const orgState = useSelector( (state: any ) => state.organisation);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cols = [
        {
            key: 'orgId',
            name: 'Id'
        },
        {
            key: 'name',
            name: 'Name'
        },
        {
            key: 'mobile',
            name: 'Mobile'
        },
        {
            key: 'email',
            name: 'Email'
        },
        {
            key: 'address',
            name: 'Address'
        },
        {
            key: 'status',
            name: 'Status',
            formatter: (row: any) => {
                return (
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClass(row.status)}`}>
                        {row.status}
                    </span>
                )
            }
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-2">
                        <button
                            type="button"
                            title="View"
                            onClick={() => viewTeacher(row)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600 shadow-xs transition hover:border-brand-300 hover:bg-brand-50"
                        >
                            <FontAwesomeIcon icon={faEye} />
                        </button>
                        <button
                            type="button"
                            title="Delete"
                            onClick={() => removeOrgData(row)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-rose-600 shadow-xs transition hover:border-rose-300 hover:bg-rose-50"
                        >
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </span>
                )
            }
        }
    ]

    const viewTeacher = (data: any) => {
        navigate('/org-edit', {state: { data: data, editMode: true}})
    }

    const removeOrgData = (data: any) => {
        setOpenDeletePopup(true);
        setOrgId(data.orgId)
    }

    const remove = async () => {
        const resp: any = await deleteOrgDataById(orgId);
        if(resp.success) {
            setOpenDeletePopup(false);
            const resp: any = await getOrg();
            if(resp.success) dispatch(getOrgAPICompleted(resp.data));
        }
    }


    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">List Of Organisations</h2>
                <p className="mt-1 text-sm text-slate-500">Registered schools with their approval status.</p>
            </div>
            <RMDataGrid rows={orgState?.list} cols={cols} emptyMessage="No organisations registered yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => remove()}
                />
            }
        </div>
    )
}

export default OrgList;
