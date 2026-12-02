const { Router } = require('express');

const indexRouter = Router()

// those are some default message provided by TOP
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

indexRouter.get("/", (req, res) => {
    res.render("index", { title: "Welcome to my Mini Messageboard!", messages: messages})
})

module.exports = indexRouter