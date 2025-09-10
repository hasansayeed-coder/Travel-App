import express from 'express' ; 
import {requireSignIn} from '../middlewares/authMiddleware' ; 
import {giveRating , ratingGiven , averageRating , getAllRatings} from '../controllers/rating.controller' ;

const router = express.Router() ;

router.post('/give-rating' , requireSignIn , giveRating) ; 
router.get('/average-rating/:id' , averageRating) ; 
router.get('/rating-given/:userId/:packageId' , requireSignIn , ratingGiven) ; 
router.get('/get-ratings/:id/:limit'  , getAllRatings) ; 

export default  router ;