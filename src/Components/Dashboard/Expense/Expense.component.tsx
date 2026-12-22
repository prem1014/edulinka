import { useState } from 'react';
import MSForm from '../../Shared/Form/Form.component';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { saveExpenseDetails } from '../../../Services/expense/expense.service';

const Expense = () => {
    const location = useLocation();
    const authState = useSelector((state: any) => state.auth);
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        data: [
            {
                items: [
                    {
                        data: {
                            type: 'textarea',
                            name: 'expenseDescription',
                            placeholder: 'Enter Expense Details',
                            value: location.state?.expenseDescription,
                            valid: location.state?.expenseDescription ? true : false,
                            touched: false,
                            label: 'Expense Details',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'number',
                            name: 'amount',
                            value: location.state?.amount,
                            valid: true,
                            placeholder: 'Enter Amount',
                            touched: false,
                            label: 'Amount'
                        }
                    }
                ],
                id: 1
            },
            {
                items: [
                    {
                        data: {
                            type: 'datetime',
                            name: 'date',
                            value: location.state?.date,
                            valid: location.state?.date ? true : false,
                            touched: false,
                            label: 'Date',
                            placeholder: 'Enter Event Date',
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
                            label: 'Upload Expense Bill'
                        },
                    }
                ],
                id: 2
            }
        ]
    })

    const onFieldChange = () => {

    }

    const save = async (data: any) => {
        const payload = {
            ...data,
            orgId: authState?.user?.orgId,
            date: data.date.format('DD-MM-YYYY hh:mm'),
            expenseId: 'EX' + Math.floor(100000 + Math.random() * 900000),
            createdBy: authState?.user?.userName
        }
        const fileFormData = new FormData();
        if (payload.img) {
            delete payload.img;
            fileFormData.append('file', data.img);
            fileFormData.append('data', JSON.stringify(payload));
        }
        const resp: any = await saveExpenseDetails(fileFormData);
        if (resp?.success) navigate('/dashboard')
    }

    return (
        <MSForm
            text={location.state?.firstName ? 'Update' : 'Save'}
            formData={formData} onFormSubmit={save}
            title="Create Expense" subtitle="Record a school expense with its bill so finance reports stay accurate."
            onFieldChange={onFieldChange}
        />
    )
};

export default Expense
