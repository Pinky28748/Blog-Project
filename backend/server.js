import express, { json } from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import postRoutes from "./routes/routerPost.js";

dotenv.config();
connectDb();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api',postRoutes);


const PORT = 3000;
app.listen(PORT,() => {
    console.log(`Server running on ${PORT}`);
})