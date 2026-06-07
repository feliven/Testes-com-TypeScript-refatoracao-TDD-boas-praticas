import express, { Express } from "express";
import { cors } from "../middlewares/cors";
import routes from "./routes";

const app: Express = express();

app.use(express.json());
app.use(cors);
routes(app);

export default app;
