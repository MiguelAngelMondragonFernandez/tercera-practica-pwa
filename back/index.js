const express = require('express');
const app = express();
require('dotenv').config();
const secretKey = process.env.SECRET_KEY

const cors = require('cors');

app.use(cors());

app.use(express.json());





const FindPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    return data;
}

const FindPost = async id => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await response.json();
    return data;
}

const UpdatePost = async (id, data) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    return result;
    }

const CreatePost = async data => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    return result;
}


const KillPost = async id => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE'
    });
    return response.status === 200;
}

app.get('/', async (req, res) => {
    try {
        const posts = await FindPosts();
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch posts' });
    }
});


app.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const post = await FindPost(id);
        res.json(post);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch post' });
    }
});

app.post('/', async (req, res) => {
    const data = req.body;
    try {
        const newPost = await CreatePost(data);
        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create post' });
    }
});

app.put('/:id', async (req, res) => {
    const { id } = req.params;
    const data = req.body;
    try {
        const updatedPost = await UpdatePost(id, data);
        res.json(updatedPost);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update post' });
    }
});

app.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const success = await KillPost(id);
        if (success) {
            res.json({ message: 'Post deleted successfully' });
        } else {
            res.status(500).json({ error: 'Failed to delete post' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete post' });
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});