export const runtime = "nodejs";

import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const employeeList = await prisma.employee.findMany({})
        return NextResponse.json({employeeList}, {status: 200});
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
                type: 'system',
                message
            }, 
            {
                status
            }
        )
    }
}