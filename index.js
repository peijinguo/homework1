// 連線 MongoDB
const mongo = require("mongodb");
const uri = "mongodb+srv://root:root123@cluster0.qtn9k2l.mongodb.net/?appName=Cluster0";
const client = new mongo.MongoClient(uri);
let db = null;

async function startServer(){
    await client.connect();
    db = client.db("member-system");
    console.log("資料庫連線成功");
}
startServer();

// 建立網站伺服器
const express = require("express");
const app = express();
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.urlencoded({extended:true}));

// 顯示所有留言
app.get("/", async function(req, res){
    const collection = db.collection("message");
    const result = await collection.find({});
    const data = [];
    await result.forEach(function(message){
        data.push(message);
    });
    res.render("index.ejs", {data: data});
});

// 新增留言
app.post("/message", async function(req, res){
    const name = req.body.name;
    const content = req.body.content;
    const collection = db.collection("message");
    await collection.insertOne({name: name, content: content});
    res.redirect("/");
});

app.listen(3000, function(){
    console.log("Server Started");
});
