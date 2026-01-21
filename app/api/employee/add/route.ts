import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

import z from "zod";

const schema = z.object({
    employeeId: z.string()
    .trim()
    .min(2, "Unique employee is required"),

    fullName: z.string()
    .trim()
    .min(2, "Full name is required")
    .regex(/[a-zA-Z]+/i, "Father's name is required")
    .transform((value) => value.replace(/\s+/gi, ' ').toLowerCase()),

    email: z.email()
    .trim()
    .min(2, "Email is required"),

    department: z.string()
    .trim()
    .min(2, "Department is required")
    .transform((value) => value.replace(/\s+/gi, ' ').toLowerCase()),
})

export async function POST(req: NextRequest) {
    try {
        const {employeeId, fullName, email, department} = await req.json()
        console.log("backend body data:", employeeId, fullName, email, department);
        
        // Validation
        const validatedFields = schema.safeParse({
            employeeId, fullName, email, department
        })
    
        if (!validatedFields.success) {
            console.log("validatedFields", validatedFields.error.issues)
            return NextResponse.json({
                type: validatedFields.error.issues[0].path,
                message: validatedFields.error.issues[0].message
            }, {status: 400})
        }

        await prisma.employee.create({data: {
            employeeId,
            fullName,
            email,
            department
        }})

        return NextResponse.json({data: "Hello from get request"}, {status: 201});
        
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