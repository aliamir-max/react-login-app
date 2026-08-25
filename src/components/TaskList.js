import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Stack,
  Divider,
  Button,
} from "@mui/material";

import {
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebaseConfig";

function TaskList({ refreshTasks, onEditTask }) {
  const [tasks, setTasks] = useState([]);

  // Get tasks from Firestore
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          return;
        }

        const tasksQuery = query(
          collection(db, "tasks"),
          where("userId", "==", user.uid)
        );

        const querySnapshot = await getDocs(tasksQuery);

        const taskData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setTasks(taskData);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, [refreshTasks]);

  // Delete task
  const handleDelete = async (taskId) => {
    try {
      await deleteDoc(doc(db, "tasks", taskId));

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== taskId)
      );

      console.log("Task deleted successfully");
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const priorityColor = {
    Low: "success",
    Medium: "warning",
    High: "error",
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Divider sx={{ mb: 3 }} />

      <Typography variant="h6" sx={{ mb: 2 }}>
        Your Tasks
      </Typography>

      {tasks.length === 0 && (
        <Typography color="text.secondary">
          No tasks yet. Create one above.
        </Typography>
      )}

      <Stack spacing={2}>
        {tasks.map((task) => (
          <Paper key={task.id} variant="outlined" sx={{ p: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600 }}
            >
              {task.title}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              {task.description}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <Chip
                label={task.status}
                size="small"
              />

              <Chip
                label={task.priority}
                size="small"
                color={priorityColor[task.priority] || "default"}
              />

              {task.dueDate && (
                <Chip
                  label={`Due: ${task.dueDate}`}
                  size="small"
                  variant="outlined"
                />
              )}
            </Stack>

            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onEditTask(task)}
              >
                Edit
              </Button>

              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </Button>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}

export default TaskList;