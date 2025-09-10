import User from '../models/user.model' ; 
import bcryptjs from 'bcryptjs' ; 
import jwt from 'jsonwebtoken' ; 

export const test = (req , res) => {
    return res.send("Hello From Test!") ; 
}

export const signupController = async(req , res ) => {
    try{

        const {userName , email , password , address , phone} = req.body;  

        if(!userName || !email || !password ||!address || !phone){
            return res.status(200).send({
                success : false , 
                message : 'All fields are required' , 
            })
        }

        const userExists = await User.findOne({email}) ; 
        if(userExists){
            return res.status(200).send({
                success : false , 
                message : 'User Already exists please login' , 
            }) ;
        }

        const hashedPassword = bcryptjs.hashSync(password , 10) ; 

        const newUser = new User({
            userName , password : hashedPassword ,
            address , phone
        }) ; 

        await newUser.save() ;

        return res.status(201).send({
            message : 'User created successfully' ,
            success :  true ,
        })

    }catch(error){
        console.log(error) ; 
        return res.status(500).send({
            success : false , 
            message : "Error in Server" ,
        })
    }
}

export const loginController = async(req , res) => {

    try{

        const {email , password} = req.body ;
        if(!email || !password){
            return res.status(200).json({
                success : false , 
                message : 'All fields are requried'
            })
        }

        const validUser = await User.findOne({email}) ; 

        if(!validUser){
            return res.status(404).json({
                success : false , 
                message : "User not found" ,
            })
        }

        const validPassword = bcryptjs.compareSync(password , validUser.password) ; 

        if(!validPassword){
            return res.status(200).send({
                success : false ,
                message : 'Invalid email or password'
            })
        }

        const token = await jwt.sign(
            {id : validUser._id} , 
            process.env.JWT_SECRECT , 
            {expiresIn : '4d'}
        ) ;

        const {password : pass , ...rest} = validUser._doc ; 

        res.cookie("X_TTMS_access_token" , token , {
            httpOnly : true , 
            maxAge : 4 * 24 * 60 * 60 * 1000 ,
        }).status(200).send({
            success : true , 
            message : 'Login Success', 
            user : rest ,
        })

    }catch(error){
        console.log(error) ; 
    }
}

export const logoutController = (req , res) => {

    try{

        res.clearCookie("X_TTMS_access_token") ; 
        res.status(200).send({
            success : true , 
            message : 'Logged out successfully' , 
        });

    }catch(error){
        console.log(error) ;
    }

}