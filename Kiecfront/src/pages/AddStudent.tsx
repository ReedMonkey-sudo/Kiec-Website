import { useState } from "react";

interface AddStudentProps {
  addStudent: (data: unknown) => Promise<void>;
  setPage: (page: string) => void;
}

export default function AddStudent({ addStudent, setPage }: AddStudentProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) {
      setError("Please fill all fields");
      return;
    }
    setError("");
    try {
      await addStudent({
        firstName,
        lastName,
        email,
        course: course || undefined,
      });
      setPage("students");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : String(requestError));
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Add Student</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Course</label>
            <input
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Add Student
          </button>
        </form>
        <p className="form-footer">
          <button
            type="button"
            className="link"
            onClick={() => setPage("students")}
          >
            Back to list
          </button>
        </p>
      </div>
    </div>
  );
}
