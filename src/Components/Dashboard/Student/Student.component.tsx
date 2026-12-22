import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import MSForm from '../../Shared/Form/Form.component';
import classList from '../../../data/classList.json';
import { convertDateToString } from '../../../Shared/Utils/Utility';
import { getStudentDetails, saveStudentDetails, updateStudentDetails } from '../../../Services/student/student.service';
import { useLocation, useNavigate } from 'react-router-dom';
import AppEnum from '../../../app-enums/constant.enum';
import { getOrgName } from '../../../Services/org/org.service';

const Student: React.FC<any> = (props: any) => {
    const location = useLocation();
    const authState = useSelector( (state: any) => state.auth);
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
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
                            valid: location.state?.fatherName ? true : false,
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
                            valid: location.state?.dob ? true: false,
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
                                min: 10,
                                max: 10,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'number',
                            name: 'emergencyContactNo',
                            value: location.state?.emergencyContactNo,
                            valid: location.state?.emergencyContactNo ? true : false,
                            touched: false,
                            label: 'Emergency Contact No',
                            placeholder: 'Enter Emergency Contact No',
                            validation: {
                                required: true,
                                mobile: true,
                                min: 10,
                                max: 10,
                                message: ''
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
                            name: 'classStandard',
                            value: location.state?.classStandard,
                            valid: location.state?.classStandard ? true : false,
                            touched: false,
                            options: [...classList.item],
                            defaultValue: 'Select class standard',
                            label: 'Class',
                            validation: {
                                required: true,
                                message: ''
                            },
                        }
                    },
                    {
                        data:
                        {
                            type: 'select',
                            name: 'section',
                            value: location.state?.section,
                            valid: true,
                            touched: false,
                            options: location.state?.classStandard ?  classList.item.find( (cl: any) => cl.id == Number(location.state?.classStandard))?.section : [],
                            label: 'Section',
                            defaultValue: 'Select Section'
                        }
                    }
                ],
                id: 4
            },
            {
                items: [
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
                            type: 'number',
                            name: 'rollNo',
                            value: location.state?.rollNo,
                            valid: true,
                            touched: false,
                            placeholder: 'Enter Roll No',
                            label: 'Roll no'
                        },
                    },
                    {
                        data:
                        {
                            type: 'file',
                            name: 'img',
                            value: location.state?.photo,
                            valid: location.state?.photo ? true: false,
                            touched: false,
                            label: 'Upload Photo'
                        },
                    }
                ],
                id: 5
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
                id: 6
            }
        ]
    })
    const onFieldChange = async (name: string, value: any, rowIndex: number, colIndex: number, data: any) => {
        const updatedState = { ...formData };
        if(name === 'classStandard') {
            updatedState.data = updatedState.data.map( (d: any) => {
                d.items.map( (item: any) => {
                    if(item.data.name === 'section') {
                        const section = classList.item.find( (cl: any) => cl.id == Number(value))?.section;
                        item.data.options = section;
                        item.data.value = '';
                        item.data.valid = false;
                    }
                    return item;
                })
                return d;
            })
        } else if(name === 'section') {
            const query = `orgId=${authState.user?.orgId}&classStandard=${data.classStandard?.value}&section=${value}`;
            const resp: any = await getStudentDetails(query);
            if(resp.success) {
                const data: any = resp.student[resp.student?.length - 1];
                updatedState.data = updatedState.data.map( (d: any) => {
                    d.items.map( (item: any) => {
                        if(item.data.name === 'rollNo') {
                            item.data.value = Number(data.rollNo) + 1;
                        }
                        return item;
                    })
                    return d;
                })
            }
        }
        setFormData(updatedState);
    }

    const save = async (data: any) => {
        let studentDetails = null;
        if(location.state?.editMode) {
            studentDetails = {
                studentId: location.state?.studentId ,
                timeStamp: new Date().getTime(),
                ...data
            }
            const fileFormData = new FormData();
            if(studentDetails.img) {
                delete studentDetails.img;
                fileFormData.append('file', data.img);
                fileFormData.append('data', JSON.stringify(studentDetails));
            }
            const resp: any = await updateStudentDetails(fileFormData)
            if(resp?.success) navigate('/dashboard')

        } else {
            const orgName = authState.user.role === AppEnum.ROLE_ADMIN ? authState.user?.name : await getOrgName(authState?.user?.orgId)
            studentDetails = {
                orgId: authState?.user?.orgId,
                orgName: orgName,
                admissionDate: convertDateToString(new Date()),
                timeStamp: new Date().getTime(),
                studentId: 'ST' + Math.floor(100000 + Math.random() * 900000),
                ...data
            }
            const fileFormData = new FormData();
            if(studentDetails.img) {
                delete studentDetails.img;
                fileFormData.append('file', data.img);
                fileFormData.append('data', JSON.stringify(studentDetails));
            }
            const resp: any = await saveStudentDetails(fileFormData);
            if(resp?.success) navigate('/dashboard')
        }   
    }

    useEffect( () => {
        getOrgName(authState?.user?.orgId)
    }, [])

    return (
        <div className="mx-auto w-full max-w-5xl">
            <MSForm
                text={location.state?.firstName ? 'Update' : 'Save'}
                formData={formData}
                onFormSubmit={save}
                title="Student Details"
                subtitle={location.state?.editMode ? 'Update the enrolled student record.' : 'Register a new student for this organisation.'}
                onFieldChange={onFieldChange}
            />
        </div>
    )
}

export default Student;
