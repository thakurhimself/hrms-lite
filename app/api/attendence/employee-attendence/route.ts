
import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

import z from "zod";

const schema = z.object({
    employeeId: z.string()
    .trim()
    .min(2, "Unique employee is required"),
})

export async function POST(req: NextRequest) {
    try {
        const {employeeId} = await req.json()
        console.log("backend body data:", employeeId);
        
        // Validation
        const validatedFields = schema.safeParse({
            employeeId
        })
    
        if (!validatedFields.success) {
            return NextResponse.json({
                type: validatedFields.error.issues[0].path,
                message: validatedFields.error.issues[0].message
            }, {status: 400})
        }

        const emp = await prisma.employee.findFirst({
            where: {
                employeeId: validatedFields.data.employeeId
            }
        })

        console.log("emp in emp-attendence",emp)
        if (!emp) {
            return NextResponse.json({message: 'Internal error occurred'}, {status: 404})
        }

        const empAttendHistory = await prisma.attendence.findMany({
            where: {
                empId: emp.id
            }}
        )

        console.log("empAttendHistory", empAttendHistory)

        return NextResponse.json({empAttendHistory}, {status: 200});
        
    } catch (error) {
        let status = 500;
        let message = 'Internal error occurred';
      
        if (typeof error === 'object' && error !== null) {
          if ('status' in error && typeof error.status === 'number') {
            status = error.status;
          }
          if ('message' in error && typeof error.message === 'string') {
            message = error.message;
          }
        }

        return NextResponse.json(
            {
                type: 'error',
                message
            }, 
            {
                status
            }
        )
    }
}