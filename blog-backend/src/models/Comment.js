// Importing required modules
const mongoose = require('mongoose');
// Defining the schema for comments in the database
const commentSchema = new mongoose.Schema(
{
  text: {
    type: String,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }
},
{
  timestamps: true
}
);
// Exporting the Comment model based on the defined schema
module.exports = mongoose.model('Comment', commentSchema);