import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useSelector } from "react-redux";

import Header from "../layout/Header";
import Sidebar from "../layout/Sidebar";
import menuItems from "../utils/data/menuItems";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function TaskPage() {
  const { user } = useSelector((state) => state.user);

  const [showForm, setShowForm] = useState(false);
  const [refreshTasks, setRefreshTasks] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setShowForm(true);
  };

  const handleTaskCreated = () => {
    setRefreshTasks(!refreshTasks);
    setSelectedTask(null);
    setShowForm(false);
  };

  return (
    <>
      <Header
        companyName="FAZ Tec"
        userName={user?.fullName || user?.email || "Ali"}
        searchPlaceholder="Search employees..."
        appBarSx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
        toolbarSx={{
          display: "flex",
          justifyContent: "space-between",
        }}
        logoSectionSx={{
          display: "flex",
          alignItems: "center",
        }}
        searchSx={{
          backgroundColor: "background.paper",
          borderRadius: 1,
          width: "300px",
        }}
        userSectionSx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      />

      <Sidebar
        menuItems={menuItems}
        drawerSx={{
          width: 240,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            top: "64px",
            height: "calc(100% - 64px)",
          },
        }}
        listItemButtonSx={(isActive) => ({
          "&:hover": {
            backgroundColor: "action.hover",
          },

          "&.Mui-selected": {
            backgroundColor: "primary.light",
            borderRight: "3px solid",
            borderRightColor: "primary.main",
          },
        })}
        listItemIconSx={(isActive) => ({
          color: isActive ? "primary.main" : "inherit",
        })}
        listItemTextSx={(isActive) => ({
          color: isActive ? "primary.main" : "inherit",
          "& .MuiTypography-root": {
            fontWeight: isActive ? 600 : 400,
          },
        })}
      />

      <Box
        sx={{
          marginLeft: "240px",
          marginTop: "64px",
          padding: 3,
          backgroundColor: "background.default",
          minHeight: "calc(100vh - 64px)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5">
            Task Manager
          </Typography>

          <Button
            variant="contained"
            onClick={() => {
              setSelectedTask(null);
              setShowForm(true);
            }}
          >
            Add Task
          </Button>
        </Box>

        {showForm && (
          <TaskForm
            selectedTask={selectedTask}
            onTaskCreated={handleTaskCreated}
          />
        )}

        <TaskList
          refreshTasks={refreshTasks}
          onEditTask={handleEditTask}
        />
      </Box>
    </>
  );
}

export default TaskPage;