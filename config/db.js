const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "learning_tracker",
  "postgres",
  "abcd",
  {
    host: "localhost",
    port: 5432,
    dialect: "postgres",
  }
);

module.exports = sequelize;