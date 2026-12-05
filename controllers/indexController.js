const db = require("../db/queries");

async function indexRouterGet(req, res) {
    const messages = await db.getAllMessages();
    res.render("index", { title: "Welcome to my Mini Messageboard!", messages: messages})
};


async function indexRouterPost(req, res){
    await db.insertMessage(req.body.userInput, req.body.messageInput);
    res.redirect("/")
};

module.exports = { indexRouterGet, indexRouterPost }