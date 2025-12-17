import express from 'express';
import path from "path";

const app = express();

const __dirnamr = path.resolve()
app.get("/api/health", (req, res) => {
    res.status(200).json({ message: "Server is healthy" });
});

// make our app ready for development 
if(ENV.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../admin/dist")))

    app.get("/{*any}",(req,res) =>{
        res.sendFile(path.join(__dirname,"../admin", "dist", "index.html"));
        
    })
}

app.listen(ENV.PORT, () => 
    console.log("Server is running on port 3000"));
      