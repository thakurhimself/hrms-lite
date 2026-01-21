'use client';

import { useState, ChangeEvent } from "react";

export default function MarkAttendence() {
    const [attenDetails, setAttendDetails] = useState<Record<string,string>>({
        employeeId: '',
        date: '',
        status: ''
    })

    const [activity, setActivity] = useState<Record<string, string>>({type: ''})

    const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
            const {name, value} = e.target;
            setAttendDetails(prev => {
                return {
                    ...prev,
                    [name]: value
                }
            })
    }


    const markAttendenceHandler = async() => {
        try {
            const {employeeId, date, status} = attenDetails;
            setActivity({type: 'loading'})
            const response = await fetch('/api/attendence/mark-attendence', {
                method: 'POST',
                body: JSON.stringify({
                    employeeId, date: new Date(date).toISOString(), status
                })
            })
            setActivity({type: ''})
            const result = await response.json();
            
            if (!response.ok) {
                setActivity({type: 'error', message: result.message})
            }

            setActivity({type: 'success'})

        } catch (error) {
            let message = 'Internal error occurred';
        
            if (typeof error === 'object' && error !== null) {
                if ('message' in error && typeof error.message === 'string') {
                    message = error.message;
                }
            }
            setActivity({type: 'system', message})
        }
    }

    if (activity.type === 'success') {
        return (
            <section 
            className="w-full md:w-3/4 lg:w-1/2 mx-auto p-5 md:p-2"
            >
                <p className="text-center p-2 bg-green-200 my-5">Attendence is successfully marked for the employee</p>
                <button onClick={() => setActivity({type: ''})} className="btn btn-md block mx-auto bg-blue-500 text-white">Mark another</button>
            </section>
        )
    }

    return (
            <form
            action={markAttendenceHandler}
            className="w-full md:w-3/4 lg:w-1/2 mx-auto p-5 md:p-2"
            >
                <h1 className="text-xl text-center my-5 font-bold text-gray-700 dark:text-gray-200">
                    Mark Attendence
                </h1>
                <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Employee Id
                    </span>
                    <br/>
                    <input type="text" name="employeeId" 
                    value={attenDetails.employeeId} onChange={changeHandler}
                    placeholder="Full name" 
                    className={`input input-bordered w-full`} 
                    />
                </label>
                <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Date
                    </span>
                    <br/>
                    <input type="date" name="date" 
                    value={attenDetails.date} onChange={changeHandler}
                    className={`input input-bordered w-full`} 
                    />
                </label>
                <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Status
                    </span>
                    <br/>
                    <input type="text" name="status" 
                    value={attenDetails.status} onChange={changeHandler}
                    placeholder="Status" 
                    className={`input input-bordered w-full`} 
                    />
                </label>


                 {
                    activity.type.includes('error')
                    &&
                    <p className="text-center my-5 bg-red-200 p-2">* {activity?.message}</p>
                }

                <button disabled={activity.type === 'loading' ? true : false} className="btn btm-md block mx-auto bg-blue-800 text-white">
                    {
                        activity.type === 'loading' ?
                        'Submitting'
                        :
                        'Mark Attendence'
                    }
                </button>
            </form>
    )
}