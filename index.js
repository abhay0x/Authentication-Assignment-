const express=require('express')
const mongoose=require('mongoose')
const User=require("./models/userSchema")
const nodemailer=require("nodemailer")
const random=require("randomstring")
const app=express();
//datase base connection
const db=require('./utils/db')
db.dbconnect()

//body-parser
const bodyparser=require('body-parser');
const user = require('./models/userSchema');
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:true}))

//view engine setup
app.set('view engine','ejs')
app.set('views','./views')

//APIs
app.get('/registration',(req,res)=>{
  res.render('home')
})
app.post('/registration',async(req,res)=>{
    const {email,username,password}=req.body
    if(!email || !username || !password){
        return res.send("Fill each  field !")
    }
    const userExist=await User.findOne({username})
    if(userExist){
        return res.send("username already exist!")
    }
    const data=await new User({
        email,username,password
    }).save()

    if(data){
       return res.json({data,message:"user added successfully!"})
    }
    else{
       return  res.json({msg:"failed to add user!"})
    }
})
//login api
app.get('/login',(req,res)=>{
    res.render('login')
})

app.post('/login',async(req,res)=>{
    const{username,password}=req.body
    if(!username || !password){
        return res.send("fill each record")
    }
    const userexist=await User.findOne({username})
    if(!userexist){
        return res.send("username does not exist!")
    }
    if(userexist.password != password){
        return res.send("password is incorrect !")
    }
    else{
        return res.send("login success !")
    }
})

//forget password
const config=require('./utils/config')
const emailreset=async(email,token)=>{
    try {
       const transporter= nodemailer.createTransport({
            host:"smtp.gmail.com",
            port:587,
            secure:false,
            requireTLS:true,
            auth:{
                user:config.emailuser,
                pass:config.emailpassword
            }

        })
        const mailOption={
            from:config.emailuser,
            to:email,
            subject:"For reset password",
            html:'<p> hi please copy the  link <a href="http://127.0.0.1/reset?token='+token+'"> and reset your password</a>'
        }
        transporter.sendMail(mailOption,function(error,info){
            if(error){
                console.log(error)
            }
            else{
                console.log("mail has been sent",info.response)
            }
        })

    } catch (error) {
        console.log(error)
    }
}

app.get('/forget',(req,res)=>{
    res.render("forget")
})
app.post('/forget',async(req,res)=>{
    const email=req.body.email
    const newpassword=req.body.password
    const userExist=await User.findOne({email})
    if(!userExist){
        return res.send("user email does not exist!")
    }
    if(userExist){
       const randomstring= random.generate()
      const data=await User.updateOne({email},{$set:{password:newpassword}})

    //   emailreset(userExist.email,randomstring)
      res.send("Your password has been changed")
    }
   
})



app.listen(80,()=>{
    console.log("app.listen on port 80")    
}
)