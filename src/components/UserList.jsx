import { Avatar, Box, Button, Card, CardContent, Grid, IconButton, Switch, TextField, Typography } from "@mui/material";
import axios from "axios"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { PersonAdd } from "@mui/icons-material";
import { Header } from "./Header";
import { deleteUser, getAllUsers } from "../services/ApiService";
import { useAuth } from "../context/AuthContext";

export function UserList() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const { data } = useAuth();

    const findAllUsers = async () => {
        const response = await getAllUsers();
        setUsers(response.data);
    }

    useEffect(() => {
        findAllUsers();
    },[])


    const handleDelete = async (id) => {
        if(window.confirm("Deseja realmente excluir o usuario?")){
            await deleteUser(id);
            findAllUsers(); 
        }
         
    }

    const filteredUsers = users.filter((user) => 
        [user.name, user.email, user.phone].some((field) =>
            field.toLowerCase().includes(search.toLowerCase())
        )
       )

    return (
        <>
            <Header />
            <Typography variant="body1"> Usuarios </Typography>
            <IconButton color="success" onClick={() => navigate('/save-user')}>
                <PersonAdd />
            </IconButton>
            <TextField 
                label="Buscar..."
                value={search}
                fullWidth
                margin="normal"
                size="small"
                onChange={(e) => setSearch(e.target.value)}
            />
            <Grid container spacing={3}>
                {filteredUsers.map(user => (
                    <Grid key={user.id} sx={{flexGrow: 1, flexBasis: 0, maxWidth: 300, minWidth: 250}}>
                        <Card sx={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                                <Avatar
                                    alt={user.name}
                                    src={`https://i.pravatar.cc/150?u=${user.name}`}
                                    // src={`https://test.com`}
                                    sx={{ width: 52, height: 52, m: 2}}
                                />
                                <Typography variant="h6">{user.name}</Typography>
                            </Box>
                            <CardContent>
                                <Typography variant="body2">{user.name}</Typography>
                                <Typography variant="body2">{user.phone}</Typography>
                                <Typography variant="body2">{user.email}</Typography>
                                <Typography variant="body2">
                                    <Switch checked={user.isAdmin}/>
                                </Typography>
                            </CardContent>
                            <Box style={{ display: "flex", justifyContent: "flex-end", padding: 8 }}>
                                <IconButton disabled={!(user.id === data.userId)} color="primary" onClick={() => navigate(`/edit-user/${user.id}`)}>
                                    <EditIcon />
                                </IconButton>
                                <IconButton color="error" onClick={() => handleDelete(user.id)}>
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </>
    )
}