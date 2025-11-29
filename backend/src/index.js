import express from "express";
import  "dotenv/config";
import authRoutes from "./routes/authRoutes.js"
import { connectDB } from "./lib/db.js";

const app = express();

const port = process.env.PORT;

app.use(express.json());

app.use('/api/auth' , authRoutes);

app.listen(port , ()=>{
    console.log(`server is listening at port ${port}`);
    connectDB();
});
