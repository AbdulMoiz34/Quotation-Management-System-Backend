import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./src/routes/index.js";
import connectDB from "./src/config/db.js";

const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

const PORT = process.env.PORT || 5000;

app.use("/api", routes);
connectDB();

app.listen(PORT, () => {
    console.log("server is running");
});