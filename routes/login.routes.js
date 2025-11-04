import express from "express";

import { LogIn } from "../controller/auth.controller.js";

const app = express();

app.post("/login", LogIn);

export default app;
