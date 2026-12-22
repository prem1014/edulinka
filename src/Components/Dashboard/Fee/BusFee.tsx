import React from 'react';
import AddStudentFee from './AddFee';

/**
 * Bus fee entry point. The legacy fee-frequency/fee-type options (Bus Fee,
 * Bus Facility) already flow through the shared fee structure data, so the
 * page keeps delegating to the student fee screen.
 */
const BusFee = () => {

    return (
        <AddStudentFee />
    )
}

export default BusFee;
