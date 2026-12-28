import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import MSForm from '../../Shared/Form/Form.component';
import qualificationList from '../../../data/qualification.json';
import { convertDateToString } from '../../../Shared/Utils/Utility';
import { useLocation, useNavigate } from 'react-router-dom';
import { saveTeacher, updateTeacher } from '../../../Services/teacher/teacher.service';
import { getOrgName } from '../../../Services/org/org.service';
import AppEnum from '../../../app-enums/constant.enum';

const Teacher: React.FC<any> = (props: any) => {
    const location = useLocation();
    const authState = useSelector( (state: any) => state.auth);
    const navigate = useNavigate()
    const [teacherFormData, setteacherFormData] = useState({
        data: [
            {
                items: [
                    {
                        data: {
                            type: 'text',
                            name: 'firstName',
                            placeholder: 'Enter Fist Name',
                            value: location.state?.firstName,
                            valid: location.state?.firstName ? true: false,
                            touched: false,
                            label: 'First Name',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'middleName',
                            value: location.state?.middleName,
                            valid: true,
                            placeholder: 'Enter Middle Name',
                            touched: false,
                            label: 'Middle Name'
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'surName',
                            value: location.state?.surName,
                            valid: location.state?.surName ? true : false,
                            touched: false,
                            label: 'Surname',
                            placeholder: 'Enter Last Name',
                            validation: {
                                required: true,
                                message: ''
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
                            type: 'text',
                            name: 'motherName',
                            value: location.state?.motherName,
                            valid: location.state?.motherName ? true : false,
                            touched: false,
                            label: 'Mother Name',
                            placeholder: 'Enter Mother Name',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'fatherName',
                            value: location.state?.fatherName,
                            valid: location.state?.firstName ? true : false,
                            touched: false,
                            label: 'Father Name',
                            placeholder: 'Enter Father Name',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'date',
                            name: 'dob',
                            value: location.state?.dob,
                            valid: location.state?.dob ? true : false,
                            touched: false,
                            label: 'Date Of Birth',
                            validation: {
                                required: true,
                                message: ''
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
                            type: 'email',
                            name: 'email',
                            value: location.state?.email,
                            valid: location.state?.email ? true : false,
                            touched: false,
                            label: 'Email',
                            placeholder: 'Enter Email Id',
                            validation: {
                                required: true,
                                email: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'number',
                            name: 'mobile',
                            value: location.state?.mobile,
                            valid: location.state?.mobile ? true : false,
                            touched: false,
                            label: 'Mobile',
                            placeholder: 'Enter Mobile No',
                            validation: {
                                required: true,
                                mobile: true,
                                minLength: 10,
                                maxLength: 10,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'select',
                            name: 'qualification',
                            value: location.state?.qualification,
                            valid: location.state?.qualification ? true : false,
                            touched: false,
                            options: [...qualificationList],
                            defaultValue: 'Select Qaulification',
                            label: 'Highest Qualification',
                            validation: {
                                required: true,
                                message: ''
                            },
                        }
                    }
                ],
                id: 3
            },
            {
                items: [
                    {
                        data:
                        {
                            type: 'date',
                            name: 'joiningDate',
                            value: location.state?.joiningDate,
                            valid: location.state?.joiningDate ? true : false,
                            touched: false,
                            label: 'Joining Date',
                            validation: {
                                required: true
                            }
                        }
                    },
                    {
                        data: {
                            type: 'select',
                            name: 'gender',
                            value: location.state?.gender,
                            valid: location.state?.gender ? true : false,
                            touched: false,
                            label: 'Gender',
                            options: [
                                {
                                    id: 'Male',
                                    name: 'Male'
                                },
                                {
                                    id: 'FeMale',
                                    name: 'Female'
                                },
                                {
                                    id: 'Other',
                                    name: 'Other'
                                }
                            ],
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data:
                        {
                            type: 'file',
                            name: 'img',
                            value: location.state?.photo,
                            valid: location.state?.photo ? true : false,
                            touched: false,
                            label: 'Upload Photo'
                        },
                    }
                ],
                id: 4
            },
            {
                items: [
                    {
                        data: {
                            type: 'textarea',
                            name: 'currentAddress',
                            value: location.state?.currentAddress,
                            valid: true,
                            touched: false,
                            label: 'Current Address',
                            placeholder: 'Enter Current Address'
                        }
                    },
                    {
                        data:
                        {
                            type: 'textarea',
                            name: 'permanentAddress',
                            value: location.state?.permanentAddress,
                            valid: true,
                            touched: false,
                            label: 'Permanent Address',
                            placeholder: 'Enter Permanent Address'
                        }
                    }
                ],
                id: 5
            }
        ]
    })
    const onFieldChange = (name: string, value: any, rowIndex: number, colIndex: number) => {
        const updatedState = { ...teacherFormData };
        if(name === 'qualification') {
            updatedState.data = updatedState.data.map( (d: any) => {
                d.items.map( (item: any) => {
                    if(item.data.name === 'section') {
                        const section = qualificationList.find( (cl: any) => cl.id == Number(value));
                        item.data.options = section;
                    }
                    return item;
                })
                return d;
            })
        }
        setteacherFormData(updatedState);
    }

    const save = async (data: any) => {
        let teacherDetails = null;
        if(location.state?.editMode) {
            teacherDetails = {
                teacherId: location.state?.teacherId ,
                timeStamp: new Date().getTime(),
                ...data
            }
            const fileFormData = new FormData();
            if(teacherDetails.img) {
                delete teacherDetails.img;
                fileFormData.append('file', data.img);
                fileFormData.append('data', JSON.stringify(teacherDetails));
            }
            const resp = await updateTeacher(fileFormData);
            if(resp?.success) navigate('/dashboard')
        } else {
            const orgName = authState.user.role === AppEnum.ROLE_ADMIN ? authState.user?.name : await getOrgName(authState?.user?.orgId)
            teacherDetails = {
                orgId: authState?.user?.orgId,
                orgName: orgName,
                admissionDate: convertDateToString(new Date()),
                timeStamp: new Date().getTime(),
                teacherId: 'TE' + Math.floor(100000 + Math.random() * 900000),
                ...data
            }
            delete teacherDetails.img;
            const fileFormData = new FormData();
            fileFormData.append('file', data.img);
            fileFormData.append('data', JSON.stringify(teacherDetails));
            const resp = await saveTeacher(fileFormData);
            if(resp?.success) navigate('/dashboard')
        }
    }

    return (
        <div className="w-full min-w-0">
            <MSForm
                text={location.state?.firstName ? 'Update' : 'Save'}
                formData={teacherFormData}
                onFormSubmit={save}
                title="Teacher Details"
                subtitle={location.state?.editMode ? 'Update the teaching staff record.' : 'Onboard a new teacher for this organisation.'}
                onFieldChange={onFieldChange}
            />
        </div>
    )
}

export default Teacher;
