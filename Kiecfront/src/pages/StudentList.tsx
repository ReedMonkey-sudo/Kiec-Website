interface Student {
  id: number | string;
  firstName?: string | null;
  middleName?: string | null;
  lastName?: string | null;
  email: string;
  course?: string | null;
}

interface StudentListProps {
  students: Student[];
  loading: boolean;
  error: string | null;
  setPage: (page: string) => void;
  deleteStudent: (id: number | string) => void;
  canCreate: boolean;
  canDelete: boolean;
}

export default function StudentList({
  students,
  loading,
  error,
  setPage,
  deleteStudent,
  canCreate,
  canDelete,
}: StudentListProps) {
  return (
    <div className="students-page">
      <div className="page-header">
        <h1>Student List</h1>
        {canCreate && (
          <button
            className="btn btn-primary"
            onClick={() => setPage("add-student")}
          >
            Add Student
          </button>
        )}
      </div>
      {error && <div className="error">{error}</div>}
      {loading ? (
        <p>Loading students…</p>
      ) : students.length === 0 ? (
        <p className="empty">No students yet. Add your first student.</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>
                  {[s.firstName, s.middleName, s.lastName]
                    .filter(Boolean)
                    .join(" ") || "—"}
                </td>
                <td>{s.email}</td>
                <td>{s.course ?? "—"}</td>
                <td>
                  {canDelete && (
                    <button
                      className="btn-delete"
                      onClick={() => deleteStudent(s.id)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
