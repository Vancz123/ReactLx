import { useState } from "react";
import './CourseGoal.css';
import ButtonComponent from './ButtonComponent.jsx';
import { EXAMPLES } from "../data/coreConcepts.js";

export default function CourseGoal({ title = 'Software Engineer', description }) {

  //HOOKS DO REACT: USESTATE
  const [myCourse, setmyCourse] = useState();
  //let myCourse = 'Seleccione uma opção:';


  function handleClick(message) {
    setmyCourse(message);
  }

  return (
    <div className="course-goal">
      <h2>{title}</h2>
      <p>{description}</p>
      <menu>
        <ButtonComponent isActive={myCourse === "jsx"} functionForClick={() => handleClick("jsx")}>
          JSX
        </ButtonComponent>
        <ButtonComponent isActive={myCourse === "props"} functionForClick={() => handleClick("props")}>
          Props
        </ButtonComponent>
        <ButtonComponent isActive={myCourse === "state"} functionForClick={() => handleClick("state")}>
          State
        </ButtonComponent>
      </menu>
      <div>
        {!myCourse ? (
          <p>Selecciona uma opção:</p>
        ) : (
          <div>
            <p>{EXAMPLES[myCourse].title}</p>
            <p>{EXAMPLES[myCourse].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
