require("dotenv").config();
const express = require("express")
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5100;

async function connect() {
    try {
        await mongoose.connect(process.env.URL);
        console.log("Connected Successfully");
    } catch (error) {
        console.log(error);
    }
}

connect();

const Contact = require("./model/Contact");

app.post("/contact",async(req,res)=>{
    try {
        const {fullname,phones,socialmedia} = req.body;
        if(!fullname||!phones||!socialmedia){
            return res.status(400).json({msg:"Please fill all the fields"})
        }
        const contact = await Contact.create({fullname,phones,socialmedia});
        res.status(201).json({msg:"Contacts Successfully Created",contact})
    } catch (error) {
        console.log(error);
    }
})

app.get("/contact",async(req,res)=>{
    try {
        const contacts = await Contact.find();
        res.status(200).json({msg:"Contacts Successfully Retrieved",contacts})
    } catch (error) {
        console.log(error);
    }
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})