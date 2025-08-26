import express from "express"
import  {handleGenerateNewShortUrl, handleGetAnalytics, handleGetUrl } from "../controllers/url.js"
import { authMiddleware } from "../middleware/authMiddleware.js";
const router=express.Router()
router.post("/",authMiddleware,handleGenerateNewShortUrl)

router.get("/analytics/:shortId",authMiddleware,handleGetAnalytics)

router.get("/list",authMiddleware,handleGetUrl)
export default router