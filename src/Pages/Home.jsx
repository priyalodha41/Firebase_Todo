import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../config/firebase/firebase.config";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import {Box,Typography,Button,CircularProgress,Paper,Chip} from "@mui/material";

import { styled } from "@mui/material/styles";
import {Table,TableBody,TableCell,tableCellClasses,TableContainer,TableHead,TableRow} from "@mui/material";

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#1e1b4b",
    color: "#fff",
    fontWeight: 600
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14
  }
}));

const StyledTableRow = styled(TableRow)(() => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "rgba(255,255,255,0.03)"
  },
  "&:hover": {
    backgroundColor: "rgba(99,102,241,0.15)"
  }
}));


const priorityColor = (priority) => {
  switch (priority) {
    case "Low":
      return "success";
    case "Medium":
      return "warning";
    case "High":
      return "error";
    default:
      return "default";
  }
};


const getStatus = (date) => {
  if (!date) return { label: "No Date", color: "default" };

  const today = new Date();
  const due = new Date(date);

  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  if (due < today) return { label: "Overdue", color: "error" };
  if (due.getTime() === today.getTime())
    return { label: "Due Today", color: "warning" };

  return { label: "Upcoming", color: "success" };
};


const Home = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setisLoading] = useState(true);

  const fetchAllTasks = async () => {
    const snapShot = await getDocs(collection(db, "Todos"));

    const allTasks = snapShot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setTasks(allTasks);
    setisLoading(false);
  };

  useEffect(() => {
    fetchAllTasks();
  }, []);

  const handleDelete = async (taskId) => {
    try {
      await deleteDoc(doc(db, "Todos", taskId));
      toast.success("Task deleted successfully!");
      fetchAllTasks();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <>

      <Box sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
        <Typography variant="h4" mb={3} fontWeight={600}>
          All Tasks
        </Typography>

        <TableContainer
          component={Paper}
          sx={{
            background: "#020617",
            borderRadius: 1,
            border: "1px solid rgba(255,255,255,0.08)"
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableCell>No.</StyledTableCell>
                <StyledTableCell>Task Name</StyledTableCell>
                <StyledTableCell>Priority</StyledTableCell>
                <StyledTableCell>Due Date</StyledTableCell>
                <StyledTableCell>Status</StyledTableCell>
                <StyledTableCell align="center">Actions</StyledTableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : tasks.length > 0 ? (
                tasks.map((task, idx) => {
                  const status = getStatus(task.dueDate);

                  return (
                    <StyledTableRow key={task.id}>
                      <StyledTableCell>{idx + 1}</StyledTableCell>

                      <StyledTableCell>{task.name}</StyledTableCell>

                      <StyledTableCell>
                        <Chip
                          label={task.priority}
                          color={priorityColor(task.priority)}
                          size="small"
                        />
                      </StyledTableCell>

                      <StyledTableCell
                        sx={{
                          color:
                            status.color === "error"
                              ? "#ef4444"
                              : "inherit",
                          fontWeight:
                            status.color === "error" ? 600 : 400
                        }}
                      >
                        {task.dueDate || "—"}
                      </StyledTableCell>

                      <StyledTableCell>
                        <Chip
                          label={status.label}
                          color={status.color}
                          size="small"
                        />
                      </StyledTableCell>

                      <StyledTableCell align="center">
                        <Button
                          variant="contained"
                          size="small"
                          sx={{ mr: 1 }}
                          onClick={() => handleDelete(task.id)}
                        >
                          Delete
                        </Button>

                        <Button
                          variant="outlined"
                          color="secondary"
                          size="small"
                          onClick={() =>
                            navigate(`/edit-task/${task.id}`)
                          }
                        >
                          Edit
                        </Button>
                      </StyledTableCell>
                    </StyledTableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No tasks found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
};

export default Home;