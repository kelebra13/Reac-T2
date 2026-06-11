import { useState } from "react";
import './TodoList.css';

function TodoList({ listadoInicial }) {
    const [text, setText] = useState("");
    const [tareas, setTareas] = useState(listadoInicial);

    const agregarTarea = () => {
        if (!text.trim()) return;

        const nuevaTarea = {
            id: Date.now(), // ID único para el atributo key
            texto: text,
            completada: false
        };

        setTareas((prevTareas) => [...prevTareas, nuevaTarea]);
        setText(""); 
    };

    const eliminarTarea = (id) => {
        setTareas((prevTareas) => prevTareas.filter((item) => item.id !== id));
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            agregarTarea();
        }
    };

    return (
        <div className="todo-container">
            <h2 className="todo-title">Lista de tareas</h2>

            <div className="todo-input-group">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Escribe tu tarea aquí..."
                    className="todo-input"
                />
                <button onClick={agregarTarea} className="todo-btn-add">
                    Agregar
                </button>
            </div>

            <ul className="todo-list">
                {/* Renderizado dinámico usando .map() con la prop key obligatoria */}
                {tareas.map((item) => (
                    <li key={item.id} className="todo-item">
                        <span className="todo-text">{item.texto}</span>
                        <input
                            onClick={() => eliminarTarea(item.id)}
                            className="todo-checkbox"
                            aria-label="Eliminar tarea"
                            type="checkbox"
                            readOnly
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;