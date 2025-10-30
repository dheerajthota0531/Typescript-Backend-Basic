import { Request } from "express";
import { AuthRequest } from "../types/express";

export const getLoggedInUser = (req: Request) => {
  const authReq = req as AuthRequest;
  
  if (!authReq.user) {
    throw new Error("User not authenticated");
  }
  
  return authReq.user;
};

export const validateObjectId = (id: string): boolean => {
  const objectIdRegex = /^[0-9a-fA-F]{24}$/;
  return objectIdRegex.test(id);
};

export const sanitizeData = (data: any): any => {
  if (typeof data === 'string') {
    return data.trim();
  }
  if (Array.isArray(data)) {
    return data.map(item => sanitizeData(item));
  }
  if (typeof data === 'object' && data !== null) {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(data)) {
      sanitized[key] = sanitizeData(value);
    }
    return sanitized;
  }
  return data;
};