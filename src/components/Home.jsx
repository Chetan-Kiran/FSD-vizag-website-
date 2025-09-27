import React from 'react'
import  img1 from '../source/image1.jpg'
import img5 from '../source/image5.jpg'
import img3 from '../source/image3.jpg'
import '../css/Home.css'

export const Home = () => {
  return (
    <div className="img-con">
      <div className="img-box">
        <img src={img1} alt="img1" />
      </div>
      <div className="img-box">
        <img src={img5} alt="img5" />
        <h3 className="img-description">
          <h2>Visakhapatnam</h2>Formerly known as Vizagapatam,
          and also referred to as Vizag, Visakha, and Waltair is the
          largest and most populous metropolitan city in the Indian state of
          Andhra Pradesh. It is between the Eastern Ghats and the coast of
          the Bay of Bengal. It is the second largest city on the east
          coast of India after Chennai, and the fourth largest in South India.
        </h3>
      </div>
      <div className="img-box">
        <img src={img3} alt="img3" />
      </div>
    </div>
  );
}

export default Home;