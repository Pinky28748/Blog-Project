import Post from "../model/Post.js"

export const getPosts = async (req,res) => {
    try
    {
        const post = await Post.find();
        res.status(200).json({post});
    }
    catch(err)
    {
        res.status(500).json({message : err.message});
    }
}

export const createPost = async (req,res) => {
    const {title,content,author} = req.body;
    try
    {   
        const post = new Post({title,content,author});
        await post.save();
        res.status(201).json({status : "success",post});
    }
    catch(err)
    {
        res.status(500).json({message : err.message});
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
        res.status(200).json(updatePost);
    }
    catch(err)
    {
        res.status(500).json({message : err.message});
    }

}

export const deletePost = async (req,res) => {
    const {id} = req.params;
    try
    {
        await Post.findByIdAndDelete(id);
        res.status(500).json({message : "Blog deleted successfully"});
    }
    catch(err)
    {
        res.status(500).json({message : err.message});
    }
}