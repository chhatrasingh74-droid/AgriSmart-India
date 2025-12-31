const mongoose=require('mongoose');
const proSchema=mongoose.Schema({
    
productImage:String,
productTittle:String,
productPrice:String,
productVideo:String

})


module.exports=mongoose.model("service_list",proSchema);