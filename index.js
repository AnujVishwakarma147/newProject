import express from "express";
import connectDB from "./db.js";
import userRoutes from "./routes/users.js";

const app = express();

app.use(express.json());
connectDB();
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World!");
}); 

const PORT =3000;

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});