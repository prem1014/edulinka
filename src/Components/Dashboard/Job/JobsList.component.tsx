import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../../Shared/Data-Grid/Data-Grid.component';
import MSButton from '../../Shared/Form-Elements/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteJob, getJobs } from '../../../Services/job/job.service';
import MSModal from '../../Shared/MS-Modal/MS-Modal.component';
import { formatDate } from '../../../Shared/Utils/Utility';
import ViewApplicants from './ViewApplicants';
import { BriefcaseBusiness } from 'lucide-react';

const JobList = () => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const [applicants, setApplicants] = useState([]);
    const authState = useSelector((state: any) => state.auth);
    const [jobId, setJobId] = useState('');
    const [jobs, setJobs] = useState([]);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cols = [
        {
            key: 'title',
            name: 'Job Title'
        },
        {
            key: 'description',
            name: 'Job Description'
        },
        {
            key: 'date',
            name: 'Job Post Date',
            formatter: (row: any) => {
                return <span>{formatDate('DD-MM-YYYY', row.date)}</span>
            }
        },
        {
            key: 'applicants',
            name: 'Applicants',
            formatter: (row: any) => (
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                    {row.applicants?.length || 0}
                </span>
            )
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-4">
                        <FontAwesomeIcon icon={faEye} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="View Applicants" onClick={() => getApplicants(row)} />
                        <FontAwesomeIcon icon={faPencil} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="Edit" onClick={() => editJob(row)} />
                        <FontAwesomeIcon icon={faTrash} className="cursor-pointer text-base text-rose-600 transition hover:text-rose-700" title="Delete" onClick={() => removeStudent(row)} />
                    </span>
                )
            }
        }
    ]

    const editJob = async (job: any) => {
        navigate('/dashboard/edit-job', { state: { ...job, editMode: true } })
    }

    const getApplicants = (data: any) => {
        setApplicants(data.applicants)
    }

    const removeStudent = (data: any) => {
        setOpenDeletePopup(true);
        setJobId(data.jobId)
    }

    const deleteExpenseConfirmation = async () => {
        const resp: any = await deleteJob(jobId);
        if (resp.success) {
            setOpenDeletePopup(false);
            getAllJobsByOrgId();
        }
    }

    const getAllJobsByOrgId = async () => {
        const resp: any = await getJobs(`orgId=${authState.user?.orgId}`);
        setJobs(resp.jobs);
    }

    useEffect(() => {
        getAllJobsByOrgId()
    }, [])

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                        <BriefcaseBusiness className="h-5 w-5" />
                    </span>
                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Posted Jobs</h2>
                        <p className="mt-1 text-sm text-slate-500">Open positions published by your organisation, with their applicants.</p>
                    </div>
                </div>
                <MSButton text="Post a Job" onClick={() => navigate('/dashboard/post-job')} />
            </div>
            <RMDataGrid rows={jobs} cols={cols} emptyMessage="No jobs posted yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => deleteExpenseConfirmation()}
                />
            }
            {
                applicants.length > 0 && <ViewApplicants applicants={applicants} />
            }
        </div>
    )
}

export default JobList;
