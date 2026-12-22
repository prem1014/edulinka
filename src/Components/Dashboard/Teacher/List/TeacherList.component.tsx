import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../../../Shared/Data-Grid/Data-Grid.component';
import MSButton from '../../../Shared/Form-Elements/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MSModal from '../../../Shared/MS-Modal/MS-Modal.component';
import { getTeachers, deleteTeacher } from '../../../../Services/teacher/teacher.service';
import { getTeachersAPICompleted } from '../../../../store/actions/teacher/teacher.actions';
import { getImageFromArrayBuffer } from '../../../../Shared/Utils/Utility';

const TeacherList = () => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const authState = useSelector((state: any) => state.auth);
    const [teacherId, setTeacherId] = useState('');
    const teacherState = useSelector( (state: any ) => state.teacher);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const getInitials = (row: any) => `${row.firstName || ''} ${row.surName || ''}`.trim().split(' ').filter(Boolean)
        .map((part: string) => part[0]).slice(0, 2).join('').toUpperCase() || 'TE';

    const cols = [
        {
            key: 'teacherId',
            name: 'Id'
        },
        {
            key: 'name',
            name: 'Name',
            formatter: (row: any) => {
                return `${row.firstName} ${row.middleName ? row.middleName : ''} ${row.surName}`
            }
        },
        {
            key: 'gender',
            name: 'Gender',
            formatter: (row: any) => {
                return <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{row.gender === 'FeMale' ? 'Female' : row.gender}</span>
            }
        },
        {
            key: 'fatherName',
            name: 'Father Name'
        },
        {
            key: 'motherName',
            name: 'Mother Name'
        },
        {
            key: 'joiningDate',
            name: 'Joining Date'
        },
        {
            key: 'pphoto',
            name: 'Photo',
            formatter: (row: any) => {
                return row.photo
                    ? <img className="h-9 w-9 rounded-full border border-slate-200 object-cover" src={getImageFromArrayBuffer(row.photo)} alt="teacher" />
                    : <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-brand-500 text-xs font-bold text-white">{getInitials(row)}</span>
            }
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-4">
                        <FontAwesomeIcon icon={faEye} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="View" onClick={() => viewTeacher(row)} />
                        <FontAwesomeIcon icon={faTrash} className="cursor-pointer text-base text-rose-600 transition hover:text-rose-700" title="Delete" onClick={() => removeTeacher(row)} />
                    </span>
                )
            }
        }
    ]

    const viewTeacher = (data: any) => {
        navigate('/dashboard/editteacher', {state: { ...data, editMode: true}})
    }

    const removeTeacher = (data: any) => {
        setOpenDeletePopup(true);
        setTeacherId(data.teacherId)
    }

    const deleteTeacherConfirmation = async () => {
        const resp: any = await deleteTeacher(teacherId);
        if(resp.success) {
            setOpenDeletePopup(false);
            const teacherResp: any = await getTeachers(`orgId=${authState.user?.orgId}`);
            if(teacherResp.success) {
                dispatch(getTeachersAPICompleted(teacherResp.data))
            }
        }
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Teachers</h2>
                    <p className="mt-1 text-sm text-slate-500">Teaching staff onboarded for your organisation, with quick view and delete actions.</p>
                </div>
                <MSButton text="Add Teacher" onClick={() => navigate('/dashboard/newsteacher')} />
            </div>
            <RMDataGrid rows={teacherState?.teachers} cols={cols} emptyMessage="No teachers added yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => deleteTeacherConfirmation()}
                />
            }
        </div>
    )
}

export default TeacherList;
