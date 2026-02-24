import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { db } from "../config/firebase/firebase.config";
import toast from "react-hot-toast";

import {Box,TextField,Button,MenuItem,FormControl,InputLabel,Select,Typography,Paper, CircularProgress
} from "@mui/material";

const EditTask = () => {
  const [task, setTask] = useState({
    name: "",
    priority: "",
    dueDate: ""
  });

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { id } = useParams();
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

  useEffect(() => {
    const fetchSingleTask = async () => {
      try {
        const docRef = await getDoc(doc(db, "Todos", id));

        if (!docRef.exists()) {
          throw new Error("Task not found");
        }

        setTask(docRef.data());
        setLoading(false);
      } catch (error) {
        toast.error(error.message);
        navigate("/");
      }
    };

    fetchSingleTask();
  }, [id]);

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
     setErrors({ ...errors, [e.target.name]: "" });
  };


  const handleEditData = async (e) => {
    e.preventDefault();

     if (!validate()) return;

    try {
      await updateDoc(doc(db, "Todos", id), task);
      toast.success("Task Updated Successfully!");
      navigate("/");
    } catch (err) {
      toast.error("Update failed");
    }
  };

  if (loading)
    return (
      <Box sx={{ height: "100vh", display: "grid", placeItems: "center" }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg,#020617,#0f172a,#020617)"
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
          Edit Task
        </Typography>

        <Box component="form" onSubmit={handleEditData}>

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
            Update Task
          </Button>

        </Box>
      </Paper>
    </Box>
  );
};

export default EditTask;