# Building a Server, Step-By-Step!

1.  `touch server.js` - create a server.js file
2.  `npm init -y` - command to create package.json and auto populate
3.  change all `server.js` to  `server.mjs` in dir & papckage.json
4.  **optional** Install nodemon locally, if not installed globally `npm i --save-dev nodemon`
5.  Create nodemon start script in package.json `"dev": "nodemon server.js"`
6.  `npm i express` - installs express dependancy to package.json

## Constructing out server.mjs
1.  `import express from 'express'`
2.  `const app = express();` - creates an instance of express
3.  `const PORT = 3000;` - create port variable
4.  `app.listen(PORT, ()=>{console.log('Server Running on Port: ${PORT});});`



## Notes on package.json
- this file holds meta data about our server.
- dependancies, commands, developer dependancies
- dependancies - libraries that our application is using to run
- scripts - key value pairs that are commands that can be run with node (or whateverframework we are using)
-   all scripts are run with `npm run` in front of command

## Separating Routes from the main Server
1.  create routes folder and file for that specific set of routes
2.  Import express into routes file
3.  create an instance of router `const router = express.Router();`
4.  export router at the bottom by default
5.   create routes as needed in the middle with `router` instead of `app`

## Response Methods:
-   res.send() - sends SIMPLE JS strings and HTML
-   res.redirect() - redirect to another path, view, website
-   res.render() - render a view html page
-   res.json() - responds with json data (objects w/arrays)