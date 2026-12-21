import express from 'express';
import helmet from 'helmet';
import cors from "cors"
import morgan from 'morgan';
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import habitRoutes from "./routes/habitRoutes.js"
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev' , {
    skip : () => process.env.NODE_ENV === 'test'
}))

app.get('/health' , (req,res) => {

    res.status(200).json({message:"Server healty...."});

})



app.use('/api/auth' , authRoutes)
app.use('/api/users' , userRoutes)
app.use('/api/habits' , habitRoutes)


app.use((req,res) => {
    res.status(404).json({
        message:"Sayfa bulunamadi..",
        error:"NOT_FOUND"
    })
})


export {app}