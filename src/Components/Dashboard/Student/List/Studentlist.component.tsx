import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faPrint, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../../../Shared/Data-Grid/Data-Grid.component';
import MSButton from '../../../Shared/Form-Elements/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteStudent } from '../../../../Services/student/student.service';
import MSModal from '../../../Shared/MS-Modal/MS-Modal.component';
import { getStudentDetails } from '../../../../Services/student/student.service';
import { getStudentsAPICompleted } from '../../../../store/actions/student/student.actions';
import classList from '../../../../data/classList.json';
import { getImageFromArrayBuffer } from '../../../../Shared/Utils/Utility';
import { getOrg } from '../../../../Services/org/org.service';
import Print from '../../../../Shared/Utils/Print';

const StudentList = () => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const authState = useSelector((state: any) => state.auth);
    const [studentId, setStudentId] = useState('');
    const studentState = useSelector((state: any) => state.student);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const getInitials = (row: any) => `${row.firstName || ''} ${row.surName || ''}`.trim().split(' ').filter(Boolean)
        .map((part: string) => part[0]).slice(0, 2).join('').toUpperCase() || 'ST';

    const cols = [
        {
            key: 'studentId',
            name: 'Id'
        },
        {
            key: 'firstName',
            name: 'First Name',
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
            key: 'classStandard',
            name: 'Class',
            formatter: (row: any) => {
                return <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{classList.item.find((cl: any) => Number(cl.id) === Number(row.classStandard))?.name ?? '—'}</span>
            }
        },
        {
            key: 'admissionDate',
            name: 'Admission Date'
        },
        {
            key: 'pphoto',
            name: 'Photo',
            formatter: (row: any) => {
                return row.photo
                    ? <img className="h-9 w-9 rounded-full border border-slate-200 object-cover" src={getImageFromArrayBuffer(row.photo)} alt="student" />
                    : <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">{getInitials(row)}</span>
            }
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-4">
                        <FontAwesomeIcon icon={faEye} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="View" onClick={() => viewStudent(row)} />
                        <FontAwesomeIcon icon={faPrint} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="Print" onClick={() => printDetails(row)} />
                        <FontAwesomeIcon icon={faTrash} className="cursor-pointer text-base text-rose-600 transition hover:text-rose-700" title="Delete" onClick={() => removeStudent(row)} />
                    </span>
                )
            }
        }
    ]

    const viewStudent = (data: any) => {
        navigate('/dashboard/editstudent', { state: { ...data, editMode: true } })
    }

    const removeStudent = (data: any) => {
        setOpenDeletePopup(true);
        setStudentId(data.studentId)
    }

    const printDetails = async (row: any) => {
        const resp: any = await getOrg(`orgId=${authState.user?.orgId}`);
        if (resp.success) {
            const data = {
                orgDetails: resp.data[0],
                ...row
            }
            Print.studentDetails(data)
        }
    }

    const deleteStudentConfirmation = async () => {
        const resp: any = await deleteStudent(studentId);
        if (resp.success) {
            setOpenDeletePopup(false);
            const studentResp: any = await getStudentDetails(`orgId=${authState.user?.orgId}`);
            if (studentResp.success) {
                dispatch(getStudentsAPICompleted(studentResp.student))
            }
        }
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Students</h2>
                    <p className="mt-1 text-sm text-slate-500">Every enrolled student in your organisation, with quick view, print and delete actions.</p>
                </div>
                <MSButton text="Add Student" onClick={() => navigate('/dashboard/newstudent')} />
            </div>
            <RMDataGrid rows={studentState?.students} cols={cols} emptyMessage="No students enrolled yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => deleteStudentConfirmation()}
                />
            }
        </div>
    )
}

export default StudentList;
