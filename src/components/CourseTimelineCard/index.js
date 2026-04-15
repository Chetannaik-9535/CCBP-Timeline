// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {courseTimelineCardDetails} = props
  const {courseTitle, description, duration, tagsList} =
    courseTimelineCardDetails

  return (
    <div className="CourseTimelineCard-container">
      <div className="card-container">
        <h1 className="card-heading">{courseTitle}</h1>
        <div>
          <AiFillClockCircle className="icons" />
          <p className="duretion">{duration}</p>
        </div>
      </div>
      <p className="description">{description}</p>
      {tagsList.map(eachTag => (
        <p className="tag-name" key={eachTag.id}>
          {eachTag.name}
        </p>
      ))}
    </div>
  )
}

export default CourseTimelineCard
