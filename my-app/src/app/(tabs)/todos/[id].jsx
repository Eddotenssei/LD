
import React, { useEffect, useState } from "react";

import { useAuth } from "../../../context/auth-context";

import {
  SafeAreaView,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { GetTodos, UpdateTodo } from "../../../api/todos.api";

export default function TodoDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { token } = useAuth();

  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);

  const {
    data: todos,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: () => GetTodos(token),
  });

  const todo = todos?.find(
    (item) => item._id === id
  );

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setCompleted(todo.completed);
    }
  }, [todo]);

  const updateMutation = useMutation({
    mutationFn: (updatedData) =>
      UpdateTodo(id, updatedData, token),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });

  const handleUpdate = () => {
    if (!title.trim()) {
      return;
    }

    updateMutation.mutate({
      title: title.trim(),
      completed,
    });
  };

  if (isPending) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError) {
    return <Text>Error: {error.message}</Text>;
  }

  if (!todo) {
    return (
      <View style={styles.center}>
        <Text>Todo not found!</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.id}>
          TODO #{todo._id}
        </Text>

        <Text style={styles.label}>
          Todo Title
        </Text>

        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter todo title"
        />

        <Text style={styles.label}>
          Status
        </Text>

        <TouchableOpacity
          style={[
            styles.statusButton,
            {
              backgroundColor: completed
                ? "#DCFCE7"
                : "#FFEDD5",
            },
          ]}
          onPress={() => setCompleted(!completed)}
        >
          <Text
            style={{
              color: completed ? "#16A34A" : "#EA580C",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            {completed ? "Completed" : "Pending"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.updateButton}
          onPress={handleUpdate}
          disabled={updateMutation.isPending}
        >
          {updateMutation.isPending ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.updateButtonText}>
              Save Changes
            </Text>
          )}
        </TouchableOpacity>

        {updateMutation.isSuccess && (
          <Text style={styles.success}>
            Todo updated successfully!
          </Text>
        )}

        {updateMutation.isError && (
          <Text style={styles.error}>
            {updateMutation.error.message}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 16,
    elevation: 3,
  },
  id: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#64748B",
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#475569",
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#F1F5F9",
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    color: "#1E293B",
    marginBottom: 24,
  },
  statusButton: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 24,
  },
  updateButton: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  updateButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  success: {
    color: "#16A34A",
    marginTop: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  error: {
    color: "#DC2626",
    marginTop: 16,
    textAlign: "center",
  },
});
