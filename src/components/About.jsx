import React from 'react'
import img4 from '../source/image4.jpg'
import '../css/about.css'

const About = () => {
  return (
    <div className="about">
      <h2>Visakhapatnam (Vizag) – History & Highlights</h2>
      <ul>
        <li>
          Vizag is one of the oldest port cities in India, with a history of
          over 2,000 years.
        </li>
        <li>
          The city finds mentions in ancient texts like the Mahabharata and
          inscriptions in the Buddhist era.
        </li>
        <li>
          Archaeological findings: Buddhist relics in Borra Caves and
          Thotlakonda hills indicate early settlements.
        </li>
        <li>
          Colonial history: Visakhapatnam was under French, Dutch, and British
          control at different times.
        </li>
        <li>
          It became part of the Madras Presidency under British rule and played
          a significant role during World War II as a naval base.
        </li>
        <li>
          Post-independence, Vizag has grown into a major industrial and
          commercial hub.
        </li>
      </ul>
      <img className="sub-img" src={img4} alt="About Vizag" />
    </div>
  );
}

export default About;