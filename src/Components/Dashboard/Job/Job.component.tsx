import React, { useEffect, useState } from 'react';
import MSForm from '../../Shared/Form/Form.component';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LocationList from '../../../data/location.json';
import expRanges from '../../../data/experienceRange.json';
import { saveJobDetails, updateJobDetails } from '../../../Services/job/job.service';

const PostJob: React.FC<any> = () => {
    const location = useLocation();
    const authState = useSelector((state: any) => state.auth);
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        data: [
            {
                items: [
                    {
                        data: {
                            type: 'text',
                            name: 'title',
                            placeholder: 'Enter Job Title',
                            value: location.state?.title,
                            valid: location.state?.title ? true : false,
                            touched: false,
                            label: 'Job Title',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'textarea',
                            name: 'description',
                            value: location.state?.description,
                            valid: location.state?.description ? true : false,
                            placeholder: 'Enter Your Job Description',
                            touched: false,
                            label: 'Job Description',
                            validation: {
                                required: true
                            }
                        }
                    }
                ],
                id: 1
            },
            {
                items: [
                    {
                        data: {
                            type: 'select',
                            name: 'expRange',
                            options: expRanges,
                            value: location.state?.expRange,
                            valid: location.state?.expRange ? true : false,
                            touched: false,
                            label: 'Select Experience Range',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'skills',
                            value: location.state?.skills,
                            valid: location.state?.skills ? true : false,
                            touched: false,
                            label: 'Skills',
                            placeholder: 'Enter Skills details you are looking to hire',
                            validation: {
                                required: false
                            }
                        }
                    }
                ],
                id: 2
            },
            {
                items: [
                    {
                        data: {
                            type: 'text',
                            name: 'minSalary',
                            value: location.state?.minSalary,
                            valid: location.state?.minSalary ? true : false,
                            touched: false,
                            label: 'Minimum Salary',
                            placeholder: 'Enter Minimum Monthly Salary',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'maxSalary',
                            value: location.state?.maxSalary,
                            valid: location.state?.maxSalary ? true : false,
                            touched: false,
                            label: 'Maximum Salary',
                            placeholder: 'Enter Maximum Monthly Salary',
                            validation: {
                                required: true
                            }
                        }
                    }
                ],
                id: 3
            },
            {
                items: [
                    {
                        data: {
                            type: 'select',
                            name: 'state',
                            value: location.state?.state,
                            valid: location.state?.state ? true : false,
                            touched: false,
                            label: 'Select State',
                            options: LocationList.state
                        }
                    },
                    {
                        data: {
                            type: 'select',
                            name: 'city',
                            value: location.state?.city,
                            valid: location.state?.city ? true : false,
                            touched: false,
                            label: 'Select City'
                        }
                    }
                ],
                id: 4
            }
        ]
    })

    const onFieldChange = (name: string, value: any) => {
        const updatedState = { ...formData };
        if (name === 'state') {
            updatedState.data = updatedState.data.map((d: any) => {
                d.items.map((item: any) => {
                    if (item.data.name === 'city') {
                        const district = LocationList.district.filter((st: any) => st.stateId === value);
                        item.data.options = district;
                    }
                    return item;
                })
                return d;
            })
        }
        setFormData(updatedState);
    }

    const save = async (data: any) => {
        if (location.state?.editMode) {
            const payload = {
                ...data,
                createdBy: authState?.user?.userName,
                jobId: location.state?.jobId
            }
            const resp: any = await updateJobDetails(payload);
            if (resp?.success) navigate('/dashboard/job-list')
        } else {
            const payload = {
                ...data,
                orgId: authState?.user?.orgId,
                date: new Date(),
                jobId: 'JOB' + Math.floor(100000 + Math.random() * 900000),
                createdBy: authState?.user?.userName
            }
            const resp: any = await saveJobDetails(payload);
            if (resp?.success) navigate('/dashboard')
        }
    }

    useEffect(() => {
        if (location.state?.state) {
            onFieldChange('state', location.state?.state)
        }
    }, [])

    return (
        <MSForm
            text={location.state?.title ? 'Update' : 'Save'}
            formData={formData} onFormSubmit={save}
            title="Post Your Job" subtitle="Publish an open position to your school careers page."
            onFieldChange={onFieldChange}
        />
    )
}

export default PostJob;
