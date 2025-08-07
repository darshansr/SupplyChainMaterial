const express = require("express");
const Material = require("../models/material.model");
const logger = require("../utils/logger"); 
const handleError = require("../utils/handleError"); 
const { validate: isUUID } = require("uuid"); 
const router = express.Router();

// Create a new material
router.post("/", async (req, res) => {
  try {
    const { name, description, quantity, location } = req.body;

    // Validate input (extra layer before Sequelize validation)
    if (!name || !description || quantity === undefined || !location) {
      const errorMessages = [];
      if (!name) errorMessages.push("Name is required");
      if (!description) errorMessages.push("Description is required");
      if (quantity === undefined) errorMessages.push("Quantity is required");
      if (!location) errorMessages.push("Location is required");

      logger.error(`Validation error: ${JSON.stringify(errorMessages)}`);
      return res.status(400).json({ error: errorMessages });
    }

    const material = await Material.create({ name, description, quantity, location });
    logger.info(`Material created: ${JSON.stringify(material)}`);
    res.status(201).json(material);
  } catch (err) {
    // Check if the error is a Sequelize validation error
    if (err.name === "SequelizeValidationError") {
      const errorMessages = err.errors.map((error) => error.message);
      logger.error(`Validation error during material creation: ${JSON.stringify(errorMessages)}`);
      return res.status(400).json({ error: errorMessages });
    }

    // Handle other errors
    handleError(err, res, 500, "Unexpected error during material creation");
  }
});

// Get all materials with pagination
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: materials } = await Material.findAndCountAll({
      limit,
      offset
    });

    logger.info(`Fetched materials - Page: ${page}, Limit: ${limit}`);
    res.status(200).json({
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      materials
    });
  } catch (err) {
    handleError(err, res, 500, "Error fetching materials");
  }
});

// Get a specific material by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format (UUID check)
    if (!isUUID(id)) {
      logger.warn(`Invalid ID format: ${id}`);
      return res.status(400).json({ error: "Invalid ID format" });
    }

    const material = await Material.findByPk(id);
    if (!material) {
      logger.warn(`Material not found: ID ${id}`);
      return res.status(404).json({ message: "Material not found" });
    }

    logger.info(`Fetched material: ${JSON.stringify(material)}`);
    res.status(200).json(material);
  } catch (err) {
    handleError(err, res, 500, "Error fetching material");
  }
});

// Update a material by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedMaterial = await Material.update(req.body, { where: { id: req.params.id }, returning: true });
    if (!updatedMaterial[0]) {
      logger.warn(`Material not found for update: ID ${req.params.id}`);
      return res.status(404).json({ message: "Material not found" });
    }
    logger.info(`Material updated: ID ${req.params.id} - ${JSON.stringify(updatedMaterial[1][0])}`);
    res.status(200).json(updatedMaterial[1][0]);
  } catch (err) {
    handleError(err, res, 500, "Error updating material");
  }
});

// Delete a material by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedMaterial = await Material.destroy({ where: { id: req.params.id } });
    if (!deletedMaterial) {
      logger.warn(`Material not found for deletion: ID ${req.params.id}`);
      return res.status(404).json({ message: "Material not found" });
    }
    logger.info(`Material deleted: ID ${req.params.id}`);
    res.status(200).json({ message: "Material deleted successfully" });
  } catch (err) {
    handleError(err, res, 500, "Error deleting material");
  }
});

module.exports = router;