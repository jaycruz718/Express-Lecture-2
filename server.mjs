// Imports
import express from "express";
import baseRoutes from "./Routes/baseRoutes.mjs"; 

// Setups
const app = express();
const PORT = 3000;

// Build Template engine definition
app.engine('perscholas', (filePath, options, callback) =>{
    FileSystem.readFile(filePath, (err,content) => {
        if(err) return callback(err);

        const rendered = content
            .toString()
            .replaceAll('#title#', options.title)
            .replaceAll('#content#', options.content);
        return callback(null, rendered);
    });
});

//Specify directory for templates
app.set('views', './views');

//Register template engine
app.set('view engine', 'perscholas');

// Middleware
function logReq(req, res, next) {
  console.log(`${req.method} request received for ${req.url}`);
  next();
}
app.use(logReq);

/* // Routes
app.get("/", (req, res) => {
  res.send("Testing, Home path");
});

app.post("/", (req, res) => {
  res.send(`Testing, Post Route`);
});

app.put("/", (req, res) => {
  res.send("Testing, Put Route");
});

app.delete("/", (req, res) => {
  res.send("Testing, Delete Route");
}); */

// Routes for "/"
app
  .route("/")
  .get((req, res) => {
    res.send("Testing, home path");
  })
  .post((req, res) => {
    res.send("Testing, Post Route");
  });

// Routes for "/:id"
/* app
  .route("/:id")
  .put((req, res) => {
    res.send(`Testing, Put Route: Param value ${req.params.id}`);
  })
  .delete((req, res) => {
    res.send(`Testing, Delete Route: Param Value ${req.params.id}`);
  }); */

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    res.status(500).send(err.message);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
