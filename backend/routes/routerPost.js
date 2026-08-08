import express from "express";
import { Router } from "express";
import  { getPosts,createPost, deletePost, updatePost } from "../controller/controllerPost.js";

const blogRouter = express.Router();

blogRouter.get("/blogs",getPosts);
blogRouter.post("/blogs",createPost);
blogRouter.put("/blogs/:id",updatePost)
blogRouter.delete("/blogs/:id",deletePost);

export default blogRouter;
