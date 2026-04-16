import { createContext, useContext, useEffect, useState,  } from "react";
import type { ReactNode } from "react";
import { where } from "firebase/firestore";
import { TreeNode } from "../models/TreeNode";
import { useAuthContext } from "./AuthContext";
import { useCollection } from "../hooks/UseCollection";

interface FilesContextType {
  root: TreeNode | null;
  createItem: (parentId: string, title: string, type: "file" | "folder") => void;
  deleteItem: (id: string) => void;
  renameItem: (id: string, newTitle: string) => void;
  getItemById: (id: string) => TreeNode | null;
  loading: boolean;
}

const FilesContext = createContext<FilesContextType | null>(null);

export const useFilesContext = () => {
  const context = useContext(FilesContext);
  if (!context) throw new Error("FilesContext error");
  return context;
};

export const FilesProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuthContext();
  const [root, setRoot] = useState<TreeNode | null>(null);
  const [docId, setDocId] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Obtener datos solo del usuario actual
  const filters = user ? [where("userId", "==", user.uid)] : [];
  const { data: filesData, setData: setFilesData } = useCollection("files", filters);

  // Inicializar root cuando cambia el usuario
  useEffect(() => {
    if (!user) {
      setRoot(null);
      setDocId(null);
      setIsInitialized(true);
      return;
    }

    if (filesData && filesData.length > 0) {
      // Cargar desde Firestore
      const fileData = filesData[0];
      const loadedRoot = TreeNode.fromJSON(fileData.data);
      setRoot(loadedRoot);
      setDocId(fileData.id);
      console.log("Datos cargados de Firestore para usuario:", user.email, "DocId:", fileData.id);
    } else {
      // Crear root nuevo para este usuario
      const newRoot = new TreeNode("Mi Almacenamiento", "folder", "/", user.email || "anonymous");
      setRoot(newRoot);
      setDocId(null);
      console.log("Nuevo árbol creado para usuario:", user.email, "- guardando en Firestore");
      
      // Guardar inmediatamente el root
      guardarEnFirestore(newRoot, null, user.uid, user.email || "anonymous");
    }
    setIsInitialized(true);
  }, [user, filesData]);

  const createItem = (parentId: string, title: string, type: "file" | "folder") => {
    if (!root || !user) return;

    const parent = root.findById(parentId);
    if (!parent) {
      console.error("Parent not found");
      return;
    }

    const newItem = new TreeNode(
      title,
      type,
      `${parent.path}${title}/`,
      user.email || "anonymous",
      parentId
    );

    try {
      parent.addChild(newItem);
      console.log("Item creado:", title);
      
      const updatedRoot = TreeNode.fromJSON(root.toJSON());
      setRoot(updatedRoot);
      
      // Guardar con el docId actual
      guardarEnFirestore(updatedRoot, docId, user.uid, user.email || "anonymous");
    } catch (error) {
      console.error("Error al crear item:", error);
    }
  };

  const deleteItem = (id: string) => {
    if (!root || id === root.id) return;

    const parent = findParent(root, id);
    if (parent) {
      parent.removeChild(id);
      console.log("Item eliminado de la UI:", id);
      
      const updatedRoot = TreeNode.fromJSON(root.toJSON());
      setRoot(updatedRoot);
      
      // Guardar inmediatamente en Firestore
      if (docId && user) {
        console.log("Eliminando del Firestore y guardando árbol actualizado...");
        guardarEnFirestore(updatedRoot, docId, user.uid, user.email || "anonymous");
      }
    }
  };

  const renameItem = (id: string, newTitle: string) => {
    if (!root) return;

    const item = root.findById(id);
    if (item) {
      item.title = newTitle;
      console.log("Item renombrado:", newTitle);
      
      const updatedRoot = TreeNode.fromJSON(root.toJSON());
      setRoot(updatedRoot);
      
      guardarEnFirestore(updatedRoot, docId, user?.uid || "", user?.email || "anonymous");
    }
  };

  const getItemById = (id: string) => {
    if (!root) return null;
    return root.findById(id);
  };

  const findParent = (node: TreeNode, targetId: string): TreeNode | null => {
    for (const child of node.children) {
      if (child.id === targetId) return node;
      const found = findParent(child, targetId);
      if (found) return found;
    }
    return null;
  };

  const guardarEnFirestore = async (
    rootToSave: TreeNode,
    currentDocId: string | null,
    userId: string,
    userEmail: string
  ) => {
    try {
      console.log("Guardando en Firestore...", {
        titulo: rootToSave.title,
        docId: currentDocId,
        userId,
        userEmail
      });

      const newDocId = await setFilesData(currentDocId, {
        data: rootToSave.toJSON(),
        userId,
        userEmail
      });

      // Si se crea un nuevo documento, capturar su ID
      if (!currentDocId && newDocId) {
        console.log("Nuevo DocId capturado:", newDocId);
        setDocId(newDocId);
      }

      console.log("Guardado en Firestore correctamente");
    } catch (error) {
      console.error("Error al guardar en Firestore:", error);
    }
  };

  return (
    <FilesContext.Provider
      value={{
        root,
        createItem,
        deleteItem,
        renameItem,
        getItemById,
        loading: !isInitialized,
      }}
    >
      {children}
    </FilesContext.Provider>
  );
};
