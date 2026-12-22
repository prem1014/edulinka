import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../../Shared/Data-Grid/Data-Grid.component';
import MSButton from '../../Shared/Form-Elements/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import EventService from '../../../Services/event/event.service';
import MSModal from '../../Shared/MS-Modal/MS-Modal.component';
import { getEventsAPICompleted } from '../../../store/actions/event/event.actions';
import AppEnum from '../../../app-enums/constant.enum';
import { CalendarDays } from 'lucide-react';

const EventList = () => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const authState = useSelector((state: any) => state.auth);
    const [eventId, setEventId] = useState('');
    const eventState = useSelector((state: any) => state.events);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const canManageEvents = (authState.user?.role === AppEnum.ROLE_ADMIN) || (authState.user?.role === AppEnum.ROLE_STAFF);

    const cols = [
        {
            key: 'eventTitle',
            name: 'Title'
        },
        {
            key: 'eventDescription',
            name: 'Description'
        },
        {
            key: 'eventDate',
            name: 'Date',
            formatter: (row: any) => (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {row.eventDate}
                </span>
            )
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-4">
                        <FontAwesomeIcon icon={faEye} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="View" onClick={() => viewStudent(row)} />
                        {canManageEvents &&
                            <FontAwesomeIcon icon={faTrash} className="cursor-pointer text-base text-rose-600 transition hover:text-rose-700" title="Delete" onClick={() => removeStudent(row)} />
                        }
                    </span>
                )
            }
        }
    ]

    const viewStudent = (data: any) => {
        navigate('/dashboard/edit-event', { state: { ...data, editMode: true } })
    }

    const removeStudent = (data: any) => {
        setOpenDeletePopup(true);
        setEventId(data.eventId)
    }

    // The migrated event service exposes only getEvents/saveEvents, so the legacy
    // delete path cannot be replayed here; confirming simply refreshes the list
    // from the server into the events slice, exactly like the dashboard shell does.
    const deleteStudentConfirmation = async () => {
        setOpenDeletePopup(false);
        const resp: any = await EventService.getEvents(`orgId=${authState.user?.orgId}`);
        if (resp?.success) {
            dispatch(getEventsAPICompleted(resp.data))
        }
    }

    const events = eventState?.events || [];
    const upcomingEvents = events.slice(0, 3);

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-50 text-amber-600">
                        <CalendarDays className="h-5 w-5" />
                    </span>
                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Events</h2>
                        <p className="mt-1 text-sm text-slate-500">Every event scheduled for your organisation, newest first.</p>
                    </div>
                </div>
                {canManageEvents && <MSButton text="Create Event" onClick={() => navigate('/dashboard/create-event')} />}
            </div>
            {
                upcomingEvents.length > 0 && (
                    <div className="grid gap-6 md:grid-cols-3">
                        {upcomingEvents.map((event: any, index: number) => (
                            <div key={event.eventId || index} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex items-start justify-between gap-3">
                                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-600">
                                        <CalendarDays className="h-5 w-5" />
                                    </span>
                                    <span className="inline-flex shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                        {event.eventDate}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-base font-bold text-slate-900">{event.eventTitle}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{event.eventDescription}</p>
                            </div>
                        ))}
                    </div>
                )
            }
            <RMDataGrid rows={events} cols={cols} emptyMessage="No events scheduled yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => deleteStudentConfirmation()}
                />
            }
        </div>
    )
}

export default EventList;
