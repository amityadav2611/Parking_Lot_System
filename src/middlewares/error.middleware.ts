export const errorHandler = (err: any, req: any, res: any, next: any) => {

  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error"
  });

};
