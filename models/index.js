const sequelize = require('../config/db');
const User = require('./user');
const Book = require('./book');

// Relación (si deseas más adelante):
// Un usuario (admin) puede agregar varios libros
User.hasMany(Book, { foreignKey: 'userId' });
Book.belongsTo(User, { foreignKey: 'userId' });

async function syncDB() {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Base de datos sincronizada correctamente');
  } catch (error) {
    console.error('❌ Error al sincronizar la base de datos:', error);
  }
}

module.exports = { sequelize, User, Book, syncDB };
