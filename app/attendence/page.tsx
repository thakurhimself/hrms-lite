'use client'

import FetchEmployeeAttendence from "@/components/FetchEmpAttendence"
import MarkAttendence from "@/components/MarkAttendence"
import { useState } from "react"

export default function AttendencePage() {
    const [uiToggle, setUiToggle] = useState<'mark' | 'attendence-history'>('mark')
    return (
        <section>
            <section 
            className="py-5 w-full md:w-2/3  mx-auto flex flex-items gap-10 border-b-[#ddd] border-b-1"
            >
                <button 
                className="btn btn-md"
                onClick={() => setUiToggle('mark')}
                >
                    Mark Attendence
                </button>

                <button 
                className="btn btn-md"
                onClick={() => setUiToggle('attendence-history')}
                >
                    Employee Attendence
                </button>
            </section>
            <section 
            className="py-5 w-full md:w-2/3  mx-auto"
            >
                {
                    uiToggle === 'mark' ?
                    <MarkAttendence />
                    :
                   <FetchEmployeeAttendence />
                }
            </section>
        </section>
    )
}