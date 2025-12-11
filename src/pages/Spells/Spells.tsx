import React, { useState, useEffect } from 'react';
import { 
    Box, 
    Typography, 
    Container, 
    CircularProgress, 
    Card, 
    CardContent, 
    Grid,
    Alert,
    Stack, 
    IconButton
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home'; 
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import backdrop from '../../assets/backdrop.jpg'; 

interface Spell {
    spell: string; 
    use: string;   
}

const MAGIC_GOLD = '#FFC300';
const BRIGHT_GOLD = '#FFD700'; 
const PRIMARY_TEXT_COLOR = '#E0E0E0'; 
const PRIMARY_BG_COLOR = '#1C1C1C';

const API_URL = 'https://potterapi-fedeperin.vercel.app/pt/spells';

const StyledTitle = styled(Typography)(({ theme }) => ({
    marginBottom: theme.spacing(5),
    fontWeight: 700,
    color: BRIGHT_GOLD,
    textShadow: `0 0 10px ${BRIGHT_GOLD}`,
}));

const Spells: React.FC = () => {
    const navigate = useNavigate(); 
    const [spells, setSpells] = useState<Spell[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const handleGoHome = () => {
        navigate('/');
    };

    useEffect(() => {
        const fetchSpells = async () => {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(`Erro HTTP! Status: ${response.status} - ${response.statusText}`);
                }

                const data: Spell[] = await response.json();
                
                const filteredData = data.filter(s => s.spell && s.use);
                
                setSpells(filteredData);
            } catch (e) {
                if (e instanceof Error) {
                    setError(e.message);
                } else {
                    setError("Ocorreu um erro desconhecido ao buscar os feitiços.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchSpells();
    }, []);

    if (loading) {
        return (
            <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '100vh', 
                backgroundColor: PRIMARY_BG_COLOR 
            }}>
                <CircularProgress sx={{ color: BRIGHT_GOLD }} /> 
                <Typography mt={2} color={PRIMARY_TEXT_COLOR}>Carregando...</Typography>
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ p: 4, minHeight: '100vh', backgroundColor: PRIMARY_BG_COLOR }}>
                <Alert severity="error"> Falha ao carregar dados dos feitiços: {error}</Alert>
            </Box>
        );
    }

    return (
        <Box 
            sx={{ 
                minHeight: '100vh', 
                width: '100%',
                color: PRIMARY_TEXT_COLOR, 
                py: 6,
                backgroundImage: `
                    linear-gradient(
                        rgba(16, 12, 36, 0.85),
                        rgba(0, 0, 0, 0.95)
                    ),
                    url(${backdrop})
                `,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'fixed',
            }}
        >
            <Container maxWidth="md">

                <Stack 
                    direction="row" 
                    alignItems="center" 
                    justifyContent="flex-start" 
                    spacing={1} 
                    sx={{ mb: 4 }}
                >
                    <IconButton 
                        aria-label="voltar para a home" 
                        onClick={handleGoHome}
                        sx={{
                            color: MAGIC_GOLD,
                            '&:hover': {
                                backgroundColor: 'rgba(255, 195, 0, 0.1)',
                            }
                        }}
                    >
                        <HomeIcon fontSize="large" />
                    </IconButton>

                    <Typography 
                        variant="button" 
                        onClick={handleGoHome} 
                        sx={{
                            color: MAGIC_GOLD, 
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            '&:hover': {
                                textDecoration: 'underline'
                            }
                        }}
                    >
                        Voltar para o Início
                    </Typography>
                </Stack>

                <StyledTitle variant="h3" component="h1" align="center">
                    Lista de Feitiços
                </StyledTitle>

                <Grid container spacing={2} sx={{ display: 'flex', flexDirection: 'column' }}>
                    {spells.map((spell, index) => (
                        <Grid item xs={12} key={index}>
                            <Card 
                                sx={{ 
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    color: PRIMARY_TEXT_COLOR,
                                    borderRadius: '8px',
                                    transition: 'background-color 0.3s',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 215, 0, 0.1)',
                                        boxShadow: `0 0 15px ${MAGIC_GOLD}`,
                                    }
                                }}
                            >
                                <CardContent>
                                    <Typography 
                                        variant="h5" 
                                        component="h2" 
                                        sx={{ 
                                            color: PRIMARY_TEXT_COLOR, 
                                            fontWeight: 'bold',
                                            mb: 1
                                        }}
                                    >
                                        {spell.spell}
                                    </Typography>

                                    <Typography variant="body1">
                                        {spell.use}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

            </Container>
        </Box>
    );
};

export default Spells;
