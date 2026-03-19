const { DataTypes } = require('sequelize');
const userModel = require('./web_user');

const sequelize = require('../databaseConnectionSequelize');

const petModel = sequelize.define(
  'pet',
  {
    pet_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    web_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    pet_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: 'pet',
    timestamps: false,
    freezeTableName: true
  }
);
petModel.belongsTo(userModel, { as: 'owner', foreignKey: 'web_user_id' });
userModel.hasMany(petModel, { as: 'pets', foreignKey: 'web_user_id' });
module.exports = petModel;