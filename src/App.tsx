import React, { useState, useEffect } from "react";
import "./App.css";

type Habit = {
  id: number;
  name: string;
  completed: boolean;
};

const App: React.FC = () => {
  const [habit, setHabit] = useState<string>("");
  const [habits, setHabits] = useState<Habit[]>([]);

  // Cargar hábitos desde localStorage
  useEffect(() => {
    const savedHabits = localStorage.getItem("habits");
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
  }, []);

  // Guardar hábitos en localStorage
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Agregar hábito
  const addHabit = () => {
    if (habit.trim() === "") return;

    const newHabit: Habit = {
      id: Date.now(),
      name: habit,
      completed: false,
    };

    setHabits([...habits, newHabit]);
    setHabit("");
  };

  // Marcar como completado
  const toggleHabit = (id: number) => {
    setHabits(
      habits.map((h) =>
        h.id === id ? { ...h, completed: !h.completed } : h
      )
    );
  };

  // Eliminar hábito
  const deleteHabit = (id: number) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  return (
    <div className="container">
      <h1>📅 App de Hábitos</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Nuevo hábito..."
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
        />
        <button onClick={addHabit}>Agregar</button>
      </div>

      <ul>
        {habits.map((h) => (
          <li key={h.id} className={h.completed ? "completed" : ""}>
            <span onClick={() => toggleHabit(h.id)}>
              {h.name}
            </span>

            <button onClick={() => deleteHabit(h.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;