import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Box, Button, Container, IconButton, Paper, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sign } from "../services/ApiService";
import { useAuth } from "../context/AuthContext";


export function LoginPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = async () => {
        const response =  await sign({email: email, password: password});

        if(response.status == 200) {
            login(response.data);
            navigate(`/`);
        }
    }

    return(
        <Box sx={{ display: "flex", alignItems: "center", minHeight: "100vh"  }}>
            <Container maxWidth="xs">
                <Paper elevation={4} sx={{ p: 3 }}> 
                    <Typography> Login </Typography>
                    <TextField 
                        fullWidth
                        label="E-mail"
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <TextField 
                        label="Senha"
                        type={show ? 'text' : 'password'}
                        value={password}
                        fullWidth
                        margin="normal"
                        onChange={(e) => setPassword(e.target.value)}
                        slotProps={{
                                input: {
                                endAdornment: (
                                    <IconButton onClick={() => setShow(!show)}>
                                        {show ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>),
                                }}}
                    />

                <Button fullWidth variant="contained" onClick={handleLogin}> Enter </Button>
                </Paper>
            </Container>

        </Box>
    )
}