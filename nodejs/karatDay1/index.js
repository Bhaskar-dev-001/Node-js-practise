// async function fetchuser(userid){

// const { error } = require("node:console")
// const { appendFile } = require("node:fs");
// const db = require("../../products/DB/db");

//     try{
//         const response = userid.map(id=>
//             fetch(`https://jsonplaceholder.typicode.com/todos/${id}`).then(res =>{
//                 return res.json();
//             })
            
//         )
//            return await Promise.all(response);
     
//     }
//     catch(err){
//         throw new Error("todo fetched failed");
//     }
// }

// (async ()=>{
//     const todos = await fetchuser(["1","2","3"]);
//     console.log(todos);
// })();

// console.log(fetchuser(["1","2","3"]));

//*************************************************************************************************************** */

// async function fetchsingletodo(id){  it for fetching single user

//     const respone = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)

//     const data = await respone.json();
//     console.log(data);

// }

// console.log(fetchsingletodo(1));


//******************************************************************************************* */
// function getUserAge(user){ error handling for null variable 
//     if(!user||!user.profile||typeof user.profile.ag !=="number"){
//          throw new Error("Unable to fetch the user");
//     }
    
//         return user.profile.Age;
    
// }
// **********************************************************************************************
// question 
// app.get("/user", async (req, res) => {
//   const userId = req.query.id;
//   const user = await db.query(
//     `SELECT * FROM users WHERE id = ${userId}`
//   );
//   res.json(user);
// });
// app.get('/',async(req,res)=>{

//     try{
//         const userId = req.query.id;

//         const user = await db.query('SELECT * FROM users WHERE id =?',[userId]); this helps in avoiding direct sql injection 
//   res.json(user);

//     }
//     catch(err)
// {
//     res.status(500).json({Error:"Unable to fecth the user"});
// }
// })