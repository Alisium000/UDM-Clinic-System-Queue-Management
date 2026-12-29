import { CalendarDays, MapPin, Megaphone } from 'lucide-react'
import { clinicEvents } from './fixtures.js'

export function PatientEvents() {
  return (
    <div className="patient-page patient-events">
      <p className="patient-page-intro">
        Fictional clinic events and announcements for student preview. Event details here are
        examples, not current campus notices.
      </p>
      <div className="patient-event-list">
        {clinicEvents.map((event) => (
          <article className="patient-event" key={event.id}>
            <div className="patient-event__icon" aria-hidden="true">
              <Megaphone size={20} />
            </div>
            <div className="patient-event__content">
              <div className="patient-event__heading">
                <h2>{event.title}</h2>
                <span
                  className={`patient-event__status patient-event__status--${event.status.toLowerCase()}`}
                >
                  {event.status}
                </span>
              </div>
              <p>{event.description}</p>
              <ul>
                <li>
                  <CalendarDays size={16} aria-hidden="true" />
                  {event.date}
                </li>
                <li>
                  <MapPin size={16} aria-hidden="true" />
                  {event.location}
                </li>
              </ul>
              <small>{event.notice}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
