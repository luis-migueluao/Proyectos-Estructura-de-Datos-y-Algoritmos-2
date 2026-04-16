import { useState } from "react";
import type { JSX } from "react";
import { useAuthContext } from "../Context/AuthContext";
import { useFilesContext } from "../Context/FilesContext";
import { useNavigate } from "react-router-dom";
import { Button, Container, Form } from "react-bootstrap";
import "../styles/Home.css";
import { TreeNode } from "../models/TreeNode";

const Home = () => {
  const { user, logout } = useAuthContext();
  const { root, createItem, deleteItem, renameItem, loading } = useFilesContext();
  const navigate = useNavigate();

  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [newItemName, setNewItemName] = useState("");
  const [newItemType, setNewItemType] = useState<"file" | "folder">("folder");
  const [renamingNodeId, setRenamingNodeId] = useState<string | null>(null);
  const [renamingValue, setRenamingValue] = useState("");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const toggleExpand = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const handleCreateItem = () => {
    const parentId = selectedNodeId || root?.id;
    if (!parentId || !newItemName.trim()) return;

    createItem(parentId, newItemName, newItemType);
    setNewItemName("");
    setNewItemType("folder");
  };

  const handleRename = (nodeId: string) => {
    if (!renamingValue.trim()) return;
    renameItem(nodeId, renamingValue);
    setRenamingNodeId(null);
    setRenamingValue("");
  };

  const handleDeleteItem = (nodeId: string) => {
    if (window.confirm("¿Está seguro que desea eliminar este elemento?")) {
      deleteItem(nodeId);
    }
  };

  const renderTreeNode = (node: TreeNode | null, depth: number = 0): JSX.Element => {
    if (!node) return <></>;

    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children.length > 0;
    const isSelected = selectedNodeId === node.id;
    const isRenaming = renamingNodeId === node.id;

    return (
      <div key={node.id} className="tree-item" style={{ marginLeft: `${depth * 20}px` }}>
        <div
          className={`tree-node ${isSelected ? "selected" : ""} ${node.type}`}
          onClick={() => setSelectedNodeId(node.id)}
        >
          {node.type === "folder" && hasChildren && (
            <span
              className={`expand-icon ${isExpanded ? "expanded" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand(node.id);
              }}
            >
              ▶
            </span>
          )}
          {node.type === "folder" && !hasChildren && (
            <span className="expand-icon empty">▶</span>
          )}

          <span className={`icon ${node.type}`}>
            {node.type === "folder" ? "📁" : "📄"}
          </span>

          {isRenaming ? (
            <input
              autoFocus
              value={renamingValue}
              onChange={(e) => setRenamingValue(e.target.value)}
              onBlur={() => handleRename(node.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleRename(node.id);
                if (e.key === "Escape") setRenamingNodeId(null);
              }}
              onClick={(e) => e.stopPropagation()}
              className="rename-input"
            />
          ) : (
            <span className="node-title">{node.title}</span>
          )}

          <div className="node-actions">
            <button
              className="action-btn rename"
              onClick={(e) => {
                e.stopPropagation();
                setRenamingNodeId(node.id);
                setRenamingValue(node.title);
              }}
              title="Renombrar"
            >
              ✎
            </button>
            {node.id !== root?.id && (
              <button
                className="action-btn delete"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteItem(node.id);
                }}
                title="Eliminar"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {node.type === "folder" && isExpanded && hasChildren && (
          <div className="tree-children">
            {node.children.map((child) => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <Container fluid className="home-container">
      <div className="home-header">
        <h1>Parcial 2 - Luis Miguel Cruz Maldonado </h1>
        <div className="header-info">
          <span className="user-email">👤 {user?.email}</span>
          <Button variant="outline-danger" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Cargando tus archivos...</p>
        </div>
      ) : (

      <div className="home-content">
        <div className="sidebar">
          <h3>Crear Nuevo</h3>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Nombre del archivo/carpeta"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCreateItem();
                }}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Tipo</Form.Label>
              <Form.Select
                value={newItemType}
                onChange={(e) => setNewItemType(e.target.value as "file" | "folder")}
              >
                <option value="folder">📁 Carpeta</option>
                <option value="file">📄 Archivo</option>
              </Form.Select>
            </Form.Group>

            <Button
              variant="primary"
              className="w-100 mb-3"
              onClick={handleCreateItem}
              disabled={!newItemName.trim()}
            >
              Crear
            </Button>
          </Form>

          {selectedNodeId && selectedNodeId !== root?.id && (
            <div className="selected-info">
              <h5>Seleccionado:</h5>
              <p className="selected-name">{selectedNodeId}</p>
            </div>
          )}
        </div>

        <div className="tree-container">
          <div className="tree-content">
            {root && (
              <div>
                <h4 className="tree-title">{root.title}</h4>
                <div className="tree-items">
                  {root.children.length === 0 ? (
                    <p className="empty-message">No tienes carpetas ni archivos aún</p>
                  ) : (
                    root.children.map((child) => renderTreeNode(child, 0))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </Container>
  );
};

export default Home;
