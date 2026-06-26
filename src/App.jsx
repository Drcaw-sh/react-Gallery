import { useEffect, useState } from 'react'
import axios from 'axios';
import styles from "./app.module.scss"

function App() {

  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingPage, setLoadingPage] = useState(false);

  useEffect(()=>{

    setLoadingPage(true);

    axios 
  .get(`https://api.pexels.com/v1/curated?per_page=12&page=${page}`,{
      headers: {
        Authorization: "c8jpwdwgrkfus0z5s30lbper65jlaetzausvhrn2wz16mmizsw5uzaxq",
      },
  })
  .then((res)=>{
    const newPhotos = res.data && res.data.photos ? res.data.photos : [];
    setPhotos((prevPhotos)=>{
      const existingIds = prevPhotos.map((photo)=>photo.id);
      const uniqePhotos = newPhotos.filter((newPhoto)=>!existingIds.includes(newPhoto.id));
      return [...prevPhotos, ...uniqePhotos]
    });
  })
  .catch((err)=>console.log(err))
  .finally(()=>{
    setLoadingPage(false);
  });
  }, [page]);
  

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
  <button onClick={()=> setPage(page+1)}
    className={styles.loadBtn}>
    Load More
  </button>
  </>
  )
}

export default App
