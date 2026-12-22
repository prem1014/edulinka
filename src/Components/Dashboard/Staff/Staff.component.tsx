import React, { useState } from 'react';
import MSForm from '../../Shared/Form/Form.component';
import { useLocation, useNavigate } from 'react-router-dom';
import { SaveStaff } from '../../../Services/staff/staff.service';
import { useSelector } from 'react-redux';

const AddStaff = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const authState = useSelector( (state: any) => state.auth);
    const [formData, setFormData] = useState({
        data: [
            {
                items: [
                    {
                        data: {
                            type: 'text',
                            name: 'name',
                            value: location.state?.name,
                            valid: false,
                            placeholder: 'Enter Staff Name',
                            touched: false,
                            label: 'Name',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'email',
                            value: location.state?.email,
                            valid: false,
                            placeholder: 'Enter Staff Email Id',
                            touched: false,
                            label: 'Email Id',
                            validation: {
                                required: true,
                                email: true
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
                            type: 'number',
                            name: 'mobile',
                            value: location.state?.mobile,
                            valid: false,
                            placeholder: 'Enter Staff Mobile Number',
                            touched: false,
                            label: 'Mobile',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'date',
                            name: 'dob',
                            value: location.state?.dob,
                            valid: false,
                            placeholder: 'Enter Date Of Birth',
                            touched: false,
                            label: 'Date Of Birth',
                            validation: {
                                required: true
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
                            type: 'number',
                            name: 'uid',
                            value: location.state?.uid,
                            valid: false,
                            placeholder: 'Enter Staff Adhaar Number',
                            touched: false,
                            label: 'Addhar Number',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'number',
                            name: 'pinCode',
                            value: location.state?.pinCode,
                            valid: false,
                            placeholder: 'Enter Pin Code',
                            touched: false,
                            label: 'Pin Code',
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
                            type: 'textarea',
                            name: 'permanentAddress',
                            value: location.state?.permanentAddress,
                            valid: false,
                            placeholder: 'Enter Staff Permanent Address',
                            touched: false,
                            label: 'Permanent Address',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'textarea',
                            name: 'currentAddress',
                            value: location.state?.currentAddress,
                            valid: false,
                            placeholder: 'Enter Staff Current Address',
                            touched: false,
                            label: 'Current Address',
                            validation: {
                                required: true
                            }
                        }
                    }
                ],
                id: 2
            },
        ]
    })

    const save = async (data: any) => {
        const staffDetails = {
            ...data,
            staffId: data.name.replace(/\s/g, '') + Math.floor(Math.random() * 10000),
            timeStamp: new Date().getTime(),
            orgId: authState?.user?.userName,
            orgName: authState.user?.name,
        }
        const resp: any = await SaveStaff(staffDetails);
        if(resp.success) navigate('/dashboard');
    }

    return (
        <div className="mx-auto w-full max-w-5xl">
            <MSForm
                formData={formData}
                title="New Staff Details"
                subtitle="Register administrative staff for your organisation."
                onFormSubmit={save}
            />
        </div>
    )
}

export default AddStaff;
