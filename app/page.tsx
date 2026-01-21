'use client'

import AddEmployee from "@/components/AddEmployee";
import FetchAllEmployees from "@/components/FetchAllEmployees";
import { useState } from "react";

export default function Home() {
  const [displayToggle, setDiplayToggle] = useState<'add' | 'list'>('add')
  return (
    <div >
        <section 
        className="py-5 w-full md:w-2/3  mx-auto flex flex-items gap-10 border-b-[#ddd] border-b-1"
        >
          <button onClick={() => setDiplayToggle('add')} className="btn btn-md">Add Employee</button>
          <button onClick={() => setDiplayToggle('list')} className="btn btn-md">List of Employees</button>
        </section>

        <section
        className="w-full md:w-2/3 mx-auto"
        >
          {
            displayToggle === 'list' ?
            <FetchAllEmployees />
            :
            <AddEmployee />
          }
        </section>
       
    </div>
  );
}
