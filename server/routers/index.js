import express, {Router} from "express"
import { createUser, login, logout } from "../controllers/UserControllers.js"
import { createCustomer, getCustomers } from "../controllers/customerControllers.js"
import { createTreatment, getTreatments } from "../controllers/treatmentControllers.js"
import { createOrder } from "../controllers/orderControllers.js"
import { createGroup, createGroupRelation } from "../controllers/groupControllers.js"
import { refreshToken } from "../controllers/refreshToken.js"

const router = express.Router()

router.get("/token", refreshToken)
router.post("/register", createUser)
router.post("/login", login)
router.post("/logout", logout)

router.post("/customer", createCustomer)
router.get("/customer", getCustomers)

router.post("/treatment", createTreatment)
router.get("/treatment", getTreatments)

router.post("/order", createOrder)

router.post("group", createGroup)
router.post("group/relation", createGroupRelation)

export default router