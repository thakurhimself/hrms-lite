'use client';

import { ChangeEvent, useState } from "react";

export default function AddEmployee() {
    const [empData, setEmpData] = useState<Record<string, string>>({
        employeeId: '',
        fullName: '',
        email: '',
        department: ''
    })

    const [activity, setActivity] = useState<Record<string, string>>({type: ''})

    const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setEmpData(prev => {
            return {
                ...prev,
                [name]: value
            }
        })
    }

    const addEmployeeHandler = async() => {
        try {
            const {employeeId, fullName, email, department} = empData;
            setActivity({type: 'loading'})
            const response = await fetch('/api/employee/add', {
                method: 'POST',
                body: JSON.stringify({
                    employeeId, fullName, email, department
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
                <h1 className="text-xl text-center my-5 font-bold text-gray-700 dark:text-gray-200">
                    Add Employee
                </h1>
                <p className="text-center p-2 bg-green-200 my-5">Employee is added successfully</p>
                <button onClick={() => setActivity({type: ''})} className="btn btn-md block mx-auto bg-blue-500 text-white">Add another</button>
            </section>
        )
    }

    return (
            <form action={addEmployeeHandler}
            className="w-full md:w-3/4 lg:w-1/2 mx-auto p-5 md:p-2"
            >
                <h1 className="text-xl text-center my-5 font-bold text-gray-700 dark:text-gray-200">
                    Add Employee
                </h1>

                <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Employee Id
                    </span>
                    <br/>
                    <input type="text" name="employeeId" 
                    value={empData.employeeId} onChange={changeHandler}
                    placeholder="Full name" 
                    className={`input input-bordered w-full`} 
                    />
                </label>

                <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Full Name
                    </span>
                    <br/>
                    <input type="text" name="fullName" 
                    value={empData.fullName} onChange={changeHandler}
                    placeholder="Full name" 
                    className={`input input-bordered w-full`} 
                    />
                </label>
                   <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Email
                    </span>
                    <br/>
                    <input type="text" name="email" 
                    value={empData.email} onChange={changeHandler}
                    placeholder="Email" 
                    className={`input input-bordered w-full`} 
                    />
                </label>

                   <label className="block mb-4">
                    <span className="text-lg capitalize">
                        Department
                    </span>
                    <br/>
                    <input type="text" name="department" 
                    value={empData.department} onChange={changeHandler}
                    placeholder="Department" 
                    className={`input input-bordered w-full`} 
                    />
                </label>

                {
                    activity.type.includes('error')
                    &&
                    <p className="text-center my-5 bg-red-200 p-2">* {activity?.message}</p>
                }

                <button disabled={activity.type === 'loading'} className="btn btm-md block mx-auto bg-blue-800 text-white">
                    {
                        activity.type === 'loading' ?
                        'Submitting'
                        :
                        'Add Employee'
                    }
                </button>
            </form>
    )
}