import app from "./app.js";
import { env } from "./config/env.js";
import cookieParser from "cookie-parser";
app.listen(env.PORT, () => {
    console.log(`🚀 AttendEase Backend running on port ${env.PORT}`);
});