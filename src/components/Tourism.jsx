import React from 'react'
import image3 from '../source/image3.jpg'
import '../css/about.css'

function Tourism() {
  return (
    <div className="about">
      <h2>Highlights of Vizag Tourism:</h2>
      <ul>
        <li>
          <b> Ramakrishna Beach</b> Famous for sunrise views, promenade, and
          local snacks.
        </li>
        <li>
          <b>Kailasagiri Hill Park</b>
          Offers panoramic city and sea views, ropeway rides, and gardens.
        </li>
        <li>
          <b> Submarine Museum</b> Unique museum inside a decommissioned
          submarine showcasing naval history.
        </li>
        <li>
          <b> Araku Valley</b> Scenic hill station with coffee plantations,
          waterfalls, and tribal culture.
        </li>
        <li>
          <b> Borra Caves</b> Limestone caves with stalactites, stalagmites, and
          underground streams.
        </li>
        <li>
          <b> Simhachalam Temple</b> Ancient temple dedicated to Lord Narasimha,
          known for its architecture and religious significance.
        </li>
        <li>
          <b> Dolphin's Nose</b> Promontory offering stunning views of the
          coastline and lighthouse.
        </li>
        <li>
          <b> Indira Gandhi Zoological Park</b> Home to diverse wildlife
          species, ideal for family visits.
        </li>
      </ul>
      <img className="sub-img" src={image3} alt="img3" />
    </div>
  );
}

export default Tourism