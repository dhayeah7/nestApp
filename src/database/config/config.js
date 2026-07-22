const path = require('path');

module.exports = {
  development: {
    dialect: 'sqlite',
    storage: path.resolve(process.cwd(), 'database.sqlite'),
  },
};
