import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

const Booking = () => {

    const {currentUser} = useSelector((state) => state.user) ; 
    const params = useParams() ;
    const navigate = useNavigate() ; 
    const [packageData , setPackageData] = useState({
        packageName : "" , 
        packageDescription : "" ,
        packageDestination : "" ,
        packageDays : 1 ,
        packageNights : 1 ,
        packageAccommodation : "" ,
        packageTransportation : "" ,
        packageMeals : "" ,
        packageActivities : "" ,
        packagePrice : 500 ,
        packageDiscountPrice : 0,
        packageOffer : false ,
        packageRating : 0 ,
        packageTotalRatings : 0 ,
        packageImages : [] ,
    }) ;

    const [loading , setLoading] = useState(false) ;
    const [error , setError] = useState(false) ; 
    const [bookingData , setBookingData] = useState({
        totalPrice : 0 , 
        packageDetails : null , 
        buyer : null , persons : 1 , 
        date : null
    }) ;

    const [clientToken , setClientToken] = useState("") ; 
    const [instance , setInstance] = useState('') ;

    return (
        <div>
            
        </div>
    );
};

export default Booking;