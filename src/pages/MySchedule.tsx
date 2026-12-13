import { Link } from "react-router-dom";
import type { Course } from "../Course";

interface Props {
  schedule: Course[];
  onDrop: (id: string) => void;
}

export default function MySchedule({ schedule, onDrop }: Props) {
  const total = schedule.reduce((sum, c) => sum + c.credits, 0);

  return (
    <>
      <h1 className="page-title mb-4">My Schedule</h1>

      {schedule.length === 0 ? (
        <p>
          You have not added any courses yet. <Link to="/">Browse Courses</Link>
        </p>
      ) : (
        <>
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Number</th>
                <th>Name</th>
                <th>Credits</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((c) => (
                <tr key={c.id}>
                  <td>{c.number}</td>
                  <td>
                    <Link to={`/courses/${c.id}`}>{c.name}</Link>
                  </td>
                  <td>{c.credits}</td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDrop(c.id)}
                    >
                      Drop
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fw-bold">Total credits: {total}</p>
        </>
      )}
    </>
  );
}
