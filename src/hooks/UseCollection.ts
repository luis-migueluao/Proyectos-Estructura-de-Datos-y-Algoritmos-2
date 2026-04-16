import { useEffect, useState } from "react"
import { db } from "../firebase/config"
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  query,
  QueryConstraint
} from "firebase/firestore"

export const useCollection = (collectionName: string, filters?: QueryConstraint[]) => {

  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filtersKey, setFiltersKey] = useState<string>(JSON.stringify(filters));

  // OBTENER DATOS
  const getData = async () => {
    try {
      console.log("Obteniendo datos...")

      let querySnapshot;
      if (filters && filters.length > 0) {
        const q = query(collection(db, collectionName), ...filters);
        querySnapshot = await getDocs(q);
      } else {
        querySnapshot = await getDocs(collection(db, collectionName));
      }

      const docs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      console.log("Datos obtenidos:", docs)

      setData(docs)
      setLoading(false)

    } catch (error) {
      console.error("ERROR:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    const newKey = JSON.stringify(filters);
    if (newKey !== filtersKey) {
      setFiltersKey(newKey);
      getData();
    }
  }, [filtersKey, filters])

  // AGREGAR
  const setData_firestore = async (docId: string | null, item: any) => {
    try {
      console.log("Guardando en Firebase:", item, "DocId:", docId)

      let resultId: string | null = null;

      if (docId) {
        // Actualizar documento existente
        await updateDoc(doc(db, collectionName, docId), item)
        console.log("Documento actualizado en Firestore:", docId)
        resultId = docId;
      } else {
        // Crear nuevo documento
        const docRef = await addDoc(collection(db, collectionName), item)
        console.log("Documento creado en Firestore con ID:", docRef.id)
        resultId = docRef.id;
      }

      // Esperar y recargar
      await new Promise(resolve => setTimeout(resolve, 300));
      await getData()

      return resultId;

    } catch (error) {
      console.error("Error al guardar:", error)
      return null;
    }
  }

  // ELIMINAR
  const remove = async (id: string) => {
    try {
      console.log("Eliminando:", id)

      await deleteDoc(doc(db, collectionName, id))

      console.log("Eliminado")

      getData()

    } catch (error) {
      console.error("Error al eliminar:", error)
    }
  }

  // ACTUALIZAR
  const update = async (id: string, updatedFields: any) => {
    try {
      console.log("Actualizando:", id, updatedFields)

      await updateDoc(doc(db, collectionName, id), updatedFields)

      console.log("Actualizado")

      getData()

    } catch (error) {
      console.error("Error al actualizar:", error)
    }
  }

  return {
    data,
    loading,
    setData: setData_firestore,
    remove,
    update
  }
}