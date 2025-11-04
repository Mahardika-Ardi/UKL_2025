import express from "express";

import {
  addUser,
  updateUser,
  findUser,
  userById,
} from "../controller/users.controller.js";
import { Authorize } from "../controller/auth.controller.js";
import { isKaryawan } from "../middleware/roleValidation.js";

const app = express();

app.post("/", addUser);
app.put("/:id", updateUser);
app.get("/findById/:id", userById);
app.get("/findWithFilter", findUser);

export default app;
