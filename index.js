const http = require("node:http");
const fs = require("node:fs");
let books = require("./database/data.json");
const port = 5000;
const server = http.createServer(function (req, res) {
  const { url, method } = req;

  // root path
  if (url === "/" && method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        status: true,
        message: "root path",
      })
    );
  }
  // get all books
  else if (url === "/books" && method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        status: true,
        data: books,
      })
    );
  }

  // create a book
  else if (url === "/books" && method === "POST") {
    let body = "";
    req.on("data", function (chunk) {
      body += chunk.toString();
    });
    req.on("end", function () {
      body = JSON.parse(body);
      books.push(body);

      // now update my original book data base
      fs.writeFileSync("./database/data.json", JSON.stringify(books));

      res.writeHead(201, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          status: true,
          message: "created successful",
          data: body,
        })
      );
    });
  }
  // delete a book
  else if (url === "/books" && method === "DELETE") {
    let body = "";
    req.on("data", function (chunk) {
      body += chunk.toString();
    });
    req.on("end", function () {
      body = JSON.parse(body);
      const { _id } = body;

      // find book is exist or not
      const isExist = books.find((book) => book._id === _id);

      if (!isExist) {
        res.writeHead(200, { "content-type": "application/json" });
        return res.end(
          JSON.stringify({
            status: false,
            message: "id not found",
          })
        );
      }

      const remainingBooks = books.filter((book) => book._id !== _id);

      books = remainingBooks;

      // now update my original book data base
      fs.writeFileSync("./database/data.json", JSON.stringify(books));

      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          status: true,
          message: "delete successful",
        })
      );
    });
  } else {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        status: true,
        message: "route not found",
      })
    );
  }
});

server.listen(port, function () {
  console.log(`server is running http://localhost:${port}`);
});
