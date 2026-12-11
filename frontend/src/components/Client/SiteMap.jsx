import {MapContainer,TileLayer,Marker, Popup, useMapEvents} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {useState} from 'react';

export default function SiteMap(){
     const [position, setPosition] = useState([]);


     const MapEvent = ({setEvent}) => {
        useMapEvents({
            click(e){
                console.log(e)
                const {lat, lng} = e.latlng
                setPosition([lat, lng])
            }
        })
        return null;
     }

     const handler  = ({lat, lng}) => {
        console.log("younes")
        console.log(lat, lng)
     }


     console.log(position)
   return (
    <>
    <MapContainer style={{height:"500px"}} center={[32.247338483984244,-8.52176977929912]} zoom={13} scrollWheelZoom={false}>
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"

    />
    <MapEvent setEvent={handler}/>
    <Marker  position={position}>
      <Popup>
        A pretty CSS3 popup. <br /> Easily customizable.
      </Popup>
    </Marker>
  </MapContainer>
    </>
  
)
}