import React from 'react';
import { Box, Button, Typography, Container } from '@mui/material';
import backdrop from '../../assets/backdrop.jpg';
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
    const navigate = useNavigate();
    
    const options = [
        { name: 'PERSONAGENS', path: '/characters' },
        { name: 'FEITIÇOS', path: '/spells' },
        { name: 'LIVROS', path: '/books' },
    ];

    const handleOptionClick = (path: string) => {
      navigate(path);
    };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',

        backgroundImage: `
          linear-gradient(
            rgba(16, 12, 36, 0.8),
            rgba(0, 0, 0, 0.9)
          ),
          url(${backdrop})
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',

        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography 
          variant="h2"
          gutterBottom
          sx={{
            color: '#E0E0E0',
            textShadow: '0 0 10px rgba(0, 255, 255, 0.4)',
            mb: 6,
            fontWeight: 700,
          }}
        >
          Bem-vindo ao Universo Mágico de Harry Potter!
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 3, sm: 5 },
            justifyContent: 'center',
            width: '100%',
            maxWidth: '450px',
            mx: 'auto',
          }}
        >
          {options.map((option) => (
            <Button
              key={option.name}
              variant="contained"
              color="success"
              size="large"
              onClick={() => handleOptionClick(option.path)}
              sx={{
                padding: '18px 35px',
                fontSize: '1.3rem',
                fontWeight: 'bold',
                borderRadius: '8px',
                width: { xs: '100%', sm: 'auto' },
                '&:hover': {
                  transform: 'scale(1.08)',
                  transition: 'transform 0.3s ease-in-out',
                  boxShadow: '0 0 20px rgba(0, 255, 0, 0.8)',
                  backgroundColor: 'success.dark',
                },
              }}
            >
              {option.name}
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
