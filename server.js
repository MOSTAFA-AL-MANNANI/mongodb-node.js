const express = require('express'); 
const mongoose = require('mongoose');
const Postes = require('./modules/Postes');
const app = express();

mongoose.connect('mongodb+srv://admin:admin@cluster0.tawg3vv.mongodb.net/projet1')
.then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.error("Error connecting to MongoDB:", err);
});

const cors = require('cors');
app.use(cors());


app.use(express.json())



app.post('/addpost', async (req, res) => {
    try {
        const newPost = new Postes(req.body);
        await newPost.save();
        res.status(201).send("Post added successfully");
    }
    catch (err) {
        res.status(400).send("Error adding post: " + err.message);
    }
});
app.get('/posts', async (req, res) => {
    try {
        const posts = await Postes.find();
        res.status(200).json(posts);
    }
    catch (err) {
        res.status(500).send("Error retrieving posts: " + err.message);
    }
});

// 🗑️ Supprimer un post par son titre
app.delete('/deletepost/:id', async (req, res) => {
     try { const postId = req.params.id; 
        await Postes.findByIdAndDelete(postId);
         res.status(200).send("Post deleted successfully"); 
        } catch (err) { 
    res.status(400).send("Error deleting post: " + err.message);
 } 
});


//  Mettre à jour un post par son titre
app.put('/updatepost/:id', async (req, res) => {
  try {
    const postId = req.params.id;
    const updatedData = req.body;

    const updatedPost = await Postes.findByIdAndUpdate(postId, updatedData, { new: true });

    if (!updatedPost) {
      return res.status(404).send("Aucun post trouvé avec cet ID");
    }

    res.status(200).json({
      message: "Post mis à jour avec succès",
      updatedPost
    });
  } catch (err) {
    res.status(400).send("Erreur lors de la mise à jour du post : " + err.message);
  }
});


app.listen(2004,()=>{
    console.log("Server is running on port 2004");
});