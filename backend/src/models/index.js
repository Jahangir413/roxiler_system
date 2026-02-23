const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./user")(sequelize, DataTypes);
db.Store = require("./store")(sequelize, DataTypes);
db.Rating = require("./rating")(sequelize, DataTypes);

// Relations
db.User.hasMany(db.Rating);
db.Rating.belongsTo(db.User);

db.Store.hasMany(db.Rating);
db.Rating.belongsTo(db.Store);

db.User.hasMany(db.Store, { foreignKey: "ownerId" });
db.Store.belongsTo(db.User, { foreignKey: "ownerId" });

module.exports = db;