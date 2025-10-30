import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, TextInput, Button} from "react-native";
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc} from "firebase/firestore";
import { db } from "../firebaseConfig"; // adjust your path

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Function to add a new todo item to Firestore
  async function handleAddTodo() {
    try{
      await addDoc(collection(db, "todos"), {
        title: title,
        description: description,
        completed: false,
    });
    console.log("Todo added successfully");
    setTitle("");
    setDescription("");
     setTodos((prevTodos) => [
      ...prevTodos,
      {
        id: docRef.id, // Firestore gives you the new ID
        title: title,
        description: description,
        completed: false,
      },
    ]);
  }
    catch(error){
      console.error("Error adding todo: ", error);
    }
  }

  async function handleDelete(id:string) {
    try {
      await deleteDoc(doc(db, "todos", id));
      console.log("Todo deleted successfully");
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Error deleting todo: ", error);
    }

  }

  async function handleToggleComplete(id:string, currentStatus:boolean) {
    try {
      const todoRef = doc(db, "todos", id);
      await updateDoc(todoRef, {
        completed: !currentStatus,
      });
      console.log("Todo status updated successfully");

      //this is needed to update the UI/local state
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !currentStatus } : todo
        )
      );
    } catch (error) {
      console.error("Error updating todo status: ", error);
    }
  }

  useEffect(() => {
    async function fetchTodos() {
      try {
        const querySnapshot = await getDocs(collection(db, "todos"));
        const todosList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTodos(todosList);
      } catch (error) {
        console.error("Error fetching todos: ", error);
      }
    }
  
    fetchTodos();
  },[])
 
  return (
    <View>
      <Text>Todo Page</Text>
      <TextInput
        placeholder="title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="description"
        value={description}
        onChangeText={setDescription}
      />
      <Button title="Add Todo" onPress={handleAddTodo} />


      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-white p-4 mb-3 rounded-2xl shadow">
            <Text className="text-lg font-semibold">{item.title}</Text>
            <Text className="text-gray-500">{item.description}</Text>
            <Text className="text-sm text-gray-400">Completed: {item.completed ? "Yes" : "No"}</Text>
            <Button title="Delete" onPress={() => handleDelete(item.id)} />
            <Button title={item.completed ? "Mark Incomplete" : "Mark Complete"} onPress={() => handleToggleComplete(item.id, item.completed)} />
          </View>
        )}
      />

    </View>
  );
}
