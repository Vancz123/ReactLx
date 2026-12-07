import { useState } from "react";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";
import { objectives, cGoalsData } from "../data/ourData.js";
import CardBox from "../components/cards/CardBox.jsx";
import CourseGoal from "../components/CourseGoal.jsx";
import FirstComponent from "../components/FirstComponent.jsx";
import MainGoal from "../components/MainGoal.jsx";

export default function Homepage() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <h1>As minhas funcionalidades</h1>
      <FirstComponent />
      <CourseGoal {...cGoalsData} />
      <section className="objectives" aria-label="Objetivos">
        {objectives.map((objective) => (
          <MainGoal key={objective} objective={objective} />
        ))}
      </section>
      <CardBox />
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h2>Vamos começar React em SD</h2>
          <p>Explora os componentes e conceitos apresentados nesta página.</p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((previousCount) => previousCount + 1)}
        >
          Count is {count}
        </button>
      </section>
    </main>
  );
}