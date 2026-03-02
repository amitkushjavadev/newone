const express=require("express");
const app=express();
const port= 8080;
const path=require("path");
const methodOverride=require("method-override");


app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname, "public")));

 let posts = [        
{
   id : uuidv4(),
    username: "Amit kushwaha",
    content: "i love coding",
},
{
    id:uuidv4(),
    username: "Chandu singh",
    content: "yeah! I know you are foodieguy",
},
{
    id:uuidv4(),
    username: "Rohan kautilya ",
    content: "yeah! i know your love rabadi",
},

];

app.get("/post", (req,res)=>{
    res.render("index.ejs",{posts});
});

app.get("/post/new", (req, res)=>{
    res.render("new.ejs");
});

app.post("/post", (req,res)=>{
   let {username,content}=req.body;
   let id=uuidv4();
   posts.push({id,username, content});
   res.redirect("/post");
    // res.send("post request working");
});

app.get("/post/:id", (req,res)=>{
     let {id}= req.params;
    console.log(id);
    let post= posts.find((p)=> id === p.id);
    res.render("show.ejs",{post});
});
app.patch("/post/:id", (req,res)=>{
     let{id}= req.params;
     let newContent=req.body.Content;
    console.log(newContent);
    res.send("pathch rewdfo workign");
});

app.get("/post/:id/edit",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("edit.ejs");
    
});

app.listen(port,()=>{
    console.log("listening to port: 8080");
});