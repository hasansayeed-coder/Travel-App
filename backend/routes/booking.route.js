import express , {Router} from 'express' ; 
import {
    cancelBooking , deleteBookingHistory , getAllUserBookings , getUserCurrentBookings , getAllBookings , getCurrentBookings , bookPackage
} from "../controllers/booking.controller" ;

import {isAdmin , requireSignIn} from "../middlewares/authMiddleware" ;

const router = express.Router() ;

router.post('/book-package/:packageId' , requireSignIn , bookPackage) ; 

router.get('/get-currentBookings' , requireSignIn , isAdmin , getCurrentBookings) ; 

router.get('/get-allBookings' , requireSignIn , isAdmin ,  getAllBookings) ; 

router.get('/get-UserCurrentBookings/:id' , requireSignIn , getUserCurrentBookings) ;


router.get("/get-allUserBookings/:id" , requireSignIn , getAllUserBookings) ; 

router.delete('/delete-booking-history/:id/:userId' , requireSignIn , deleteBookingHistory) ;

router.post('/cancel-booking/:id/:userId' , requireSignIn , cancelBooking) ;

export default router ;