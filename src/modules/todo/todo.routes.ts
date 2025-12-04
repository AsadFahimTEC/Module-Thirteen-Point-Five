import express, { Request, Response } from "express";
import { todosControllers } from "./todo.controller";


const router = express.Router();

// app.use("/todos", todoRoutes)

// routes -> controller -> service

router.post("/", todosControllers.createTodoUser);

router.get("/", todosControllers.getTodoUser);

router.get("/:id", todosControllers.getSingleTodo);

router.put("/:id", todosControllers.updateTodo);

router.delete("/:id", todosControllers.deleteTodo);



export const todoRoutes = router;