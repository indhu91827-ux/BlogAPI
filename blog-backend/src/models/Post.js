const mongoose = require('mongoose');
// Defining the schema for posts in the database
const postSchema = new mongoose.Schema(
{
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
},
{
  timestamps: true
}
);
// Exporting the Post model based on the defined schema
module.exports = mongoose.model('Post', postSchema);