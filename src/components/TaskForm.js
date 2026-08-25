import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
} from "@mui/material";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  addDoc,
  collection,
  serverTimestamp,
  updateDoc,
  doc,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebaseConfig";

const taskSchema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  status: yup.string().required("Status is required"),
  priority: yup.string().required("Priority is required"),
  dueDate: yup.string().required("Due date is required"),
});

function TaskForm({ selectedTask, onTaskCreated }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "Pending",
      priority: "Medium",
      dueDate: "",
    },
  });

  useEffect(() => {
    if (selectedTask) {
      reset({
        title: selectedTask.title,
        description: selectedTask.description,
        status: selectedTask.status,
        priority: selectedTask.priority,
        dueDate: selectedTask.dueDate,
      });
    } else {
      reset({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        dueDate: "",
      });
    }
  }, [selectedTask, reset]);

  const onSubmit = async (data) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        console.log("User is not logged in");
        return;
      }

      if (selectedTask) {
        // UPDATE existing task
        await updateDoc(doc(db, "tasks", selectedTask.id), {
          ...data,
        });

        console.log("Task updated successfully");
      } else {
        // CREATE new task
        await addDoc(collection(db, "tasks"), {
          ...data,
          userId: user.uid,
          createdAt: serverTimestamp(),
        });

        console.log("Task created successfully");
      }

      onTaskCreated();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {selectedTask ? "Edit Task" : "Create Task"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          label="Title"
          InputLabelProps={{ shrink: true }}
          {...register("title")}
          error={!!errors.title}
          helperText={errors.title?.message}
          fullWidth
        />

        <TextField
          label="Description"
          InputLabelProps={{ shrink: true }}
          {...register("description")}
          error={!!errors.description}
          helperText={errors.description?.message}
          multiline
          rows={4}
          fullWidth
        />

        <TextField
          select
          label="Status"
          InputLabelProps={{ shrink: true }}
          {...register("status")}
          error={!!errors.status}
          helperText={errors.status?.message}
          fullWidth
        >
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </TextField>

        <TextField
          select
          label="Priority"
          InputLabelProps={{ shrink: true }}
          {...register("priority")}
          error={!!errors.priority}
          helperText={errors.priority?.message}
          fullWidth
        >
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </TextField>

        <Box>
          <Typography
            variant="caption"
            sx={{
              mb: 0.5,
              display: "block",
              color: "text.secondary",
            }}
          >
            Due Date
          </Typography>

          <TextField
            type="date"
            {...register("dueDate")}
            error={!!errors.dueDate}
            helperText={errors.dueDate?.message}
            fullWidth
          />
        </Box>

        <Button type="submit" variant="contained">
          {selectedTask ? "Update Task" : "Create Task"}
        </Button>
      </Box>
    </Box>
  );
}

export default TaskForm;