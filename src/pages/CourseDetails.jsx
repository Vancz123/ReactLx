import { Link, useParams } from "react-router-dom";
import { courses } from "../data/courses.js";

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return (
      <main>
        <h1>Curso não encontrado</h1>
        <Link to="/courses">Voltar à lista de cursos</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <Link to="/courses">Voltar à lista de cursos</Link>
    </main>
  );
}
