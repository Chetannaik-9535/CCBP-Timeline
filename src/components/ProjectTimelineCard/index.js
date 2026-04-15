// Write your code here
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {projectTimelineCardDetails} = props
  const {projectTitle, description, imageUrl, duration, projectUrl} =
    projectTimelineCardDetails

  return (
    <div className="ProjectTimelineCard-container">
      <img src={imageUrl} className="image" alt="project" />
      <div>
        <h1 className="title-heading">{projectTitle}</h1>
        <div>
          <AiFillCalendar className="icons" />
          <p className="duretion">{duration}</p>
        </div>
      </div>
      <p className="description">{description}</p>
      <a href={projectUrl} className="link-name">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
