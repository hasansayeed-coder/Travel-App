import Package from "../models/package.model";
import RatingReview from "../models/ratings_reviews.model" ; 

export const giveRating = async(req , res) => {

    if(req.user.id === req.body.userRef){
        return res.status(401).send({
            success : false ,
            message : 'You can only rating on your own account!'
        })
    }

    try{
        const newRating = await RatingReview.create(req.body) ; 

        if(newRating){
            const ratings = await RatingReview.find({
                packageId : req.body.packageId ,
            });

            let totalRatings = await ratings.length ; 
            let totalStars = 0  ;
            await ratings.map((rating) => {
                totalRatings += rating.rating ;
            }) ;

            let average_rating = (await Math.round((totalStars/totalRatings)*10))/10 ; 

            const setPackageRatings = await Package.findByIdAndUpdate(req.body.packageId , 
            {
                $set : {
                    packageRating : average_rating , 
                    packageTotalRatings : totalRatings ,
                },
            },{new : true}
            );

            if(setPackageRatings){
                return res.status(201).send({
                    success : true , 
                    message : 'Thanks for your feeedback'
                })
            }else{
                return res.status(500).send({
                    success : false ,
                    message : 'Something went wrong while rating to package'
                })
            }
        }else{
            return res.status(500).send({
                success : false , 
            message : 'Something wnt wrong'
            })
        }
    }catch(error){
        console.log(error) ;
    }
}

export const ratingGiven = async(req , res) => {

    try{

        const rating_given = await RatingReview.findOne({
            userRef : req?.params?.userId , 
            packageId : req?.params?.packageId ,
        });

        if(rating_given){
            return res.status(200).send({
                given : true
            })
        }else{
            return res.status(200).send({
                given : false
            })
        }
    }catch(error){
        console.log(error) ; 
    }
}

export const averageRating = async(req , res) => {
    try{

        const ratings = await RatingReview.find(
            {packageId : req?.params?.id}
        ) ; 

        let totalStars = 0 ;
        await ratings.map((rating) => {
            totalStars += rating.rating ;
        }) ;

        if(ratings.length){
            res.status(200).send({
                rating : average , 
                totalRatings : ratings.length , 
            })
        }else{
            res.status(200).send({
                rating : 0 , 
                totalRatings : 0 ,
            });
        }
    }catch(error){
        console.log(error) ; 
    }
}

export const getAllRatings = async(req , res) =>{
    try{

        const ratings = await RatingReview.find(
            {packageId : req?.params?.id ,}
        ).limit(req?.params?.limit).sort({
            createdAt : -1
        }) ; 

        if(ratings){
            return res.send(ratings) ; 
        }else{
            return res.send("N/A") ; 
        }
    }catch(error){
        console.log(error) ;
    }
}