# 📖 Glossary

Plain-English definitions for words you'll run into. Ctrl+F is your friend.

| Term | Meaning |
| ---- | ------- |
| **API** | Application Programming Interface. A set of rules for how programs talk to each other. In web dev it usually means a server's URLs that return data (often JSON) instead of web pages. |
| **Argument** | The actual value you pass into a function when you call it: in `add(2, 3)`, `2` and `3` are arguments. |
| **Array** | An ordered list of values: `['apple', 'banana']`. |
| **Async / asynchronous** | Code that starts now but finishes later (like a network request), without freezing everything else. |
| **Authentication** | Proving *who* you are (logging in). |
| **Authorization** | Deciding *what you're allowed to do* (e.g. only edit your own posts). |
| **Back end** | The part of an app that runs on a server: business logic, databases, APIs. |
| **Boolean** | A value that is either `true` or `false`. |
| **Branch** (Git) | A separate line of work in a repo, so you can try things without breaking `main`. |
| **Browser** | The program that loads and displays web pages (Chrome, Edge, Firefox, Safari). |
| **Bug** | A mistake in code that makes it behave wrongly. |
| **Callback** | A function you pass to another function, to be called later. |
| **CLI** | Command Line Interface. A program you use by typing commands in a terminal. |
| **Client** | The thing that makes requests, usually the browser. |
| **Clone** (Git) | Download a copy of a repo, including its history. |
| **Commit** (Git) | A saved snapshot of your project at a point in time, with a message. |
| **Component** (React) | A reusable piece of UI, written as a function that returns JSX. |
| **Console** | Where programs print messages. In the browser it's in DevTools; in Node it's your terminal. |
| **CORS** | Cross-Origin Resource Sharing. Browser security rules about which websites can call which servers. |
| **CRUD** | Create, Read, Update, Delete: the four basic things you do with data. |
| **CSS** | Cascading Style Sheets. The language that controls how a page looks. |
| **Database** | Organized storage for data that lasts after the server restarts. |
| **Debugging** | Finding and fixing bugs. |
| **Dependency** | A package your project needs to work, listed in `package.json`. |
| **Deploy** | Put your app on a server on the internet so others can use it. |
| **DevTools** | The developer tools built into browsers (press F12). |
| **DNS** | Domain Name System. The internet's phone book; turns `google.com` into an IP address. |
| **Document** (MongoDB) | One record in a MongoDB collection, stored as a JSON-like object. |
| **DOM** | Document Object Model. The browser's live, JavaScript-accessible version of your HTML. |
| **Endpoint** | A specific URL + HTTP method on an API, like `GET /api/books`. |
| **Environment variable** | A setting given to a program from outside its code (like a database password), often stored in a `.env` file. |
| **Event** | Something that happens in the browser (click, keypress, form submit) that your code can react to. |
| **Express** | A popular, minimal Node.js framework for building servers and APIs. |
| **Framework** | A big library that gives your app a structure and calls your code (e.g. React, Express). |
| **Front end** | The part of an app that runs in the browser: what users see and click. |
| **Full stack** | Working on both front end and back end. |
| **Function** | A reusable block of code that takes inputs (parameters) and can return an output. |
| **Git** | A version control tool that tracks changes to your code. |
| **GitHub** | A website that hosts Git repositories online. |
| **Hook** (React) | A special function starting with `use` (like `useState`) that adds features to components. |
| **Hosting** | A service that runs your app/website on the internet. |
| **HTML** | HyperText Markup Language. The structure and content of a web page. |
| **HTTP / HTTPS** | The protocol browsers and servers use to talk. HTTPS is the encrypted version. |
| **HTTP method** | The type of request: `GET` (read), `POST` (create), `PUT`/`PATCH` (update), `DELETE` (delete). |
| **IDE / editor** | The program you write code in (VS Code). |
| **JSON** | JavaScript Object Notation. A text format for data: `{"name": "Sam", "age": 20}`. |
| **JSX** | HTML-like syntax inside JavaScript, used by React. |
| **JWT** | JSON Web Token. A signed token used to prove a user is logged in. |
| **Library** | Code someone else wrote that you can use (e.g. a date-formatting library). |
| **localhost** | Your own computer, as a web address. `http://localhost:3000` = a server running on your machine on port 3000. |
| **Merge** (Git) | Combine changes from one branch into another. |
| **Middleware** (Express) | A function that runs between receiving a request and sending a response, e.g. logging or checking login. |
| **Module** | A JavaScript file that exports things for other files to import. |
| **MongoDB** | A NoSQL database that stores data as JSON-like documents. |
| **Mongoose** | A library that makes working with MongoDB from Node easier (schemas, validation). |
| **Node.js** | A program that runs JavaScript outside the browser. |
| **npm** | Node Package Manager. Installs packages and runs scripts. |
| **Object** | A collection of key–value pairs: `{ name: 'Sam', age: 20 }`. |
| **Package** | A bundle of reusable code published to npm. |
| **Parameter** | The variable name in a function definition: in `function add(a, b)`, `a` and `b` are parameters. |
| **Port** | A numbered "door" on a computer that a server listens on (e.g. 3000, 5173). |
| **Promise** | A JavaScript object representing a value that will be available later (or an error). |
| **Props** (React) | Inputs passed into a component, like arguments to a function. |
| **Pull request (PR)** | A request on GitHub to merge your branch's changes into another branch, with review. |
| **Push** (Git) | Upload your local commits to GitHub. |
| **Query string** | The part of a URL after `?`, like `?search=cats&page=2`. |
| **Refactor** | Improve code's structure without changing what it does. |
| **Repository (repo)** | A project folder tracked by Git. |
| **Request / Response** | The client sends a request; the server sends back a response. |
| **REST** | A common style for designing APIs using URLs for resources and HTTP methods for actions. |
| **Route** | A rule that maps a URL (and method) to code that handles it. |
| **Schema** | A definition of what shape data should have. |
| **Scope** | Where in your code a variable can be seen and used. |
| **Server** | A computer/program that listens for requests and sends responses. |
| **SPA** | Single-Page Application. A web app (like a React app) that updates the page without full reloads. |
| **State** (React) | Data a component remembers that can change over time and causes re-renders. |
| **Status code** | A number in an HTTP response: `200` OK, `201` Created, `400` Bad Request, `401` Unauthorized, `404` Not Found, `500` Server Error. |
| **String** | Text in quotes: `'hello'`. |
| **Terminal** | A text window for typing commands. |
| **Variable** | A named container for a value: `let score = 10;`. |
| **Version control** | Tracking changes to files over time (Git). |
| **Vite** | A fast tool for starting and running front-end projects like React apps. |
