import Post from "../model/Post.js"

export const handleError = async (res,err) => {
    if(err.name === "ValidationError")
    {
        return res.status(400).json({message : err.message});
    }
    if(err.name === "CastError")
    {
        return res.status(400).json({message : err.message});
    }
    res.status(500).json({message : err.message});
}
/*export const getPosts = async (req,res) => {
    try
    {
        const posts = await Post.find();
        res.status(200).json({count : posts.length ,posts});
    }
    catch(err)
    {
       handleError(res,err);
    }
} */

export const createPost = async (req,res) => {
    const {title,content,author} = req.body;
    if(!title || !content || !author)
    {
        return res.status(400).json({message : "Title,content and author are required"});
    }

    try
    {   
        const post = new Post({title,content,author});
        await post.save();
        res.status(201).json({status : "success",post});
    }
    catch(err)
    {
        handleError(res,err);
    }
}

export const updatePost = async (req,res) => {
    
    try
    {
        const {id} = req.params;
    const {title,content,author} = req.body;
        const updatedPost = await Post.findByIdAndUpdate(id,{title,content,author},{new:true,runValidators : true});
        if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
        res.status(200).json(updatedPost);
    }
    catch(err)
    {
        handleError(res,err);
    }

}

export const deletePost = async (req,res) => {
    const {id} = req.params;
    try
    {
        const deletePost = await Post.findByIdAndDelete(id);
        if(!deletePost)
        {
            return res.status(404).json({message : "Post not found"});
        }
        res.status(200).json({message : "Blog deleted successfully"});
    }
    catch(err)
    {
        handleError(res,err);
    }
}

export const getPostById = async (req,res) => {
    const {id} = req.params;
    try
    {
        const post = await Post.findById(id);
        if(!post)
        {
            return res.status(404).json({message : "Post not found"});
        }
        res.status(200).json({post});
    }
    catch(err)
    {
       handleError(res,err);
    }
}

export const getPosts = async (req,res) => {
    try
    {
        console.log('Query received',req.query);
        const allowedFilter = ['author','title','category'];
        const filter = {};
        allowedFilter.forEach((field) => {
            if(req.query[field])
            {
                if(filter === "title")
                {
                    filter[field] = {$regex : req.query[field],$options : 'i'};
                }
                else
                {
                    filter[field] = req.query[field];
                }
            }
        })
        //Pagination 
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page-1)*limit;

        const posts = await Post.find(filter).skip(skip).limit(limit);
        const totalPosts = await Post.countDocuments(filter);
        const totalPages = Math.ceil(totalPosts/limit);
        res.status(200).json({count : posts.length, totalPosts , totalPages , currentPage : page , posts});
    }
    catch(err)
    {
        handleError(res,err);
    }
}