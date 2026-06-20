import arcjet, { shield, detectBot, fixedWindow } from "@arcjet/next"
import { prisma } from "./db"

export const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [
    shield({ mode: "LIVE" }),
    detectBot({ 
      mode: "LIVE", 
      allow: ["CATEGORY:SEARCH_ENGINE"] 
    }),
    fixedWindow({ 
      mode: "LIVE", 
      window: "1m", 
      max: 60 
    }),
  ],
})

export async function logAudit({
  userId,
  action,
  resource,
  ipAddress,
  userAgent,
  metadata,
}: {
  userId?: string
  action: string
  resource: string
  ipAddress?: string
  userAgent?: string
  metadata?: any
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        resource,
        ipAddress,
        userAgent,
        metadata: metadata ? JSON.parse(JSON.stringify(metadata)) : null,
      },
    })
  } catch (error) {
    console.error("Failed to log audit:", error)
  }
}
