import React from 'react';
import { Arrow } from '../components/icons/arrow.tsx';


const JobCard = ({ title, company, range, description, tags, url }) => {
  return (
    <article key={title} className="job-card" onClick={() => url && window.open(url, '_blank')}>
      <div className="date-range">
        <p>{range}</p>
      </div>
      <div className="job">
        <div className="job-header">
          <h3>
            {`${title} - ${company}`} 
          </h3>
          <Arrow />
        </div>
        <p>{description}</p>
        <ul className="tags">
          {tags.map((tag, index) => (
            <li className="tag" key={index}>
              <div className="tag-content">{tag}</div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default JobCard;