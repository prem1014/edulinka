import { useState } from 'react';
import MSForm from '../../Shared/Form/Form.component';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import EventService from '../../../Services/event/event.service';

const CreateEvents = () => {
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
                            name: 'eventTitle',
                            placeholder: 'Enter Event Title',
                            value: location.state?.eventTitle,
                            valid: location.state?.eventTitle ? true : false,
                            touched: false,
                            label: 'Event Title',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    },
                    {
                        data: {
                            type: 'textarea',
                            name: 'eventDescription',
                            value: location.state?.eventDescription,
                            valid: true,
                            placeholder: 'Enter Event Description',
                            touched: false,
                            label: 'Event Description'
                        }
                    },
                    {
                        data: {
                            type: 'datetime',
                            name: 'eventDate',
                            value: location.state?.eventDate,
                            valid: location.state?.eventDate ? true : false,
                            touched: false,
                            label: 'Event Date',
                            placeholder: 'Enter Event Date',
                            validation: {
                                required: true,
                                message: ''
                            }
                        }
                    }
                ],
                id: 1
            }
        ]
    })

    const onFieldChange = () => {

    }

    const save = async (data: any) => {
        const payload = {
            ...data,
            orgId: authState?.user?.orgId,
            eventDate: data.eventDate.format('DD-MM-YYYY hh:mm'),
            eventId: 'EV' + Math.floor(100000 + Math.random() * 900000),
            createdBy: authState?.user?.userName
        }
        const resp: any = await EventService.saveEvents(payload);
        if (resp?.success) navigate('/dashboard')
    }

    return (
        <MSForm
            text={location.state?.firstName ? 'Update' : 'Save'}
            formData={formData} onFormSubmit={save}
            title="Create Event" subtitle="Share the next school event with every member of your organisation."
            onFieldChange={onFieldChange}
        />
    )
};

export default CreateEvents
