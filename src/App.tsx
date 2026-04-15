import { useState } from "react";
import { BinaryTree } from "../models/BinaryTree";
import { convertToD3 } from "../data/treeData";
import { TreeView } from "../components/TreeView";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
} from "react-bootstrap";

function App() {
  const [values, setValues] = useState<number[]>([]);
  const [treeData, setTreeData] = useState<any>(null);
  const [inputValue, setInputValue] = useState("");

  // 🔄 reconstruir árbol
  const rebuildTree = (vals: number[]) => {
    const tree = new BinaryTree();
    vals.forEach((v) => tree.insert(v));
    setTreeData(convertToD3(tree.root));
    return tree;
  };

  // ➕ Insertar
  const handleInsert = () => {
    const value = Number(inputValue);
    if (isNaN(value)) return;

    const newValues = [...values, value];
    setValues(newValues);
    rebuildTree(newValues);

    setInputValue("");
  };

  // 🔙 Undo (quitar último)
  const handleUndo = () => {
    const newValues = values.slice(0, -1);
    setValues(newValues);
    rebuildTree(newValues);
  };

  // 🗑️ Borrar todo
  const handleClear = () => {
    setValues([]);
    setTreeData(null);
  };

  // 📊 Recorridos
  const handleInOrder = () => {
    const tree = rebuildTree(values);
    console.log("InOrder:", tree.inOrder().join(" "));
  };

  const handlePreOrder = () => {
    const tree = rebuildTree(values);
    console.log("PreOrder:", tree.preOrder().join(" "));
  };

  const handlePostOrder = () => {
    const tree = rebuildTree(values);
    console.log("PostOrder:", tree.postOrder().join(" "));
  };

  return (
    <Container className="mt-4">
      
      <h4 className="text-center mb-4"> Challenge_8 - Luis Miguel Cruz Maldonado</h4>
      <h1 className="text-center mb-4"> Binary Tree</h1>
      {/* INPUT */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="number"
            placeholder="Ingresa un número"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </Col>

        <Col md="auto">
          <Button variant="primary" onClick={handleInsert}>
            Insertar
          </Button>
        </Col>

        <Col md="auto">
          <Button variant="secondary" onClick={handleUndo}>
            Deshacer
          </Button>
        </Col>

        <Col md="auto">
          <Button variant="danger" onClick={handleClear}>
            Borrar Árbol
          </Button>
        </Col>
      </Row>

      {/* BOTONES RECORRIDO */}
      <Row className="mb-3">
        <Col md="auto">
          <Button variant="info" onClick={handleInOrder}>
            InOrder
          </Button>
        </Col>

        <Col md="auto">
          <Button variant="warning" onClick={handlePreOrder}>
            PreOrder
          </Button>
        </Col>

        <Col md="auto">
          <Button variant="dark" onClick={handlePostOrder}>
            PostOrder
          </Button>
        </Col>
      </Row>

      {/* ÁRBOL */}
      {treeData && <TreeView data={treeData} />}
    </Container>
  );
}

export default App;