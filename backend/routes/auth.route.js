import express from 'express' ; 

import {
    loginController , signupController , test , logoutController
} from '../controllers/auth.controller' ;

const router = express.Router() ; 

router.get('/test' , test) ; 

router.post('/signup' , signupController) ; 

router.post('/login' , loginController) ; 

router.get('/logout' , logoutController) ;

export default router ;