const express = require("express");
const cors = require("cors");

const dishRoutes = require("./routes/dishRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/dishes", dishRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
