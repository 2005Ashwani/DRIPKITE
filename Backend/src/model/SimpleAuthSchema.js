const mongoose = require("mongoose");


const AuthSchema = new mongoose.Schema({

 roleAuthenticationID: {
  type: mongoose.Schema.Types.ObjectId,
  refPath: "roleModel"
},

roleModel: {
  type: String,
  enum: ["TailerAuthentication", "PigeonBoyAuthentication"]
},



  firstName: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 20
  },
  lastName: String,

  user: {
    type: String,
    required: true,
    enum: ["customer", "tailor", "admin", "pigeonBoy"]
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  number: {
    type: String,   // phone must be string
    required: true,
    minlength: 10,
    maxlength: 10
  },

  password: {
    type: String,
    required: true
  },
});

module.exports = mongoose.model("SimpleAuthentication", AuthSchema);
