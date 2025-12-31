const mongoose =require('mongoose');

async function connectMongo(){
    try{
  await mongoose.connect("mongodb+srv://chhatra:835226@cluster0.kjxwhid.mongodb.net/e-Salon_Service?appName=Cluster0"),{
            useNewUrlParser:true,
            useUnifiedToplogy:true
        }

        console.log("connect to mongodb");
      
    } catch(a){
        console.log(a);
        process.exit(1);

    }
}

module.exports=connectMongo;