export const runtime = "nodejs";



import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
    try {
        const {id} = await req.json()

        const delStatus = await prisma.employee.delete({where: {id}})
        if (!delStatus) {
          return NextResponse.json({message: "Internal error occurred"}, {status: 500});
        }

        return NextResponse.json({message: "Employee successfully deleted"}, {status: 200});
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