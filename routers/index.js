import express from "express";
import auth from "../middlewares/auth.js";
import { Login, Register, getUser } from "../controller/user.js";
import { tambahData, cekKelayakan } from "../controller/validasiBLT.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/api/register", Register);
router.post("/api/login", Login);
router.get("/api/getuser", getUser);



router.post("/api/cekKelayakan", upload.single("file"), cekKelayakan);


export default router;