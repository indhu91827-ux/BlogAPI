const mongoose = require('mongoose');
// Defining the schema for users in the database
const userSchema = new mongoose.Schema(
{
  username: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true
  },
  password: {
    type: String,
    required: true
  }
},
{
  timestamps: true
}
);
// Exporting the User model based on the defined schema
module.exports = mongoose.model('User', userSchema);