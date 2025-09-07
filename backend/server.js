const express = require("express");
const cors = require("cors");
const dotenv = require("dotenvx");
const db = require("./config/db.config");
dotenv.config();

const app = express();

const corsOptions = {
  origin: "http://localhost:3001"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database synchronization
db.sequelize.sync({ alter: true }).then(() => {
  console.log("All models were synchronized successfully.");
});

// require('./routes/auth.routes')(app);
require('./routes/user.routes')(app);
require('./routes/store.routes')(app);
require('./routes/rating.routes')(app); // <-- New line

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Store Rating application." });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
