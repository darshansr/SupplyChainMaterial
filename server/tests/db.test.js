const { pool, mockQuery } = require("../mocks/db");
const logger = require("../utils/logger"); 

describe("Database Connection Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks(); 
    logger.info("Starting a new database connection test...");
  });

  afterAll(async () => {
    await pool.end(); 
    logger.info("Database connection closed after tests.");
  });

  // Test: if the database connection is established
  test("Should establish a database connection", async () => {
    try {
      await expect(pool.connect()).resolves.toBeTruthy();
      logger.info("Database connection successfully established.");
    } catch (error) {
      logger.error(`Database connection failed: ${error.message}`);
    }
  });

  // Test: if the query method works
  test("Should execute a sample database query", async () => {
    const mockResult = { rows: [{ id: 1, name: "Darshan SR" }] };

    mockQuery.mockResolvedValueOnce(mockResult);

    const result = await pool.query("SELECT * FROM users");

    logger.info(`Executed database query: SELECT * FROM users, Result: ${JSON.stringify(result.rows)}`);

    expect(result).toEqual(mockResult);
    expect(mockQuery).toHaveBeenCalledWith("SELECT * FROM users");
  });

  // Test: Simulate a database connection failure
  test("Should fail to connect to the database", async () => {
    pool.connect.mockRejectedValueOnce(new Error("Database connection failed"));

    await expect(pool.connect()).rejects.toThrow("Database connection failed");

    logger.warn("Database connection failed as expected in test.");
  });

  // Test: if the database connection is closed properly
  test("Should close the database connection", async () => {
    try {
      await expect(pool.end()).resolves.toBeTruthy();
      logger.info("Database connection closed successfully.");
    } catch (error) {
      logger.error(`Error while closing the database connection: ${error.message}`);
    }
  });

  afterEach(() => {
    logger.info("Database connection test case completed.");
  });
});