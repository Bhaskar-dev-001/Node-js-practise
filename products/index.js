const server = require('express');
const app = server();
const db = require('./DB/db');


const port = 3000;
app.post('/addproduct',(req,res)=>{

    const {ProductName,ProductDes,Prize} = req.body;

    if(!ProductName || !ProductDes || Prize){
        return res.status(400).json({error:"Cannot be Empty"});


    }

    const query = `INSERT INTO products(ProductName,ProductDes,Prize) VALUES(?, ?, ?)`;

    db.run(query,[ProductName,ProductDes,Prize],(err)=>{
        if(err){
            res.status(500).json({ error: 'Database error' });
        }
        else{
            res.status(201).json({message:"Product Created"});
        }


    });

    app.listen(port,()=>{
        console.log("Server running on port 3000");
    })



  


});