const express = require('express');
const app = express();

const axios = require('axios');
  let cache=null;
    let cachetime =null;
app.get('/todos',async(req,res)=>{

  
    let start = Date.now();

    if(cache && cachetime && (start-cachetime<10000)){
        return res.json({data:cache,formcache:true});

    }

    try{
        const response = await axios.get("https://dummyjson.com/products");
         cache = response.data;
         cachetime= start;
        res.status(200).json({data:cache,formcache:false});
    }
catch(err){
    res.status(500).json({message:err.message});
}

});

app.listen(3000,()=>{
    console.log("running in localhost");
});

