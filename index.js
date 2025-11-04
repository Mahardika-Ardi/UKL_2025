import express from "express";

import usersRoutes from "./routes/users.routes.js";
import loginRoutes from "./routes/login.routes.js";
import presensiRoutes from "./routes/presensi.routes.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/api/users", usersRoutes);
app.use("/api/auth", loginRoutes);
app.use("/api/attendance", presensiRoutes);
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
