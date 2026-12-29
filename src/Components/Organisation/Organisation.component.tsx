import React, { useState } from 'react';
import MSForm from '../Shared/Form/Form.component';
import LocationList from '../../data/location.json';
import AppEnum from '../../app-enums/constant.enum';
import { SaveOrg, updateOrgDetails } from '../../Services/org/org.service';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatDate } from '../../Shared/Utils/Utility';
import MSButton from '../Shared/Form-Elements/Button';

// Literal class maps keep Tailwind's scanner able to generate every variant used.
const STATUS_BADGE_CLASSES: Record<string, string> = {
    approved: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    rejected: 'bg-rose-100 text-rose-700'
}

const statusBadgeClass = (status: any) =>
    STATUS_BADGE_CLASSES[String(status || '').toLowerCase()] || 'bg-slate-100 text-slate-700'

const Orgainisation: React.FC<any> = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        data: [
            {
                items: [
                    {
                        data: {
                            type: 'text',
                            name: 'name',
                            value: location.state?.data?.name,
                            valid: false,
                            touched: false,
                            label: 'Name',
                            placeholder: 'Enter School Name',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'text',
                            name: 'email',
                            value: location.state?.data?.email,
                            valid: false,
                            touched: false,
                            label: 'Email',
                            placeholder: 'Enter Valid Email Address',
                            validation: {
                                required: true,
                                email: true,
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
                            type: 'number',
                            name: 'mobile',
                            value: location.state?.data?.mobile,
                            valid: false,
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
                            name: 'state',
                            value: location.state?.data?.state,
                            valid: false,
                            touched: false,
                            label: 'Select State',
                            options: LocationList.state
                        }
                    }
                ],
                id: 2
            },
            {
                items: [
                    {
                        data: {
                            type: 'select',
                            name: 'city',
                            value: location.state?.data?.city,
                            valid: false,
                            touched: false,
                            label: 'Select City'
                        }
                    },
                    {
                        data: {
                            type: 'textarea',
                            name: 'address',
                            value: location.state?.data?.address,
                            valid: true,
                            touched: false,
                            label: 'Current Address',
                            placeholder: 'Enter Current Address'
                        }
                    }
                ],
                id: 3
            }
        ]
    });

    const save = async (data: any) => {
        const organisation = {
            ...data,
            orgId: 'SC' + Math.floor(100000 + Math.random() * 900000),
            registrationDate: new Date(),
            timeStamp: new Date().getTime(),
            status: AppEnum.PENDING,
            active: false,
            activeFrom: 0,
            service: 'free',
            role: AppEnum.ROLE_ADMIN
        }
        SaveOrg(organisation);
    }

    const onFieldChange = (name: string, value: any, rowIndex: number, colIndex: number) => {
        const updatedState = { ...formData };
        if(name === 'state') {
            updatedState.data = updatedState.data.map( (d: any) => {
                d.items.map( (item: any) => {
                    if(item.data.name === 'city') {
                        const district = LocationList.district.filter( (st: any) => st.stateId === value);
                        item.data.options = district;
                    }
                    return item;
                })
                return d;
            })
        }
        setFormData(updatedState);
    }

    const approveReject = async (approved: boolean) => {
        const resp: any = await updateOrgDetails(
            {
                ...location.state?.data,
                status: approved ? 'Approved': 'Rejected',
                active: approved,
                activeFrom: approved ? new Date().getTime() : 0
            }
        );
        if(resp.success) navigate('/dashboard/org-list')
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    { location.state?.editMode ? 'Update Organisation Info' : 'Free School Registration' }
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    { location.state?.editMode ? 'Review the registration and approve or reject the organisation.' : 'Register your school to start using EduLinka for free.' }
                </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <MSForm
                        formData={formData}
                        onFormSubmit={save}
                        onFieldChange={onFieldChange}
                        hidden={location.state?.editMode}
                    />
                </div>
                <div className="lg:col-span-1">
                    {
                        location.state?.editMode &&
                      
<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

    {/* Card Header */}
    <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-3">
            <div>
                <h3 className="text-base font-bold text-slate-900">
                    Registration Overview
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                    School registration information
                </p>
            </div>

            <span
                className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ${statusBadgeClass(location.state?.data?.status)}`}
            >
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                {location.state?.data?.status}
            </span>
        </div>
    </div>

    {/* Registration Information */}
    <div className="px-5 py-3 sm:px-6">
        <dl className="divide-y divide-slate-100">

            <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-500">
                    Registration Date
                </dt>
                <dd className="text-sm font-semibold text-slate-800">
                    {formatDate('DD-MM-YY', location.state?.data?.registrationDate)}
                </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-500">
                    Account Status
                </dt>
                <dd className={`text-sm font-semibold ${location.state?.data?.active ? 'text-emerald-600' : 'text-slate-500'}`}>
                    {location.state?.data?.active ? 'Active' : 'Inactive'}
                </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-500">
                    Subscription
                </dt>
                <dd className="text-sm font-semibold capitalize text-slate-800">
                    {location.state?.data?.service}
                </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-500">
                    Active From
                </dt>
                <dd className="text-right text-sm font-semibold text-slate-800">
                    {location.state?.data?.activeFrom
                        ? formatDate('DD-MM-YY', location.state?.data?.activeFrom)
                        : 'Not Yet Active'}
                </dd>
            </div>

        </dl>
    </div>

    {/* Approval Actions */}
    <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Registration Actions
        </p>

        <div className="flex flex-row gap-3">
            <div className="min-w-0 flex-1">
                <MSButton
                    text="Approve"
                    disabled={location.state?.data?.status === 'Approved'}
                    onClick={() => approveReject(true)}
                    className="btn-success w-full"
                />
            </div>

            <div className="min-w-0 flex-1">
                <MSButton
                    text="Reject"
                    disabled={location.state?.data?.status === 'Rejected'}
                    onClick={() => approveReject(false)}
                    className="btn-danger w-full"
                />
            </div>
        </div>
    </div>

</div>

                    }
                </div>
            </div>
        </div>
    )
}

export default Orgainisation;
