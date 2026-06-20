import express from "express";
import bodyparser from "body-parser"

const app = express()
const port = 3000;


app.use(express.static("public"));
app.use(bodyparser.urlencoded({extended: true}));

let posts = [];



app.get("/", (req, res) => {
    res.render("index.ejs", {posts} );
    console.log(posts);
});

app.get("/create", (req, res) => {
    res.render("create.ejs" );
});

app.get("/post/:id", (req, res) => {
    let foundpost = posts.find(post=> post.id == req.params.id);
    res.render("article.ejs", {post: foundpost});
});

app.get("/edit/:id", (req,res) => {
    let foundpost = posts.find(post=> post.id == req.params.id);
    res.render("edit.ejs", {post: foundpost});

});

app.get("/delete/:id", (req, res)=> {
    let foundpost=  posts.findIndex(post => post.id == req.params.id);
    posts.splice(foundpost, 1);
    res.redirect("/");      
});

app.post("/edit/:id", (req, res) => {
    let foundpost = posts.find(post=> post.id == req.params.id);
   foundpost.title = req.body.title;
    foundpost.content = req.body.content;
    res.redirect("/")


});



app.post("/create", (req,res) => {

    console.log(posts);
    let title = req.body.title;
    let text = req.body.content;
    posts.push({
        id: posts.length + 1,
        title: title,
        content: text

    });
    res.redirect("/");
});





app.listen(port , ()=> {
    console.log(`listening to port ${port}`);
});