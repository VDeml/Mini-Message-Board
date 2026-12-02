const { Router } = require('express');
const { messages } = require("./indexRouter")

const messagesRouter = Router()

// those are some default message provided by TOP
// const messages = [
//   {
//     text: "Hi there!",
//     user: "Amando",
//     added: new Date()
//   },
//   {
//     text: "Hello World!",
//     user: "Charles",
//     added: new Date()
//   }
// ];

messagesRouter.get("/:messageId", (req, res) => {
    const { messageId } = req.params;

    const message = messages[messageId]
    res.render("message", {message: message})
})

module.exports =  messagesRouter