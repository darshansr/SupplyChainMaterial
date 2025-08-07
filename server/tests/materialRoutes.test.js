const request = require("supertest");
const express = require("express");
const bodyParser = require("body-parser");
const materialRoutes = require("../routes/materialRoutes");
const Material = require("../models/material.model");

// Mock sequelize model
jest.mock("../models/material.model");

// Suppress logger output in tests
jest.mock("../utils/logger", () => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}));

const app = express();
app.use(bodyParser.json());
app.use("/materials", materialRoutes);

describe("Material API Tests (Including failure cases)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  //Test: Database error when creating a material
  it("should return 500 if there is a database error during material creation", async () => {
    Material.create.mockRejectedValue(new Error("Database error"));

    const res = await request(app).post("/materials").send({
      name: "Material B",
      description: "This is a description for Material B",
      quantity: 200,
      location: "Rotterdam"
    });

    expect(res.statusCode).toEqual(500);
    expect(res.body.error).toContain("Database error");
  });

  //  Test: Creating material with invalid quantity (negative value)
  it("should return 400 if quantity is negative", async () => {
    // Simulate a Sequelize validation error for quantity
    Material.create.mockRejectedValue({
      name: "SequelizeValidationError",
      errors: [{ message: "Quantity must be a positive number" }],
    });

    const res = await request(app).post("/materials").send({
      name: "Material B",
      description: "This is a description for Material B",
      quantity: -5,
      location: "Rotterdam"
    });

    expect(res.statusCode).toEqual(400); 
    expect(res.body.error).toContain("Quantity must be a positive number");
  });

  // Test: Fetching all materials when database error occurs
  it("should return 500 if there is a database error when fetching materials", async () => {
    Material.findAndCountAll.mockRejectedValue(
      new Error("Database fetch error")
    );

    const res = await request(app).get("/materials");

    expect(res.statusCode).toEqual(500);
    expect(res.body.error).toContain("Database fetch error");
  });

  // Test: Updating a material when database fails
  it("should return 500 if there is a database error when updating a material", async () => {
    Material.update.mockRejectedValue(new Error("Database update error"));

    const res = await request(app).put("/materials/1").send({
      name: "Material B",
      description: "This is a description for Material B",
      quantity: 200,
      location: "Rotterdam"
    });

    expect(res.statusCode).toEqual(500);
    expect(res.body.error).toContain("Database update error");
  });

  //  Test: Deleting a material when database error occurs
  it("should return 500 if there is a database error when deleting a material", async () => {
    Material.destroy.mockRejectedValue(new Error("Database delete error"));

    const res = await request(app).delete("/materials/1");

    expect(res.statusCode).toEqual(500);
    expect(res.body.error).toContain("Database delete error");
  });

  //  Test: Sending an invalid ID format (non-UUID)
  it("should return 400 if the material ID format is invalid", async () => {
    const res = await request(app).get("/materials/invalid-id");

    expect(res.statusCode).toEqual(400); 
    expect(res.body.error).toContain("Invalid ID format");
  });

  //  Test: Deleting a material that does not exist
  it("should return 404 if trying to delete a non-existent material", async () => {
    Material.destroy.mockResolvedValue(0); 

    const res = await request(app).delete("/materials/999");

    expect(res.statusCode).toEqual(404);
    expect(res.body.message).toBe("Material not found");
  });
});
