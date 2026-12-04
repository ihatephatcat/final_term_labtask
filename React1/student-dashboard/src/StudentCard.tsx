export interface StudentProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string
}

export default function StudentCard({
    name,
    id,
    avatar,
    gpa,
    major
}: StudentProps) {
    return (
        <div className="studentCard">

            <div className="studentAvatar">
                {avatar}
            </div>

            <h2>{name}</h2>

            <p>Student ID: {id}</p>
            <p>Major: {major}</p>
            <p>GPA: {gpa}</p>

        </div>
    )
}