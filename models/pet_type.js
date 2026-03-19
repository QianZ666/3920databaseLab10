const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../databaseConnectionSequelize');

const petTypeModel = sequelize.define(
  'pet_type',
  {
    pet_type_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }
  },
  {
    tableName: 'pet_type',
    timestamps: false,
    freezeTableName: true
  }
);

module.exports = petTypeModel;