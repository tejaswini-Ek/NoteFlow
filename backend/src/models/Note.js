const mongoose=require('mongoose');

const NoteSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },

    description:{
        type:String,

    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
},
{
    timestamps:true
}
);

module.exports=new mongoose.model("Note",NoteSchema);