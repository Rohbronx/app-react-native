import { useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import TaskItem from "./src/components/TaskItem";
import type { Task } from "./src/types";

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Atualizar o currículo dev",
    done: true,
    createdAt: Date.now() - 2000,
  },
  {
    id: "2",
    title: "Estudar React Native e TypeScript",
    done: false,
    createdAt: Date.now() - 1000,
  },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [draft, setDraft] = useState("");

  const remaining = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks],
  );

  function addTask() {
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [
      { id: String(Date.now()), title, done: false, createdAt: Date.now() },
      ...current,
    ]);
    setDraft("");
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Text style={styles.heading}>Minhas tarefas</Text>
        <Text style={styles.subheading}>
          {remaining === 0
            ? "Tudo concluído por aqui 🎉"
            : `${remaining} ${remaining === 1 ? "tarefa pendente" : "tarefas pendentes"}`}
        </Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            value={draft}
            onChangeText={setDraft}
            placeholder="Nova tarefa..."
            returnKeyType="done"
            onSubmitEditing={addTask}
          />
          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
            onPress={addTask}
            accessibilityRole="button"
            accessibilityLabel="Adicionar tarefa"
          >
            <Text style={styles.addButtonText}>Adicionar</Text>
          </Pressable>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(task) => task.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Nenhuma tarefa ainda. Adicione a primeira acima.
            </Text>
          }
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
  },
  subheading: {
    fontSize: 15,
    color: "#64748b",
    marginTop: 4,
    marginBottom: 20,
  },
  form: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#0f172a",
  },
  addButton: {
    backgroundColor: "#0284c7",
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  addButtonPressed: {
    opacity: 0.8,
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
  list: {
    paddingBottom: 24,
  },
  empty: {
    textAlign: "center",
    color: "#64748b",
    marginTop: 32,
    fontSize: 15,
  },
});
