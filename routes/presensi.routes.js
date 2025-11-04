import express from "express";

import {
  attendanceHistory,
  fillAttendence,
  attendenceSumarry,
  deepAnalysis,
} from "../controller/presensi.controller.js";
import { Authorize } from "../controller/auth.controller.js";

const app = express();

app.post("/", Authorize, fillAttendence);
app.get("/history/:userID", Authorize, attendanceHistory);
app.get("/sumarry/:userID", Authorize, attendenceSumarry);
app.post("/analysis", Authorize, deepAnalysis);

export default app;
