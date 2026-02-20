const sqlite = require('sqlite3').verbose();
const path = requrie('path');
const dbpath = path.join(__dirname ,"sqldb","app");

const db = new sqlite.Database(dbpath,(err)=>{

    if(err){
        console.log("Error while creating the DB",err);
    }
    else{
        console.log("Data base create");
    }

});

db.run(`CREATE TABLE IF NOT EXIST products(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ProductName TEXT NOTNULL,
      ProductDes TEXT NOTNULL,
    Prize DECIMAL NOTNULL ,
    
  

    )`);

module.exports = db;