module.exports = (sequelize, Sequelize) => {
  const Rating = sequelize.define(
    "Rating",
    {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      rating: {
        type: Sequelize.INTEGER,
        allowNull: false,
        validate: {
          min: 1,
          max: 5,
        },
      },
    },
    {
      tableName: "Ratings",
    }
  );

  return Rating;
};