import express from 'express' ;
import mongoose from 'mongoose';
import authRoute from './routes/auth.route' ; 
import userRoute from './routes/user.route' ; 
import packageRoute from './routes/package.route' ; 
import ratingRoute from './routes/rating.route' ; 
import bookingRoute from './routes/booking.route' ; 
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv' ; 
import path from 'path' ; 
import cots from 'cors' ;

const app = express() ; 
dotenv.config() ;

const __dirname = path.resolve() ;

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log('Mongodb Connected')
}).catch((err) => console.log(err)) ;

app.use(cors({origin : process.env.SERVER_URL}))

app.use(express.json()); 
app.use(cookieParser()) ; 

app.use('/api/auth' , authRoute) ; 
app.use('/api/user' , userRoute) ; 
app.use('/api/package' , packageRoute) ; 
app.use('/api/rating' , ratingRoute) ; 
app.use('/api/booking' , bookingRoute) ; 

if(process.env.NODE_ENV_CUSTOM === 'production'){
    app.use(express.static(path.join(__dirname, "/client/dist"))) ;

    app.get('*' , (req , res) => {
        res.sendFile(path.join(__dirname , "client" , 'dist' , 'index.html'));
    })
}else{
    app.use('/' , (req , res) => {
        res.send("Welcome to travel and tourism app") ;
    })
}

app.listen(8000 , () => {
    console.log("Listening on 8000");
})