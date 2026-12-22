import React, { useEffect, useState } from 'react';
import { applyJob, getJobs } from '../../Services/job/job.service';
import LocationList from '../../data/location.json';
import { getOrg } from '../../Services/org/org.service';
import MSButton from '../Shared/Form-Elements/Button';
import MSModal from '../Shared/MS-Modal/MS-Modal.component';
import InputPage from '../Shared/Form-Elements/Input';
import { MapPin, Wallet, Briefcase, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ViewJobs: React.FC<any> = ({ showMore }) => {
    const [jobs, setJobs] = useState<any[]>([]);
    const [orgList, setOrgList] = useState<any[]>([]);
    const navigate = useNavigate();
    const [openApplyPopup, setOpenApplyPopup] = useState(false);
    const [selectedJobId, setSelectedJobId] = useState<any>({})
    const [candidateDetails, setCandidateDetails] = useState<any>({
        name: '',
        emailId: '',
        mobileNumber: '',
    })

    const getOrgList = async () => {
        const org = await getOrg();
        setOrgList(org.data);
        getAllJobs();
    }

    const getAllJobs = async () => {
        const resp: any = await getJobs('');
        setJobs(resp.jobs)
    }

    const getJobLocation = (job: any) => {
        const stateName = LocationList.state.find( (st: any) => st.id === job.state)?.name;
        const city = LocationList.district.find( (dist: any) => dist.id === job.city)?.name;
        return `${city} - ${stateName}`
    }

    const getSchoolName = (job: any) => {
        const org: any = orgList.find( (org: any) => org.orgId === job.orgId);
        return org?.name;
    }

    const navigateTo = (e: any, job: any) => {
        e.preventDefault();
        setSelectedJobId(job)
        setOpenApplyPopup(true);
    }

    const applyNow = async () => {
        const payload = {
            jobId: selectedJobId.jobId,
            applicants: [...selectedJobId.applicants, candidateDetails],
            applicant: { ...candidateDetails },
            orgId: selectedJobId.orgId
        }
        const resp: any = await applyJob(payload);
    }

    const inputChangeHandler = (value: string, name: string, fieldStatus: any) => {
        const updateCanDetails: any = { ...candidateDetails };
        updateCanDetails[name] = value;
        setCandidateDetails(updateCanDetails);
    }

    const viewMore = (e: any) => {
        e.preventDefault();
        navigate('/jobs')
    }

    useEffect( () => {
        getOrgList()
    }, [])

    const renderJobCard = (job: any) => (
        <div
            key={job.jobId}
            className="flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-accent-500 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
            <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Briefcase className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-slate-900">
                    {getSchoolName(job)} is looking for {job.title}
                </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{job.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {job.skills ? (
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                        Skills: {job.skills}
                    </span>
                ) : ''}
                {job.minSalary ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                        <Wallet className="h-3.5 w-3.5" />
                        {job.minSalary} - {job.maxSalary}
                    </span>
                ) : ''}
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                    <MapPin className="h-3.5 w-3.5" />
                    {getJobLocation(job)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                    <Users className="h-3.5 w-3.5" />
                    {job.applicants?.length} applications
                </span>
            </div>
            <div className="mt-auto pt-5">
                <a
                    href="#"
                    onClick={(event) => navigateTo(event, job)}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                >
                    Apply Here
                </a>
            </div>
        </div>
    )

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900">Open Positions</h2>
            <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-brand-500" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(showMore ? jobs?.slice(0, 3) : jobs)?.map((job: any) => renderJobCard(job))}
            </div>
            {
                jobs?.length > 2 && showMore &&
                <div className="mt-6 flex justify-end">
                    <a
                        href="#"
                        onClick={(event) => viewMore(event)}
                        className="text-sm font-semibold text-brand-600 transition hover:text-brand-700"
                    >
                        View More...
                    </a>
                </div>
            }
            {
                openApplyPopup &&
                <MSModal modalBody={true} title="Fill Your Details" close={ () => setOpenApplyPopup(false)}
                    cancel={() => setOpenApplyPopup(false)} ok={() => applyNow()}
                >
                    <div className="space-y-4">
                        <div>
                            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Name</label>
                            <InputPage
                                placeholder="Enter Your Name"
                                type="text"
                                name="name"
                                value={candidateDetails.name}
                                valid={true}
                                validation={{required: true}}
                                touched={true}
                                label="Name"
                                onChange={(value: any, name: string, fieldStatus: any) => inputChangeHandler(value, name, fieldStatus)}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Email Id</label>
                            <InputPage
                                placeholder="Enter Your Email Id"
                                type="text"
                                name="emailId"
                                value={candidateDetails.emailId}
                                valid={true}
                                validation={{required: true}}
                                touched={true}
                                label="Email Id"
                                onChange={(value: any, name: string, fieldStatus: any) => inputChangeHandler(value, name, fieldStatus)}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Mobile</label>
                            <InputPage
                                placeholder="Enter Your Mobile Number"
                                type="text"
                                name="mobileNumber"
                                value={candidateDetails.mobileNumber}
                                valid={true}
                                validation={{required: true}}
                                touched={true}
                                label="Mobile"
                                onChange={(value: any, name: string, fieldStatus: any) => inputChangeHandler(value, name, fieldStatus)}
                            />
                        </div>
                        <div className="flex justify-end gap-3 pt-2">
                            <MSButton onClick={applyNow} text="Save" className="btn btn-primary"></MSButton>
                            <MSButton onClick={ () => setOpenApplyPopup(false)} text="Cancel" className="btn btn-light"></MSButton>
                        </div>
                    </div>
                </MSModal>
            }
        </div>
    )
}

export default ViewJobs;
