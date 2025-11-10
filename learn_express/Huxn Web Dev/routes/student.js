import express from "express"
const router = express.Router()

router.get("/all", (_,res) => res.send("get all students"))
router.post("/create", (_,res) => res.send("create or add student"))
router.put("/update", (_,res) => res.send("update student"))
router.delete("/delete", (_,res) => res.send("delete student"))

export default router