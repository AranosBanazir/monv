import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()

const corsOptions = {
    origin: "http://localhost:5173"
}
const app = express()
const PORT = process.env.PORT || 8080

app.use(cors(corsOptions))
let testDat = ['apple', 'orange', 'banana']
app.get('/api', async (req,res)=>{
    res.send(testDat)
})


app.listen(PORT, ()=>{
    console.log("Server started on " + PORT)
})