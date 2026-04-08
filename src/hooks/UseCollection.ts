import { useEffect, useState } from "react"
import { db } from "../firebase/config"
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore"

interface Item {
  id?: string
  text: string
  done: boolean
}

export const useCollection = (collectionName: string) => {

  const [data, setData] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  // 📥 OBTENER DATOS
  const getData = async () => {
    try {
      console.log("📥 Obteniendo datos...")

      const querySnapshot = await getDocs(collection(db, collectionName))

      const docs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Item[]

      console.log("📦 Datos obtenidos:", docs)

      setData(docs)
      setLoading(false)

    } catch (error) {
      console.error("❌ ERROR REAL:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  // ➕ AGREGAR
  const add = async (item: Item) => {
    try {
      console.log("➕ Agregando a Firebase:", item)

      await addDoc(collection(db, collectionName), item)

      console.log("✅ Guardado correctamente")

      getData() // 🔥 recargar datos

    } catch (error) {
      console.error("❌ Error al agregar:", error)
    }
  }

  // ❌ ELIMINAR
  const remove = async (id: string) => {
    try {
      console.log("🗑 Eliminando:", id)

      await deleteDoc(doc(db, collectionName, id))

      console.log("✅ Eliminado")

      getData()

    } catch (error) {
      console.error("❌ Error al eliminar:", error)
    }
  }

  // 🔄 ACTUALIZAR (toggle done)
  const update = async (id: string, updatedFields: Partial<Item>) => {
    try {
      console.log("✏️ Actualizando:", id, updatedFields)

      await updateDoc(doc(db, collectionName, id), updatedFields)

      console.log("✅ Actualizado")

      getData()

    } catch (error) {
      console.error("❌ Error al actualizar:", error)
    }
  }

  return {
    data,
    loading,
    add,
    remove,
    update
  }
}