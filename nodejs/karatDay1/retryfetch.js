const express = require('express');
const app = express();
const axios = require('axios');

app.get('/user',async(req,res)=>{
async function fetchApi (url, limit){
try{
    const response = await axios.get(url);
 return response.data;
}
catch(err){

    if(limit<=0){
        throw err;
    }
    console.log("Retrying API call",limit);
    await new Promise(res=>setTimeout(res,1000));
    return fetchApi(url,limit-1);
}

}


try{
    const response = await fetchApi("https://dummyjson.com/todos",3);
    res.status(200).json(response);
}
catch(err){
    res.status(500).json({message:"error while fetching the server"});
}
})


app.listen(3000,()=>{
    console.log("port is running in localhost 3000");
})