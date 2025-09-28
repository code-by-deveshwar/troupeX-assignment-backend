export const requestLogger = (req, res, next) => {
  const method = req.method;
  const url = req.originalUrl;

  // For GET requests, log query instead of body
  if (method === "GET") {
    console.log(`➡️ [${method}] ${url} | Query:`, req.query);
  } else {
    console.log(`➡️ [${method}] ${url} | Body:`, req.body);
  }

  next();
};
