// Write your code here
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props

  const title = timelineItemsList.map(eachtitle => ({
    title: eachtitle.title,
  }))

  return (
    <div className="TimelineView-main-container">
      <h1 className="heading">
        MY JOURNEY OF
        <br />
        <span className="custom-heading">CCBP 4.0</span>
      </h1>

      <div className="chrono-container">
        <Chrono mode="VERTICAL" items={title}>
          {timelineItemsList.map(eachItem =>
            eachItem.categoryId === 'COURSE' ? (
              <CourseTimelineCard
                key={eachItem.id}
                courseTimelineCardDetails={eachItem}
              />
            ) : (
              <ProjectTimelineCard
                key={eachItem.id}
                projectTimelineCardDetails={eachItem}
              />
            ),
          )}
        </Chrono>
      </div>
    </div>
  )
}

export default TimelineView

{
  /* const projectCard = timelineItemsList.filter(
    project => project.categoryId === 'PROJECT',
  )

  const courseCard = timelineItemsList.filter(
    course => course.categoryId === 'COURSE',
  ) */
}
