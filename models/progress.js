const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Progress = sequelize.define("Progress", {
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    studyTime: {
        type: DataTypes.STRING,
        allowNull: false
    },

    topics: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    workDone: {
        type: DataTypes.TEXT
    },

    problems: {
        type: DataTypes.TEXT
    },

    tomorrow: {
        type: DataTypes.TEXT
    },

    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Progress;