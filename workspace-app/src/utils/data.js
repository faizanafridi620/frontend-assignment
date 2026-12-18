import workData from "../../../data/work-items.json"
import peopleData from "../../../data/people-and-clients.json"

export const today = workData.today
export const workItems = workData.items

export const people = peopleData.people
export const client = peopleData.clients

export const peopleMap =Object.fromEntries(
    people.map((people) => [people.initials, people])
)