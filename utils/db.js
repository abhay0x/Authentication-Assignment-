const mongoose=require('mongoose')

const url="mongodb://localhost:27017/task1"

const dbconnect=()=>{
    const conn=mongoose.connect(url)

    if(conn){
        console.log("DB successfully connected")
    }
    else{
        console.log("failed  to connect DB")
    }
}
dbconnect()

module.exports={dbconnect}