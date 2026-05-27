const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

// =====================================
// CONFIG
// =====================================

dotenv.config();

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());

app.use(express.json());

// =====================================
// ROUTES
// =====================================

const quizRoutes =
  require("./routes/quizRoutes");

app.use(
  "/api/quiz",
  quizRoutes
);

// =====================================
// TEST ROUTE
// =====================================

app.get("/", (req, res) => {

  res.send(
    "Backend Running Successfully"
  );

});

// =====================================
// DATABASE CONNECTION
// =====================================

mongoose.connect(
  process.env.MONGO_URI
)

.then(() => {

  console.log(
    "MongoDB Connected"
  );

  // ===============================
  // SERVER START
  // ===============================

  const PORT =
    process.env.PORT || 5000;

  app.listen(PORT, () => {

    console.log(
      `Server running on port ${PORT}`
    );

  });

})

.catch((error) => {

  console.log(
    "Database Connection Error:"
  );

  console.log(error);

});

