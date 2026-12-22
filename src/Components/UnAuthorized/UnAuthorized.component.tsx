import React from 'react';

const UnAuthorized = () => {

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0 3.75h.01M10.29 4.116 2.37 17.25A1.5 1.5 0 0 0 3.68 19.5h16.64a1.5 1.5 0 0 0 1.31-2.25L13.71 4.116a1.5 1.5 0 0 0-2.62 0Z" />
                    </svg>
                </span>
                <h4 className="mt-5 text-xl font-bold tracking-tight text-slate-900">You are not authorized to access this page</h4>
                <p className="mt-2 text-sm text-slate-500">Please contact your administrator if you believe this is a mistake.</p>
            </div>
        </div>
    )
}

export default UnAuthorized;
