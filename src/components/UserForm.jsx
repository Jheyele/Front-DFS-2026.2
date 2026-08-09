import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Box, Button, Container, FormControlLabel, IconButton, Paper, Switch, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, saveUser, updateUser } from "../services/ApiService";


export function UserForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [show, setShow] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        isAdmin: false
    })

    const handleSubmit = async () => {
        if(id) {
            await updateUser(form, id);
        } else {
            await saveUser(form);
        }

        navigate('/');
    }

    const findUserById = async () => {
        const response = await getUserById(id);    
        setForm(response.data);
    }


    useEffect(() => {
        if(id) {
            findUserById();
        }
    },[id])

    return(
        <Container maxWidth="sm" sx={{mt:4}}>
            <Paper elevation={8} sx={{ p: 4 }}>
                <Typography> {id ? "Editar Usuario" : "Cadastro Usuario"} </Typography>
                <TextField 
                    label="Nome"
                    value={form.name}
                    fullWidth
                    margin="normal"
                    onChange={(e) => setForm({...form, name: e.target.value})}
                />
                <TextField 
                    label="Telefone"
                    value={form.phone}
                    fullWidth
                    margin="normal"
                    onChange={(e) => setForm({...form, phone: e.target.value})}
                />
                <TextField 
                    label="E-mail"
                    value={form.email}
                    fullWidth
                    margin="normal"
                    onChange={(e) => setForm({...form, email: e.target.value})}
                />
                <TextField 
                    label="Senha"
                    type={show ? 'text' : 'password'}
                    value={form.password}
                    fullWidth
                    margin="normal"
                    onChange={(e) => setForm({...form, password: e.target.value})}
                    slotProps={{
                            input: {
                            endAdornment: (
                                <IconButton onClick={() => setShow(!show)}>
                                    {show ? <VisibilityOff /> : <Visibility />}
                                </IconButton>),
                            }}}
                />
                <FormControlLabel 
                    label="Admin"
                    control={
                        <Switch checked={form.isAdmin}
                        onChange={(e) => setForm({...form, isAdmin: e.target.checked})}   
                        />
                    }
                />
                <Box>
                    <Button variant="contained" onClick={handleSubmit}> {id ? "Salvar" : "Cadastrar"} </Button>
                </Box>
            </Paper>
        </Container>
    )
}