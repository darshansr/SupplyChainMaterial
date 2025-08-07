const logger = require("./logger");

/**
 * Generic error handler for Express.js applications.
 * 
 * @function handleError
 * @param {Error} err - The error object to be handled.
 * @param {Response} res - The Express.js response object.
 * @param {number} [statusCode=500] - The HTTP status code to be sent in the response.
 * @param {string} [customMessage="An error occurred"] - A custom error message.
 * 
 * @returns {void} This function does not return anything.
 */
const handleError = (err, res, statusCode = 500, customMessage = "An error occurred") => {
  const errorMessages = err.errors ? err.errors.map((error) => error.message) : [err.message];
  logger.error(`${customMessage}: ${JSON.stringify(errorMessages)}`);
  res.status(statusCode).json({ error: errorMessages });
};

module.exports = handleError;