'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Roles', [
      { name: 'ADMIN', createdAt: new Date(), updatedAt: new Date() },
      { name: 'USER', createdAt: new Date(), updatedAt: new Date() }
    ]);

    const roles = await queryInterface.sequelize.query(
      `SELECT id from Roles WHERE name = 'ADMIN';`
    );

    const adminRoleId = roles[0][0].id;
    const hashedPassword = await bcrypt.hash('admin123', 10);

    return queryInterface.bulkInsert('Users', [
      {
        username: 'admin',
        email: 'admin@example.com',
        password: hashedPassword,
        roleId: adminRoleId,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Users', null, {});
    await queryInterface.bulkDelete('Roles', null, {});
  }
};
