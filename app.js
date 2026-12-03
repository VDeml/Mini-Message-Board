const express = require('express');
const app = express();
const path = require("node:path");
// load .env file OR instead use node --env-file=.env to load the .env file on the Commmand Line
// const { loadEnvFile } = require('node:process');
// loadEnvFile();
// all the routers
const { indexRouter } = require("./routes/indexRouter");
const formRouter = require("./routes/formRouter");
const messagesRouter = require("./routes/messagesRouter");

// select EJS engine
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
// app level middleware
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter)
//app.use("/new", formRouter);
app.use("/message", messagesRouter);


const PORT = process.env.PORT || 8000;
app.listen(PORT, (error) => {
  if(error) {
    throw error;
  }
  console.log(`Server running at localhost:${process.env.PORT}`)
})

// error handling middleware function
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});