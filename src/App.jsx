import { useEffect, useState } from 'react'
import axios from 'axios';
import styles from "./app.module.scss"

function App() {

  const [photos, setPhotos] = useState([]);

  useEffect(()=>{
    axios 
  .get("https://api.pexels.com/v1/curated?per_page=12",{
      headers: {
        Authorization: "c8jpwdwgrkfus0z5s30lbper65jlaetzausvhrn2wz16mmizsw5uzaxq",
      },
  })
  .then((res)=>{
    setPhotos(res.data.photos);
  })
  .catch((err)=>console.log(err));
  }, []);
  

  return (<>
  <div className={styles.hcontainer}>
    <h1 className={styles.header}>Gallery</h1>
  </div>
  <div className={styles.container}>
    {photos.map((photo)=>(
      <img
      className={styles.img}
    key={photo.id}
    src={photo.src.medium}
    alt={photo.alt}
    />
    )
  )}
  </div>
  </>
  )
}

export default App
