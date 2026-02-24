import { collection, addDoc } from "firebase/firestore";
import { useState } from "react";
import { db } from "../config/firebase/firebase.config";
import toast from "react-hot-toast";
import {
  Box,TextField,Button,MenuItem,FormControl,InputLabel,Select,Typography,Paper
} from "@mui/material";
import { useNavigate } from "react-router";

const AddTask = () => {
  const [task, setTask] = useState({
    name: "",
    priority: "",
    dueDate: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
     setErrors({ ...errors, [e.target.name]: "" });
  };
  const [errors, setErrors] = useState({});

    const validate = () => {
    let newErrors = {};

    if (!task.name.trim())
      newErrors.name = "Task name is required";

    if (!task.priority)
      newErrors.priority = "Select priority";

    if (!task.dueDate)
      newErrors.dueDate = "Select due date";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const handleAddData = async (e) => {
    e.preventDefault();

      if (!validate()) return;

    try {
      const docRef = await addDoc(collection(db, "Todos"), task);

      if (docRef.id) {
        toast.success("Task Added Successfully!!");
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      toast.error("Error adding task");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#020617)"
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 4,
          width: 380,
          backdropFilter: "blur(15px)",
          background: "rgba(30,41,59,0.7)"
        }}
      >
        <Typography variant="h4" mb={3} textAlign="center">
          Add Task
        </Typography>

        <Box component="form" onSubmit={handleAddData}>
          <TextField
            label="Task Name"
            name="name"
            value={task.name}
            onChange={handleChange}
            fullWidth
            margin="normal"
            error={!!errors.name}
            helperText={errors.name}
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Priority</InputLabel>
            <Select
              name="priority"
              value={task.priority}
              label="Priority"
              onChange={handleChange}
              error={!!errors.priority}
            >
              <MenuItem value="">Select Priority</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="High">High</MenuItem>
            </Select>
              {errors.priority && (
              <Typography color="error" fontSize={13} mt={0.5}>
                {errors.priority}
              </Typography>
            )}
          </FormControl>
          <TextField
          label="Due Date"
            type="date"
            name="dueDate"
            value={task.dueDate}
            onChange={handleChange}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            error={!!errors.dueDate}
            helperText={errors.dueDate}
          />
           <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Add Task
        </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddTask;