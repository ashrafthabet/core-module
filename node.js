const path = require('path');

// 1. Write a function that logs the current file path and directory.(0.5 Grade)
// • Output Example: {File: “/home/user/project/index.js”, Dir: “/home/user/project”}
function logCurrentPath() {
    console.log({ File: __filename, Dir: __dirname });
}

logCurrentPath();


// 2. Write a function that takes a file path and returns its file name.(0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf "

function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName('/user/files/report.pdf')); 

// 3. Write a function that builds a path from an object (0.5 Grade)
// • Input Example:{ dir:"/folder", name:"app", ext:".js"}
// • Output Example: “/folder/app.js”

function buildPath({ dir, name, ext }) {
    return path.format({ dir, name, ext });
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));       

// 4. Write a function that returns the file extension from a given file path.(0.5 Grade)
// • Input Example: /docs/readme.md"
// • Output Example: “.md”

function getFileExtension(filePath) {
    return path.extname(filePath);
}

console.log(getFileExtension('/docs/readme.md'));


// 5. Write a function that parses a given path and returns its name and ext.(0.5 Grade)
// • Input Example: /home/app/main.js
// • Output Example:{Name: “main”, Ext:“.js”}

function parsePath(filePath) {
    const parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}

console.log(parsePath('/home/app/main.js'));


// 6. Write a function that checks whether a given path is absolute.(0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true

function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}

console.log(isAbsolutePath('/home/user/file.txt'));


// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js

function joinPaths(...segments) {
    return path.join(...segments);
}

console.log(joinPaths('src', 'components', 'App.js'));


// 8. Write a function that resolves a relative path to an absolute one.(0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js

function resolvePath(relativePath) {
    return path.resolve(relativePath);
}

console.log(resolvePath('./index.js'));


// 9. Write a function that joins two paths.(0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt

function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinTwoPaths('/folder1', 'folder2/file.txt'));


// 10. Write a function that deletes a file asynchronously.(0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.

const fs = require('fs');

function deleteFileAsync(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.error(`Error deleting file: ${err}`);
        } else {
            console.log(`The ${path.basename(filePath)} is deleted.`);
        }
    });
}
deleteFileAsync('/path/to/file.txt');
    



// 11. Write a function that creates a folder synchronously.(0.5 Grade)
// • Output Example: “Success”

function createFolderSync(folderPath) {
    try {
        fs.mkdirSync(folderPath, { recursive: true });
        console.log('Success');
    } catch (err) {
        console.error(`Error creating folder: ${err}`);
    }
}

createFolderSync('./newFolder1/new');


// 12. Create an event emitter that listens for a "start" event and logs a welcome message.(0.5 Grade)
// • Output Example: Welcome event triggered!

function createEventEmitter() {
    const EventEmitter = require('events');
    const emitter = new EventEmitter();

    emitter.on('start', () => {
        console.log('Welcome event triggered!');
    });

    emitter.emit('start');
}

createEventEmitter();


// 13. Emit a custom "login" event with a username parameter.(0.5 Grade)
// • Input Example: "Ahmed"
// • Output Example:“User logged in: Ahmed”

function emitLoginEvent(username) {
    const EventEmitter = require('events');
    const emitter = new EventEmitter();

    emitter.on('login', (user) => {
        console.log(`User logged in: ${user}`);
    });

    emitter.emit('login', username);
}


// 14. Read a file synchronously and log its contents.(0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: the file content => “This is a note.”

try {
    const data = fs.readFileSync('./notes.txt', 'utf8');
    console.log(`the file content => "${data}"`);
} catch (err) {
    console.error(`Error reading file: ${err}`);
}

// 15. Write asynchronously to a file.(0.5 Grade)
// • Input: path: "./async.txt", content: "Async save"

fs.writeFile('async.txt', 'Async save', (err) => {
    if (err) {
        console.error(`Error writing file: ${err}`);
    } else {
        console.log('File written successfully.');
    }
});


// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

console.log("Directory exists:", fs.existsSync('./notes.txt'));


// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}

function getOSInfo() {
    const os = require('os');
    return { Platform: os.platform(), Arch: os.arch() };
}

console.log(getOSInfo());



// 18. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
// • Input Example: "./big.txt"
// • Output Example: log each chunk

const readableStream = fs.createReadStream('./big.txt', { encoding: 'utf8' });

readableStream.on('data', (chunk) => {
    console.log('Chunk received:', chunk);
});

readableStream.on('end', () => {
    console.log('Finished reading the file.');
});

readableStream.on('error', (err) => {
    console.error(`Error reading file: ${err}`);
});

readableStream.on('close', () => {
    console.log('Stream closed.');
});


// 19. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// • Input Example: "./source.txt", "./dest.txt"
// • Output Example: File copied using streams

const sourceStream = fs.createReadStream('./source.txt');
const destStream = fs.createWriteStream('./dest.txt');

sourceStream.pipe(destStream);

destStream.on('finish', () => {
    console.log('File copied using streams');
});

sourceStream.on('error', (err) => {
    console.error(`Error reading source file: ${err}`);
});

destStream.on('error', (err) => {
    console.error(`Error writing file: ${err}`);
});





// 20. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// • Input Example: "./data.txt", "./data.txt.gz"

const zlib = require('zlib');

const inputFile = './data.txt';
const outputFile = './data.txt.gz';

const gzip = zlib.createGzip();
const source = fs.createReadStream(inputFile);
const destination = fs.createWriteStream(outputFile);

source.pipe(gzip).pipe(destination);

destination.on('finish', () => {
    console.log('File compressed and written to data.txt.gz');
});

source.on('error', (err) => {
    console.error(`Error reading input file: ${err}`);
});

destination.on('error', (err) => {
    console.error(`Error writing output file: ${err}`);
}); 



// Part2: Simple CRUD Operations Using HTTP (5 Grades)
// • For all the following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// • Do not store or manage data using arrays


// 1)Create an API that adds a new user to your users stored in a JSON file (1 Grade)
//  (ensure that the email of the new user doesn’t exist before)
// o URL: POST /user

// 2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved
// from the URL (1 Grade)
//  Note: Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/id


// 3)Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade)
//  Note: Remember to delete the user from the file
// o URL: DELETE /user/id

// 4)Create an API that gets all users from the JSON file. (1 Grade)
// o URL: GET /user

// 5)Create an API that gets User by ID. (1 Grade)
// o URL: GET /user/:id

const http = require("http");


const usersPath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {
  const { method, url } = req;

  res.setHeader("Content-Type", "application/json");

  // 1) Add a new user

if (method === "POST" && url === "/user") {
  let body = "";

  req.setEncoding("utf-8");

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const { name, age, email } = JSON.parse(body);
    const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

    let id = 1;

    for (const key in users) {
      if (users[key].email === email) {
        res.statusCode = 409;
        return res.end(
          JSON.stringify({ message: "Email already exists." })
        );
      }

      id = Math.max(id, Number(key) + 1);
    }

    users[id] = { id, name, age, email };

    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    res.statusCode = 201;
    res.end(
      JSON.stringify({ message: "User added successfully." })
    );
  });

  return;
}

// 2) Update a user by ID

if (method === "PATCH" && url.startsWith("/user/")) {
  const id = url.split("/")[2];
  let body = "";

  req.setEncoding("utf-8");

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const { name, age, email } = JSON.parse(body);
    const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

    if (!Object.hasOwn(users, id)) {
      res.statusCode = 404;
      return res.end(
        JSON.stringify({ message: "User ID not found." })
      );
    }

    if (email !== undefined) {
      for (const key in users) {
        if (key !== id && users[key].email === email) {
          res.statusCode = 409;
          return res.end(
            JSON.stringify({ message: "Email already exists." })
          );
        }
      }
    }

    let updatedFields = "";

    if (name !== undefined) {
      users[id].name = name;
      updatedFields += "name ";
    }

    if (age !== undefined) {
      users[id].age = age;
      updatedFields += "age ";
    }

    if (email !== undefined) {
      users[id].email = email;
      updatedFields += "email ";
    }

    if (!updatedFields) {
      res.statusCode = 400;
      return res.end(
        JSON.stringify({ message: "No fields to update." })
      );
    }

    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: `User ${updatedFields.trim()} updated successfully.`,
      })
    );
  });

  return;
}

// 3) Delete a user by ID

if (method === "DELETE" && url.startsWith("/user/")) {
  const id = url.split("/")[2];
  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  if (!Object.hasOwn(users, id)) {
    res.statusCode = 404;
    return res.end(
      JSON.stringify({ message: "User ID not found." })
    );
  }

  delete users[id];

  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  res.statusCode = 200;
  return res.end(
    JSON.stringify({ message: "User deleted successfully." })
  );
}

// 4) Get all users

if (method === "GET" && url === "/user") {
  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  res.statusCode = 200;
  return res.end(JSON.stringify(Object.values(users)));
}

// 5) Get a user by ID

if (method === "GET" && url.startsWith("/user/")) {
  const id = url.split("/")[2];
  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  if (!Object.hasOwn(users, id)) {
    res.statusCode = 404;
    return res.end(
      JSON.stringify({ message: "User not found." })
    );
  }

  res.statusCode = 200;
  return res.end(JSON.stringify(users[id]));
}

  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Route not found." }));
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});


// Part3: Bonus (3 Grades):

var findKthPositive = function(arr, k) {
    for (const num of arr) {
        if (num <= k) {
            k++;
        } else {
            break;
        }
    }

    return k;
};

console.log(findKthPositive([2, 3, 4, 7, 11], 5)); // Output: 9