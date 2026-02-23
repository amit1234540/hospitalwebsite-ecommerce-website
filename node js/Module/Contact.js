const mongoose = require("mongoose")
const Schema = mongoose.Schema;


const UsreSignup = new Schema({
  FirstName:String,
  LastName:String,
  Email:String,

});
 
const  Contact = mongoose.model('contact', UsreSignup);
module.exports = Contact