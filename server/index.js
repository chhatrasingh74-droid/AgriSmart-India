const express=require('express');

const connectdb=require('./db');
const proSchema=require('./productSchema');
const cors=require('cors');



connectdb();

const app=express();

app.use(cors)
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Hello");
})

app.get('/products',(req,res)=>{
    proSchema.find({})
    .then(cat=>{
        res.json(cat);
        console.log(cat);
    })
})


app.get('/movie',(req,res)=>{
    res.json({
        "movie_name":"dhurandhar",
        "thumnail":"https://thumbs.dreamstime.com/b/underground-city-under-lush-jungle-connected-water-channel-ruins-ancient-civilization-tropics-jungle-underground-city-283862049.jpg",
        "trailer_vidio":"https://youtu.be/vXbj0aiN0U4?si=w3-ngIpcBnX7PFsm",

    })
})

tree=()=>{
    console.log("port is running");
}

const port=5000;
app.listen(port,tree);