const { Router } = require('express');
const db = require("../db/queries")

const messagesRouter = Router()

messagesRouter.get("/:messageId", async (req, res) => {
    const { messageId } = req.params;
    const message = await db.searchById(messageId)
    res.render("message", {message: message})
})

module.exports =  messagesRouter