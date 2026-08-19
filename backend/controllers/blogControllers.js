const express = require("express");
const router = express.Router()
const mongoose = require("mongoose");
const Blog = require("../model/blogDB")

const GetBlogs = async (req,res)=>{
    try{
        const blogs = await Blog.find();
        res.status(200).json({data:blogs,message:"Blogs fetched successfully"})
    }
    catch (error){
        res.status(500).json({error:error})
    }
} 
const PostBlog = async (req,res)=>{
    try{
        const body = req.body;
        const blog = await Blog.create(body);
        res.status(201).json({data:blog,message:"Blog created successfully"})
    }
    catch{

    }
}
const UpdateBlog = async (req,res)=>{
    try{
        const body = req.body;
        const blog = await Blog.findByIdAndUpdate(req.params.id,body,{new:true});
         if (!blog){
         return   res.status(404).json({message:"blog not found"})
        }
        res.status(200).json({data:blog,message:"blog successfully Updated"})
    }
    catch(error){
        res.status(500).json({error:error})
    }
}
const DeleteBlog = async (req,res)=>{
    try{
        const id = req.params.id;
        const blog = await Blog.findByIdAndDelete(id);
        if (!blog){
         return   res.status(404).json({message:"blog not found"})
        }
        res.status(200).json({data:blog,message:"blog successfully deleted"})
    }
    catch(error){
        res.status(500).json({error:error})
    }
}

module.exports = {GetBlogs, PostBlog, UpdateBlog, DeleteBlog}