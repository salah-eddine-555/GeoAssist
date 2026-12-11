

export const getCurrentLocation = () => {

    return new Promise((resolve, reject) => {

        if(!navigator.geolocation){
            reject(new Error("Geolocation non supprotee"));
            return ;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const {latitude , longitude } = position.coords;
                 const localisation = {
                    type: 'Point',
                    coordinates: [longitude, latitude]
                };
                
                resolve(localisation)
            },
            (error) => {
                reject(error);
            },
             {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }

        )
    })
}

// export const getCurrentLocation = () => {
//         console.log("entre getCurrentLocation");
//             if(!navigator.geolocation){
//                 console.error('Giolocalisation n est pas supporte pour ce navigateur');
//                 return;
//             }

//             navigator.geolocation.getCurrentPosition(
//                 async (position) => {
//                     const {latitude, longitude} = position.coords;
//                     console.log('latitude', latitude);
//                     console.log('longitude', longitude);

//                     const localisation = {
//                         type: 'Point',
//                         coordinates: [longitude, latitude]
//                     }
//                     // console.log(localisation);
//                 },
//                 (error) => {
//                     console.log('error lorsuqe la recuperation des coordonee du divice', error.message);
//                 }
//             )
        
//     }