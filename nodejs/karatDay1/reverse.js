// function reverse(str){

//     let result="";
//     let word ="";
//     for(let i= str.length-1; i>=0;i--){

//         if(str[i]===" "){
//             result = result+word+" ";
//             word = "";
//         }
//         else{
//             word = word+str[i];
//         }
//     }
//     return result+word;
// }

// console.log(reverse("this is a super Nodejs")); //output = sjedoN repus a si siht

// function reverse(str){

//     let result="";
//     let word ="";
//     for(let  i= str.length-1; i>=0;i--){

//         if(str[i]===" "){
//             result =" "+word+result+" "
//             word = "";
//         }
//         else{
//             word = word+str[i];
//         }
//     }
//     return word+result;
// }

// console.log(reverse("this is a super Nodejs")); siht si repus sJedon


// function reverse(str){

//     return str.split(" ").map(str=>str.split("").reverse().join("")).join(" ");
// }

// console.log(reverse("this is super nodeJs"));//siht si repus sJedon


//Original Code: 

// const user = await db.query(`SELECT * FROM users WHERE username = '${req.body.username}'`);

// const [users] = await db.query(`SELECT * FROM user WHERE username=?,[req.body.username]`); imporving the code from the sql injection  of direct acces to the db 
