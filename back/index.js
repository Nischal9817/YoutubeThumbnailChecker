import express, { json } from 'express';
import userRoutes from './routes/userReg.js';
import cors from 'cors'
import { connect } from 'mongoose';
import bodyParser from 'body-parser';


const app = express();
app.use(bodyParser.json({ limit: '50mb' }))
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }))
app.use(json())

connect("mongodb+srv://admin:Parajuli123@mern-hotel-recommendati.pj6zhdi.mongodb.net/?retryWrites=true&w=majority&appName=mern-hotel-recommendation/thumbnail")
app.use(cors())

app.use("/api/users", userRoutes)


app.listen(8080,()=>{
    console.log("Server running")
})