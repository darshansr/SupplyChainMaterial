const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

/**
 * Material model definition.
 * 
 * @typedef {Object} Material
 * @property {UUID} id - Unique identifier for the material, generated automatically.
 * @property {string} name - Name of the material, must be unique and not empty.
 * @property {string} description - Description of the material, must not be empty.
 * @property {number} quantity - Quantity of the material, must be a positive integer.
 * @property {string} location - Location of the material, must not be empty.
 * 
 * @property {Date} createdAt - Timestamp indicating when the material was created.
 * @property {Date} updatedAt - Timestamp indicating when the material was last updated.
 * 
 * @property {Object} indexes - Indexes for the model.
 * @property {Object[]} indexes.unique - Unique index on the name field.
 * @property {Object[]} indexes.fields - Index on the location field.
 */
const Material = sequelize.define(
  "material",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true, 
       validate: {
      notEmpty: { msg: "Name is required" },
    },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
       validate: {
      notEmpty: { msg: "Description is required" },
    },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
     validate: {
      isInt: { msg: "Quantity must be an integer" },
      min: {
        args: [0], // Ensures the quantity cannot be negative
        msg: "Quantity must be a positive number",
      },
    },
    },
    location: {
      type: DataTypes.STRING(100),
      allowNull: false,
 validate: {
      notEmpty: { msg: "Location is required" },
    },
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["name"], 
      },
      {
        fields: ["location"], 
      },
    ],
  }
);


module.exports = Material;