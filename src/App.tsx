// Importamos React y useState
import React, { useState } from 'react';

// Importamos los componentes de Material UI
import Button from '@mui/material/Button';       // Sustituye <button>
import Avatar from '@mui/material/Avatar';       // Sustituye <img>
import Typography from '@mui/material/Typography'; // Sustituye <h1>
import Stack from '@mui/material/Stack';         // Organiza layout

// Importamos la imagen
import foquita from './assets/foquita.jpg';

function App() {
  const [rascaditas, setRascaditas] = useState(0);

  return (
    // Stack → organiza verticalmente y centra todos los elementos
    <Stack
      direction="column"
      spacing={3}
      justifyContent="center"
      alignItems="center"
      sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}
    >
      {/* Typography → sustituye <h1> */}
      <Typography variant="h3" sx={{ color: '#333' }}>
        Soy una foquita viva y feliz
      </Typography>

      {/* Avatar → sustituye <img> */}
      <Avatar
        alt="imagen de foquita"
        src={foquita}
        sx={{ width: 200, height: 200 }}
      />

      {/* Variantes del botón */}
      <Button variant="text">Variante Text</Button>
      <Button variant="contained">Variante Contained</Button>
      <Button variant="outlined">Variante Outlined</Button>

      {/* Diferentes tamaños */}
      <Button variant="contained" size="small">Pequeño</Button>
      <Button variant="contained" size="medium">Mediano</Button>
      <Button variant="contained" size="large">Grande</Button>

      {/* Combinando variant + size */}
      <Button variant="text" size="large">Texto grande</Button>

      {/* Probando color y estilos personalizados */}
      <Button
        variant="contained"
        size="large"
        color="secondary"
        sx={{
          color: 'white',
          backgroundColor: 'orange',
          '&:hover': { backgroundColor: 'darkorange' },
        }}
        onClick={() => setRascaditas(r => r + 1)}
      >
        Me has hecho {rascaditas} rascaditas
      </Button>

      {/* Botón deshabilitado */}
      <Button variant="outlined" disabled>
        No me puedes tocar :P
      </Button>

      {/* Botón personalizado (usa todas las props aprendidas) */}
      <Button
        variant="contained"
        size="large"
        color="success"
        sx={{
          color: '#fff',
          backgroundColor: '#2e7d32',
          '&:hover': { backgroundColor: '#1b5e20' },
          borderRadius: 3,
          px: 3,
        }}
      >
        Soy un botón personalizado.
      </Button>
    </Stack>
  );
}

export default App;