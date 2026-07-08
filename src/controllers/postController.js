// Get all posts
const getAllPosts = (req, res) => {
    res.json({
        success: true,
        message: "All Posts Retrieved Successfully",
        data: [
            {
                id: 1,
                title: "First Blog",
                content: "Welcome to Blog API"
            },
            {
                id: 2,
                title: "Second Blog",
                content: "Learning Express.js"
            }
        ]
    });
};

// Get single post
const getPostById = (req, res) => {
    res.json({
        success: true,
        message: "Single Post Retrieved",
        data: {
            id: req.params.id,
            title: "Sample Blog",
            content: "This is a sample blog post."
        }
    });
};

// Create post
const createPost = (req, res) => {

    const { title, content } = req.body;

    res.status(201).json({
        success: true,
        message: "Post Created Successfully",
        data: {
            id: Date.now(),
            title,
            content
        }
    });

};

// Update post
const updatePost = (req, res) => {

    const { title, content } = req.body;

    res.json({
        success: true,
        message: "Post Updated Successfully",
        data: {
            id: req.params.id,
            title,
            content
        }
    });

};

// Delete post
const deletePost = (req, res) => {

    res.json({
        success: true,
        message: `Post ${req.params.id} Deleted Successfully`
    });

};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};