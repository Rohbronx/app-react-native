import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Task } from "../types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <View style={styles.row}>
      <Pressable
        style={styles.main}
        onPress={() => onToggle(task.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.done }}
        accessibilityLabel={task.title}
      >
        <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
          {task.done ? <Text style={styles.checkmark}>✓</Text> : null}
        </View>
        <Text style={[styles.title, task.done && styles.titleDone]}>
          {task.title}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => onDelete(task.id)}
        accessibilityRole="button"
        accessibilityLabel={`Excluir tarefa ${task.title}`}
        hitSlop={8}
      >
        <Text style={styles.delete}>Excluir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#94a3b8",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: "#0284c7",
    borderColor: "#0284c7",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: "#0f172a",
  },
  titleDone: {
    color: "#94a3b8",
    textDecorationLine: "line-through",
  },
  delete: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "600",
  },
});
