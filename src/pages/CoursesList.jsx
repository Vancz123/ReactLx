import { Link } from "react-router-dom";
import { courses } from "../data/courses.js";

export default function CoursesList() {
    return (
        <main>
            <h1>Lista de Cursos</h1>
            <ul>
                {courses.map((course) => (
                    <li key={course.id}>
                        <Link to={`/courses/${course.id}`}>{course.title}</Link>
                    </li>
                ))}
            </ul>
            <Link to="/">Voltar à página inicial</Link>
        </main>
    );
}
