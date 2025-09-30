const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({
    
    firstName: {
        type: String
    },
     phone:{
        type:String
     },

     notes:{
        type:String
     },

   agent:{
     type:mongoose.Schema.Types.ObjectId, ref:'Agent'
   },
   
 uploadedBy: {
     type: mongoose.Schema.Types.ObjectId, ref:'User'
 }

   

}, {timestamps:true});

module.exports = mongoose.model('Lead', LeadSchema);