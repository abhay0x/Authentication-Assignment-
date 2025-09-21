const mongoose=require("mongoose")

const userSchema=mongoose.Schema({
  email:{
    type:String
  },
  username:{
    type:String
  },
  password:{
    type:String
  },
  token:{
    type:String,
    default:""
  }
})

const user=mongoose.model("user",userSchema);
module.exports=user;