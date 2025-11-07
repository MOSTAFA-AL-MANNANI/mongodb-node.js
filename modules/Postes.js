const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const posts=new Schema({
    title:String,
    content:String,
    like:Number
})

const Postes=mongoose.model('Postes',posts);

module.exports=Postes;