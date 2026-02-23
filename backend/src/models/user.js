const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {

  const User = sequelize.define('User', {

    name: {
      type: DataTypes.STRING(60),
      allowNull: false,
      validate: {
        len: [3, 60], // ✅ realistic length
      },
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },

    address: {
      type: DataTypes.STRING(400),
      allowNull: false,
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM('admin', 'manager', 'employee'), // ✅ unified roles
      defaultValue: 'employee',
    },

  }, {

    hooks: {
      // 🔐 Hash password before save
      beforeCreate: async (user) => {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      },

      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      }
    }

  });


  // ✅ Password compare method
  User.prototype.validPassword = async function (password) {
    return await bcrypt.compare(password, this.password);
  };


  return User;
};