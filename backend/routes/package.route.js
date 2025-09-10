import express from 'express' ;
import {isAdmin , requireSignIn} from '../middlewares/authMiddleware' ; 

import {createPackage , getPackages , getPackageData , updatePackage , deletePackage , braintreeTokenController} from "../controllers/package.controller"

const router = express.Router() ; 

router.post('/create-package' , requireSignIn , isAdmin , createPackage) ; 
router.post('/update-package/:id' , requireSignIn , isAdmin , updatePackage) ; 
router.post('/delete-package/:id' , requireSignIn , isAdmin , deletePackage) ; 
router.get('/get-packages' , getPackages) ; 
router.get('/get-package-data/:id' , getPackageData) ; 

router.get("/braintree/token" , braintreeTokenController) ;

export default router ;