const { Users } = require('../models');

module.exports = {
  up: async (queryInterface) => {
    await Users.bulkCreate([
      { name: 'Admin', email: 'admin@example.com', password: 'adminpass', role: 'admin' },
      { name: 'User', email: 'user@example.com', password: 'userpass', role: 'user' }
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('Users', null, {});
  }
};