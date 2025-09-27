import React from 'react'
import image5 from '../source/image5.jpg'
import '../css/about.css'

function History() {
  return (
    <div className="about">
      <h2>History of Visakhapatnam (Vizag)</h2>
      <ul>
        <li>Vizag has a rich history dating back to ancient times.</li>
        <li>
          The region was known to be inhabited by various tribes and
          communities.
        </li>
        <li>It has witnessed the rise and fall of several dynasties.</li>
        <li>Vizag played a significant role during the colonial period.</li>
        <li>
          The city has a blend of cultural influences from different eras.
        </li>
        <li>
          Today, Vizag is a vibrant city with a mix of tradition and modernity.
        </li>
        <li>
          Vizag is one of the oldest port cities in India with a history of over
          2,000 years.
        </li>
        <li>
          The city has a rich cultural heritage, with numerous temples,
          churches, and historical sites.
        </li>
      </ul>
      <img className="sub-img" src={image5} alt="image5" />
    </div>
  );
}

export default History