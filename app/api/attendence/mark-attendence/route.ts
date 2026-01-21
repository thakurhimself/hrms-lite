export const runtime = "nodejs";


import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

import z from "zod";

const schema = z.object({
    employeeId: z.string()
    .trim()
    .min(2, "Unique employee is required"),
    date: z.string().min(1, "Date is required"),
    status: z.string().trim().min(1, "Status is required")
})

export async function POST(req: NextRequest) {
    try {
        const {employeeId, date, status} = await req.json()

        // Validation
        const validatedFields = schema.safeParse({
            employeeId, date, status
        })
    
        if (!validatedFields.success) {
            return NextResponse.json({
                type: validatedFields.error.issues[0].path,
                message: validatedFields.error.issues[0].message
            }, {status: 400})
        }

        const emp = await prisma.employee.findFirst({
            where: {
                employeeId: employeeId
            }
        })

        if (!emp) {
            return NextResponse.json({message: 'Employee not found'}, {status: 404})
        }

        const markStatus = await prisma.attendence.create({
            data: {
                date,
                status,
                empId: emp?.id
            }}
        )

        if (!markStatus) {
            return NextResponse.json({message: 'Attendence is already marked'}, {status: 400})
        }

        return NextResponse.json({data: "Attendence is marked"}, {status: 201});
        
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