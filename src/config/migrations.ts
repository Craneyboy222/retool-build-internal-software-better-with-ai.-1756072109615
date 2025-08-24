const { Sequelize } = require('sequelize');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.createTable('Users', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      name: Sequelize.STRING,
      email: Sequelize.STRING,
      password: Sequelize.STRING,
      role: Sequelize.STRING
    });
    // Add other tables in similar fashion
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('Users');
    // Drop other tables in similar fashion
  }
};