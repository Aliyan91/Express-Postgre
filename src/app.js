import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import errorHandler from "./middewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();
const app = express();

const port = process.env.PORT || 3001;

//MIDDLEWARES
app.use(express.json());
app.use(cors());

//Routes
app.use("/api", userRoutes);


//Error Handling Middleware
app.use(errorHandler);


//Create Table
createUserTable();

//Testing postgres connection
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT current_database()");
    res.send(`The database name is: ${result.rows[0].current_database}`);
  } catch (error) {
    console.error("Error executing query", error.stack);
    res.status(500).send("Database connection error");
  }
});

app.listen(port, () => {
  console.log("Server is running on port " + port);
});
