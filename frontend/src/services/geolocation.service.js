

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
