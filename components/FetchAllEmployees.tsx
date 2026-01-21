'use client';

import { useEffect, useState } from "react";

export default function FetchAllEmployees() {

    const [employeeList, setEmployeeList] = useState<Array<Record<string, string>>>([])
    const [activity, setActivity] = useState<Record<string, string>>({type: '', message: ''})

    const empDeleteHandler = async(id:string) => {
        try {
            const response = await fetch('/api/employee/delete', {
                method: 'POST',
                body: JSON.stringify({
                    id
                })
            })

            if (!response.ok) {
                setActivity({
                    type: 'system-error',
                    message: 'Could not fetch the list of employees'
                })
            }

            const updatedEmployeeList = employeeList.filter(item => item.id != id)
            setEmployeeList(updatedEmployeeList)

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


    useEffect(() => {
        async function fetchEmp() {
            try {
                setActivity({type: 'loading'})
                const response = await fetch('/api/employee/fetch-all')
                setActivity({type: ''})
                if (!response.ok) {
                    setActivity({
                        type: 'system-error',
                        message: 'Could not fetch the list of employees'
                    })
                }
                const result = await response.json();
                setEmployeeList(result.employeeList)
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
        fetchEmp()
    }, [])

    if (activity.type === 'loading') {
        return (
                <p className="p-2 bg-green text-center">Loading</p>
        )
    }
    
    if (activity.type === 'system-error') {
        return (
            <p className="p-3 text-center">{activity.message}</p>
        )
    }

    return (
        <section className="overflow-x-auto">
            <table className="table">
                <thead>
                    <tr>
                        <th>Employee Id</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Deparment</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employeeList.map(item => {
                            return (
                                <tr key={item.id}>
                                    <td>{item.employeeId}</td>
                                    <td>{item.fullName}</td>
                                    <td>{item.email}</td>
                                    <td>{item.department}</td>
                                    <td>
                                        <button onClick={() => empDeleteHandler(item.id)} className="btn btn-sm bg-red-700 text-white">Delete</button>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>

            </table>

          
        </section>
    )
}