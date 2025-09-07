module.exports = (sequelize, Sequelize) => {
  const Store = sequelize.define(
    "Store",
    {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
          len: [1, 255],
        },
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      address: {
        type: Sequelize.STRING,
        allowNull: true,
        validate: {
          len: [1, 400],
        },
      },
    },
    {
      tableName: "Stores",
    }
  );

  return Store;
};