import mongoose from "mongoose";
const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password:
      {
       type:String,
       required: true,
      },
     urls: [{ type: mongoose.Schema.Types.ObjectId, ref: "URL" }]
  },

);

const Admin=mongoose.model("admin",adminSchema)
export {Admin}