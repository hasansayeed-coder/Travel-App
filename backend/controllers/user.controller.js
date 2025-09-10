import User from "../models/user.model" ; 
import bcryptjs from 'bcryptjs' ; 


export const updateUser = async(req , res) => {


    if(req.params.id !== req.user.id){
        return res.status(401).send({
            success : false , 
            message : "You can onlt update your own account...Please Login Again"
        })
    }

    try{

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id , 
            {
                $set : {
                    username : req.body.username,
                    email : req.body.email , 
                    address : req.body.address , 
                    phone : req.body.phone ,
                }
            } , {new : true}
        ) ;

        const {password : pass , ...rest} = updatedUser._doc ;

        res.status(201).send({
            success : true , 
            message : "User details updated successfully"
        });
    }catch(error){
        if(error.code === 11000){
            res.status(200).send({
                success : true , 
                message : "Email already taken..Please Login!!!"
            })
        }
    }
}

export const updateProfilePhoto = async(req , res) => {


    try{

        if(req.params.id !== req.user.id){
            return res.status(401).send({
                success : false , 
                message : 'You can only update your own profile photo...Please Login again'
            })
        }

        const updatedProfilePhoto = await User.findByIdAndUpdate(req.params.id , 
            {$set : {
                avatar : req.body.avatar ,
            }} , {new : true} ,
        );

        const validUser = await User.findById(req.params.id) ;
        const {password : pass , ...rest} = validUser._doc ; 

        if(updateProfilePhoto){
            return res.status(201).send({
                success : true , 
                message : 'Profile photo updated' , 
                user : rest ,
            })
        }else{
            return res.status(500).send({
                success : true , 
                message : "Something went wrong!!"
            })
        }
    }catch(error){
        console.log(error) ;
    }
}

export const updateUserPassword = async(req , res) => {

    try{

        if(req.user.id !== req.params.id){
            return res.status(401).send({
                success : false , 
                message : 'You can only update your own account password..Please Login Again!!'
            })
        }

        const validUser = await User.findById(req.params.id) ;

        if(!validUser){
            return res.status(404).send({
                success : false , 
                message : 'User not found'
            })
        }

        const oldPassword = req.body.oldpassword ; 
        const newPassword = req.body.newpassword ; 

        const validPassword = bcryptjs.compareSync(oldPassword , validUser.password) ; 

        if(!validPassword){
            return res.status(200).send({
                success : false ,
                message : 'Invalid Password '
            })
        }

        const updatedHashedPassword = bcryptjs.hashSync(newPassword , 10) ;

        const updatedPassword = await User.findByIdAndUpdate(
            req.params.id , 
            {
                $set : {
                    password : updatedHashedPassword ,
                }
            } , {new : true}
        );

        return res.status(201).send({
            success : true , 
            message : 'Password Updated Successfully' ,
        });
    }catch(error){
        console.log(error) ;
    }
}

export const deleteUserAccount = async(req , res) => {

    if(req.user.id !== req.params.id){
        return res.status(401).send({
            success : false , 
            message : 'You can only delete your account!'
        })
    }

    try{

        await User.findByIdAndDelete(req.params.id) ; 

        res.clearCookie("access_token") ; 
        res.status(200).send({
            success : true , 
            message : 'User account has been deleted!'
        })
    }catch(error){
        console.log(error) ;
    }
}

export const getAllUsers = async(req , res) => {

    try{

        const searchTerm = req.query.searchTerm || "" ; 
        const users = await User.find({
            user_role : 0 , 
            $or : [
                {username : 
                {$regex : searchTerm , $options : 'i'}} , 
                {email : 
                {$regex : searchTerm , $options : 'i'}} , 
                {phone : 
                {$regex : searchTerm , $options : 'i'}} , 
            ] ,
        }) ; 

        if(users && users.length > 0){
            res.send(users) ;
        }else{
            res.status(200).send({
                success : false , 
                message : 'No Users Yet!'
            });
        }
    }catch(error){
        console.log(error) ;
    }
}

export const deleteUserAccountAdmin = async(req , res) => {
    try{
        
        await User.findByIdAndDelete(req?.params?.id) ; 
        res.status(200).send({
            success  : true , 
            message : 'User Acoount has been deleted'
        })
    }catch(error){
        console.log(error) ;
    }
}