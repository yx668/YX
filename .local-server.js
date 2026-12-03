var http=require("http"),fs=require("fs"),path=require("path");
var root=__dirname;
var mime={".html":"text/html;charset=utf-8",".css":"text/css",".js":"application/javascript",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".svg":"image/svg+xml",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".ico":"image/x-icon"};
http.createServer(function(req,res){
  var u=decodeURIComponent(req.url.split("?")[0]);
  if(u==="/")u="/site-index.html";
  var fp=path.join(root,path.normalize(u).replace(/^\+/,""));
  fs.readFile(fp,function(e,data){
    if(e){res.writeHead(404);res.end("404");return;}
    res.writeHead(200,{"Content-Type":mime[path.extname(fp).toLowerCase()]||"application/octet-stream"});
    res.end(data);
  });
}).listen(8899,function(){console.log("up");});