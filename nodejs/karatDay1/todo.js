const express = require('express');
const app = express();
const axios = require('axios');

app.get('/todos',async(req,res)=>{

    try{
        const limit = Number(req.query.limit)||20;
        const skip = Number(req.query.skip)||0;

        const respone = await axios.get(`https://dummyjson.com/todos?limit=${limit}&skip=${skip}`);
        const data =  respone.data.todos;
        const totalloaded = skip + data.length;
        const loadmore = totalloaded<respone.data.total;
        res.json({data,totalloaded,loadmore});
    }
    catch(err){
        res.status(500).json({message:"error while retriving the data"});
    }
})


app.listen(3000,()=>{
    console.log("app is runnig in local host 3000");
})