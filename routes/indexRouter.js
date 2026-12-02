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

indexRouter.get("/new", (req, res) => {
    res.render("form")
})

indexRouter.post("/new", (req, res) => {
    messages.push({ text: req.body.messageInput, user: req.body.userInput, added: new Date() });
    res.redirect("/")
})

module.exports = { indexRouter, messages }