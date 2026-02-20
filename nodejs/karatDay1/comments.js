/*
/*
While working on the website for a blog you decide to add a simple comment section. This comment section will allow users to make comments on posts, and edit those comments.

The requirements for the comment feature are:
- When run, the page should load 3 comments. The ability to load more than 3 comments is not required at this time.
- Users can click on a comment to open the edit feature.
- In edit mode, there is a "Save" button to the right of the comment.
- Clicking "Save" should return the comment to view mode with the edits applied.

This endpoint can be used to fetch comments for a blog post to test your development: https://dummyjson.com/posts/1/comments?limit=3. Each comment has the following structure:
{
  "comments": [
    {
      "id": 1,
      "userId": 2,
      "body": "This is a comment."
    }
  ]
}*/

// No starter code available

const express = require('express');
const app = express();
const axios = require('axios');
let commentstore=[];
app.use(express.json());
app.get('/comments',async(req,res)=>{

    try{
        const limit = 3;
         
        const response = await axios.get(`https://dummyjson.com/posts/1/comments?limit=${limit}`);
         commentstore = response.data.comments;

        res.json(commentstore);
     
      
    }
    catch(err){
        res.status(500).json({message:"error while fetching the data"});
    }
});

app.put('/comments/:id',(req,res)=>{
    const cId = Number(req.params.id);
    if(!req.body || !req.body.body){
       return res.json({message:"body requried"});
    }

    const commentindex = commentstore.find(comment=>comment.id === cId);
    if(commentindex=== -1){
        res.json({message:"not found"});
    }
  commentindex.body = req.body.body;
console.log(commentstore)
    res.status(200).json(commentstore);
})

app.listen(3000,()=>{
    console.log("running in local host");
})

