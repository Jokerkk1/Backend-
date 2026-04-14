const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const dbFile = __dirname + "/db.json";

function getUsers(){
  return JSON.parse(fs.readFileSync(dbFile));
}

app.post("/login",(req,res)=>{
  const {email,password}=req.body;
  const users=getUsers();
  const user=users.find(u=>u.email===email && u.password===password);
  res.json({success: !!user});
});

app.post("/apply",(req,res)=>{
  const data=req.body;
  let users=getUsers();
  users.push(data);
  fs.writeFileSync(dbFile,JSON.stringify(users,null,2));
  res.json({success:true});
});

app.listen(3000,()=>console.log("Server running"));
