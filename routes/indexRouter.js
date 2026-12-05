const { Router } = require('express');
const { indexRouterGet, indexRouterPost } = require("../controllers/indexController")

const indexRouter = Router()


indexRouter.get("/", indexRouterGet)
indexRouter.post("/new", indexRouterPost)

module.exports = indexRouter;