import config from "./config";
import express, { NextFunction, Request, Response } from "express";
import { Pool } from "pg";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { todoRoutes } from "./modules/todo/todo.routes";
import { authRoutes } from "./modules/auth/auth.routes";

const app = express();
const port = config.port;

// initializing DB
initDB();

// parser
app.use(express.json());
// app.use(express.urlencoded()); // for form data

// "/" -> localhost:5000/
app.get('/', logger, (req: Request, res: Response) => {
    res.send('Hello Next Level Developers!')
})

// users CRUD
app.use("/users", userRoutes);

// todos CRUD
app.use("/todos", todoRoutes);

// authentication
app.use("/auth", authRoutes);


app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        path: req.path,
    })
})

export default app;