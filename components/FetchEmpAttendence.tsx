
'use client';

import { useState } from "react";

export default function FetchEmployeeAttendence() {
    const [empId, setEmpId] = useState('');
    const [empAttendHistory, setEmpAttendHistory] = useState<Array<Record<string, string>>>([])
    const [activity, setActivity] = useState<Record<string, string>>({type: ''})

    async function fetchEmpAttendenceHandler() {
            try {
                const response = await fetch('/api/attendence/employee-attendence', {
                    method: "POST",
                    body: JSON.stringify({
                        employeeId: empId
                    })
                })
                if (!response.ok) {
                    setActivity({
                        type: 'system-error',
                        message: 'Could not fetch the attend history'
                    })
                }
                const result = await response.json();
                console.log("result", result)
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

            <form action={fetchEmpAttendenceHandler}>
                <input type="text" className="input input-bordered" value={empId} onChange={(e) => setEmpId(e.target.value)} />
                <button className="btn btn-md">Search</button>
            </form>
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
                                    <td>{item.date}</td>
                                    <td>{item.status}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>

            </table>

          
        </section>
    )
}