const http = require("http");
const url = require("url");
const fs = require("fs");

const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8"
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8"
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  "utf-8"
);

function replaceTemplate(temp, product) {
  let output = temp.replace(/{%PRODUCTNAME%}/g, product.productName);

  output = output.replace(/{%IMAGE%}/g, product.image);
  output = output.replace(/{%PRICE%}/g, product.price);
  output = output.replace(/{%FROM%}/g, product.from);
  output = output.replace(/{%NUTREINTS%}/g, product.nutreints);
  output = output.replace(/{%QUANTITY%}/g, product.quantity);
  output = output.replace(/{%DESCRIPTION%}/g, product.description);
  output = output.replace(/{%ID%}/g, product.id);

  if (!product.organic)
    return (output = output.replace(/{%NOT_ORGANIC%}/g, "not-organic"));

  return output;
}

const data = fs.readFileSync(`${__dirname}/dev data/data.json`, "utf-8");
const dataobj = JSON.parse(data);

const server = http.createServer((req, res) => {
  
  const { query, pathname } = url.parse(req.url , true);
 

  
  // overview page
  if (pathname === "/" || pathname === "/overview") {
    res.writeHead(200, { "content-type": "text/html" });
    const cardsHtml = dataobj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");

    let main = tempOverview.replace("{%PRODUCT-CARDS%}", cardsHtml);

    res.end(main);
  }
  // product page
  else if (pathname === "/product") {
            res.writeHead(200, { "content-type": "text/html" });

    const product = dataobj[query.id];
    
   
    let output = replaceTemplate(tempProduct ,product)
    console.log(product)
  

   

    
   
   
    res.end(output)
    
  }
  // api
  else if (pathname === "/api") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  }
  // Not Found Page
  else {
    res.end(" page Not Found!");
  }
});

server.listen(3000, "localhost", () => {
  console.log("server is running on port 3000");
});
