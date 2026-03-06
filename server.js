const http = require("http")
const { v4: uuidv4 } = require("uuid");

const server = http.createServer((req, res) =>{
    const url = req.url;
    console.log(url.split("/"));
    if(url == "/html"){
        res.writeHead(200, {"content-type" : "html"});
        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
            </head>
            <body>
                <h1>Any fool can write code that a computer can understand. Good programmers write code that humans can understand.</h1>
                <p> - Martin Fowler</p>

            </body>
            </html>`
        )
    }

    else if(url == "/json"){
        res.writeHead(200, {"content-type" : "/application/json"});
        const data = {
            "slideshow": {
                "author": "Yours Truly",
                "date": "date of publication",
                "slides": [
                {
                    "title": "Wake up to WonderWidgets!",
                    "type": "all"
                },
                {
                    "items": [
                    "Why <em>WonderWidgets</em> are great",
                    "Who <em>buys</em> WonderWidgets"
                    ],
                    "title": "Overview",
                    "type": "all"
                }
                ],
                "title": "Sample Slide Show"
            }
        }

        res.end(JSON.stringify(data), null, 2);
    }

    else if(url === "/uuid"){
        res.writeHead(200, {"content-type" : "/application/json"});
        const data = {
            "uuid": "14d96bb1-5d53-472f-a96e-b3a1fa82addd"
        }
        res.end(JSON.stringify(data));
    }

    else if (url.startsWith("/status/")) {
        const statusCode = parseInt(url.split("/")[2]);
        res.writeHead(statusCode, { "Content-Type": "text/plain" });
        res.end(`Status code: ${statusCode}`);
    }

    else if(url.startsWith("/delay/")){
        const delay = parseInt(url.split("/")[2]);
        console.log(delay);
        setTimeout(() =>{
            res.writeHead(200, {"content-type" : "text/plain"});
            res.end(`Success the response is delayed by ${delay} number of seconds`);
            console.log(`Success the response is delayed by ${delay} number of seconds`)
        }, delay * 1000); 
    }

    else{
        res.writeHead(404);
        res.end("Resource not found");
    }

})

server.listen(3000, () =>{
    console.log("server Started");
})
