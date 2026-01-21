
'use client';

import { useState } from "react";

export default function FetchEmployeeAttendence() {
    const [empId, setEmpId] = useState('');
    const [empAttendHistory, setEmpAttendHistory] = useState<Array<Record<string, string>>>([])
    const [activity, setActivity] = useState<Record<string, string>>({type: ''})

    async function fetchEmpAttendenceHandler() {
            try {
                setActivity({type: 'loading'})
                const response = await fetch('/api/attendence/employee-attendence', {
                    method: "POST",
                    body: JSON.stringify({
                        employeeId: empId
                    })
                })
                setActivity({type: ''})
                if (!response.ok) {
                    setActivity({
                        type: 'system-error',
                        message: 'Could not fetch the attend history'
                    })
                }
                const result = await response.json();
                setEmpAttendHistory(result.empAttendHistory)
            } catch (error) {
                    let message = 'Internal error occurred';
        
                    if (typeof error === 'object' && error !== null) {
                        if ('message' in error && typeof error.message === 'string') {
                            message = error.message;
                        }
                    }
                    setActivity({type: 'system-error', message})
            }
            
    }


    if (activity.type === 'loading') {
        return (
            <section>
                <p>Loading</p>
            </section>
        )
    }
    
    if (activity.type === 'system-error') {
        return (
            <p className="p-3 text-center">{activity.message}</p>
        )
    }

    return (
        <section className="overflow-x-auto">

            <form action={fetchEmpAttendenceHandler} className="w-full my-2 mx-auto flex items-center gap-4">
                <input type="text" className="input outline-none" value={empId} onChange={(e) => setEmpId(e.target.value)} />
                <button className="btn bg-blue-500 text-white">Search</button>
            </form>
            {
                empAttendHistory.length > 0
                ?
                <table className="table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            empAttendHistory.map(item => {
                                return (
                                    <tr key={item.id}>
                                        <td>{new Date(item.date).toLocaleDateString()}</td>
                                        <td>{item.status}</td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>

                </table>
                :
                <p className="text-center font-semibold mt-5">No record</p>
            }


          
        </section>
    )
}