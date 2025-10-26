import express from "express";
import cors from "cors";
import sequelize from "./config/db";
import entryRoutes from "./routes/entryRoutes";
import "./models/entriesModel";

const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/entries", entryRoutes);

sequelize
  .authenticate()
  .then(() => console.log("MySQL database connected"))
  .catch((err) => console.error("MySQL database connection error", err));

sequelize
  .sync({ alter: true })
  .then(() => console.log("Tables synced successfully"))
  .catch((err) => console.error("Error syncing tables", err));

app.get("/", (req, res) => {
  return res.status(200).send({ message: "Server setup is completed" });
});

const port = process.env.PORT ?? 5001;

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
