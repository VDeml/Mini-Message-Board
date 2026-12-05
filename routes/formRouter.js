const { Router } = require("express");
const formRouterGet = require("../controllers/formController")

const formRouter = Router();

formRouter.get("/", formRouterGet)

module.exports = formRouter;