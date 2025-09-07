const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    port: process.env.DB_PORT,
    define: {
      freezeTableName: true,
    },
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("../models/user.model")(sequelize, Sequelize);
db.Store = require("../models/store.model")(sequelize, Sequelize);
db.Rating = require("../models/rating.model")(sequelize, Sequelize);

// Associations
db.User.hasMany(db.Store, {
  foreignKey: "ownerId",
  as: "stores",
  onDelete: "SET NULL",
});
db.Store.belongsTo(db.User, {
  foreignKey: "ownerId",
  as: "owner",
});

db.User.hasMany(db.Rating, {
  foreignKey: "userId",
  as: "ratings",
  onDelete: "SET NULL",
});
db.Rating.belongsTo(db.User, {
  foreignKey: "userId",
  as: "User",
});

db.Store.hasMany(db.Rating, {
  foreignKey: "storeId",
  as: "ratings",
  onDelete: "SET NULL",
});
db.Rating.belongsTo(db.Store, {
  foreignKey: "storeId",
  as: "Store",
});

module.exports = db;