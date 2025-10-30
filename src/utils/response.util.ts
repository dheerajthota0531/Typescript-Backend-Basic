import { Response } from "express";

export type ErrorType = 
  | "BAD_REQUEST" 
  | "UNAUTHORIZED" 
  | "FORBIDDEN" 
  | "NOT_FOUND" 
  | "INTERNAL_SERVER_ERROR";

interface SuccessResponseParams {
  res: Response;
  message: string;
  data?: any;
  statusCode?: number;
}

interface ErrorResponseParams {
  res: Response;
  type: ErrorType;
  message: string;
  details?: any;
}

interface FailedResponseParams {
  res: Response;
  message: string;
  statusCode?: number;
}

const errorStatusMap: Record<ErrorType, number> = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

export const sendSuccessResponse = ({ 
  res, 
  message, 
  data = null, 
  statusCode = 200 
}: SuccessResponseParams): void => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString()
  });
};

export const sendErrorResponse = ({ 
  res, 
  type, 
  message, 
  details 
}: ErrorResponseParams): void => {
  const statusCode = errorStatusMap[type];
  
  res.status(statusCode).json({
    success: false,
    error: {
      type,
      message,
      details,
      timestamp: new Date().toISOString()
    }
  });
};

export const sendFailedResponse = ({ 
  res, 
  message, 
  statusCode = 400 
}: FailedResponseParams): void => {
  res.status(statusCode).json({
    success: false,
    message,
    timestamp: new Date().toISOString()
  });
};