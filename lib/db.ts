import 'dotenv/config'


import { PrismaClient } from '../generated/prisma/client'

const globalForPrisma = global as unknown as { prisma?: PrismaClient }

// Use existing client in development to avoid multiple connections
export const prisma = globalForPrisma.prisma ?? new PrismaClient()

// In development, store Prisma instance globally to avoid unnecessary new instances
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}