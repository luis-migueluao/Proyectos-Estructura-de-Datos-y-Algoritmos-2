import { useState } from "react";
import { useTasks } from "../Context/TasksContext";
import { useAuthContext } from "../Context/AuthContext";

import { Container, Card, Button, Form, Row, Col } from "react-bootstrap";

const Tasks = () => {
  const { tasks, addTask, deleteTask, toggleTask, updateTask } = useTasks();
  const { user, logout } = useAuthContext();

  const [text, setText] = useState("");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // CREATE
  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  // EDIT
  const handleEdit = (task) => {
    setEditId(task.id);
    setEditText(task.text);
  };

  // SAVE EDIT
  const handleUpdate = () => {
    if (!editText.trim()) return;

    updateTask(editId, editText);
    setEditId(null);
    setEditText("");
  };

  return (
    <Container className="py-4">

      {/* HEADER */}
      <Card className="p-3 mb-3 bg-dark text-white">
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="m-0">📝 TASKS</h4>

          <div className="d-flex gap-3 align-items-center">
            <span>{user?.email}</span>
            <Button variant="outline-light" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </Card>

      {/* CREATE TASK */}
      <Card
        className="p-3 mb-3"
      >
        <Row className="g-2">
          <Col>
            <Form.Control
              value={text}
              placeholder="Nueva tarea"
              onChange={(e) => setText(e.target.value)}
            />
          </Col>

          <Col xs="auto">
            <Button onClick={handleAdd}>Agregar</Button>
          </Col>
        </Row>
      </Card>

      {/* LIST */}
      {tasks.length === 0 ? (
        <p>No hay tareas aún</p>
      ) : (
        tasks.map((task) => (
          <Card
            key={task.id}
            className="mb-2 p-3"          >
            {editId === task.id ? (
              // EDIT MODE
              <Row className="g-2 align-items-center">
                <Col>
                  <Form.Control
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                </Col>

                <Col xs="auto">
                  <Button variant="success" onClick={handleUpdate}>
                    Guardar
                  </Button>
                </Col>

                <Col xs="auto">
                  <Button variant="secondary" onClick={() => setEditId(null)}>
                    Cancelar
                  </Button>
                </Col>
              </Row>
            ) : (
              // VIEW MODE
              <div className="d-flex justify-content-between align-items-center">

                <div>
                  <span style={{
                    textDecoration: task.done ? "line-through" : "none"
                  }}>
                    {task.text} {task.done ? "✅" : "❌"}
                  </span>
                </div>

                <div className="d-flex gap-2">
                  <Button
                    variant={task.done ? "warning" : "success"}
                    onClick={() => toggleTask(task.id, task.done)}
                  >
                    {task.done ? "Desmarcar" : "Completar"}
                  </Button>

                  <Button
                    variant="info"
                    onClick={() => handleEdit(task)}
                  >
                    Editar
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => deleteTask(task.id)}
                  >
                    Eliminar
                  </Button>
                </div>

              </div>
            )}
          </Card>
        ))
      )}

    </Container>
  );
};

export default Tasks;