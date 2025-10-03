const requestLogger = (res, req, next) => {
  const timestamp = new Date().now();
  const method = req.method;
  const url = req.url;
  const userAgent = req.get("User-Agent");

  console.log(`${timestamp} ${method} ${url} ${userAgent}`);
  next();
};
