import React, { useState, useEffect } from 'react';
import type { Character } from '../../types'; 
import styles from './Characters.module.css'; 
import { 
    Box, 
    Typography, 
    Container, 
    CircularProgress, 
    Card, 
    CardContent, 
    CardMedia, 
    Grid,
    Alert,
    Stack, 
    IconButton,
    TextField
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home'; 
import { useNavigate } from 'react-router-dom'; 
import { styled } from '@mui/material/styles'; 

const MAGIC_GOLD = '#FFC300';
const BRIGHT_GOLD = '#FFD700'; 
const PRIMARY_TEXT_COLOR = '#E0E0E0';

const BASE_URL = 'https://potterapi-fedeperin.vercel.app';
const LANG = 'pt';

const StyledTitle = styled(Typography)(({ theme }) => ({
    marginBottom: theme.spacing(5),
    fontWeight: 700,
    color: BRIGHT_GOLD, 
    textShadow: `0 0 10px ${BRIGHT_GOLD}`,
}));

const Characters: React.FC = () => {
    const navigate = useNavigate(); 
    
    const [characters, setCharacters] = useState<Character[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const handleGoHome = () => {
        navigate('/');
    };

    useEffect(() => {
        const fetchCharacters = async () => {
            try {
                const response = await fetch(`${BASE_URL}/${LANG}/characters`);

                if (!response.ok) {
                    throw new Error(`Erro HTTP ${response.status} - ${response.statusText}`);
                }

                const data: Character[] = await response.json();
                setCharacters(data);

            } catch (e) {
                if (e instanceof Error) {
                    setError(e.message);
                } else {
                    setError("Ocorreu um erro desconhecido ao buscar os personagens.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchCharacters();
    }, []);

    const filteredCharacters = characters.filter(char => {
        if (!searchTerm) return true;

        const query = searchTerm.toLowerCase();
        const name = char.fullName?.toLowerCase() || "";
        const house = char.hogwartsHouse?.toLowerCase() || "";

        return name.includes(query) || house.includes(query);
    });

    if (loading) {
        return (
            <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '100vh', 
                backgroundColor: '#1C1C1C' 
            }}>
                <CircularProgress sx={{ color: BRIGHT_GOLD }} /> 
                <Typography mt={2} color={PRIMARY_TEXT_COLOR}>Carregando...</Typography>
            </Box>
        );
    }

    if (error) {
        return (
             <Box sx={{ p: 4, minHeight: '100vh', backgroundColor: '#1C1C1C' }}>
                <Alert severity="error"> Falha ao carregar dados: {error}</Alert>
             </Box>
        );
    }

    return (
        <Box 
            sx={{ 
                minHeight: '100vh', 
                backgroundColor: '#1C1C1C', 
                color: PRIMARY_TEXT_COLOR, 
                py: 6 
            }}
        >
            <Container maxWidth="lg">
                
                <Stack 
                    direction="row" 
                    alignItems="center" 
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

                <StyledTitle variant="h3" align="center">
                    Personagens de Harry Potter
                </StyledTitle>
                
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
                    <TextField
                        label="Pesquisar por nome ou casa..."
                        variant="outlined"
                        fullWidth
                        sx={{
                            maxWidth: '400px',
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: MAGIC_GOLD },
                                '&:hover fieldset': { borderColor: BRIGHT_GOLD },
                                '&.Mui-focused fieldset': { borderColor: BRIGHT_GOLD },
                                color: PRIMARY_TEXT_COLOR,
                            },
                            '& .MuiInputLabel-root': { color: PRIMARY_TEXT_COLOR },
                            '& .MuiInputLabel-root.Mui-focused': { color: BRIGHT_GOLD }
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </Box>

                {filteredCharacters.length === 0 && searchTerm !== '' ? (
                    <div className={styles.noResults}>
                        Nenhum personagem encontrado para "{searchTerm}".
                    </div>
                ) : (
                    <Grid container spacing={3} className={styles.grid}>
                        {filteredCharacters.map((char, index) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                                <Card className={styles.card}>

                                    {char.image && (
                                        <CardMedia 
                                            component="img"
                                            image={char.image} 
                                            alt={char.fullName} 
                                            className={styles.image}
                                        />
                                    )}

                                    <CardContent className={styles.info}>
                                        <Typography variant="h6" sx={{ color: BRIGHT_GOLD, fontWeight: 'bold' }}>
                                            {char.fullName}
                                        </Typography>

                                        <Typography variant="body2">
                                            <strong>Nickname:</strong> {char.nickname || 'Desconhecido'}
                                        </Typography>

                                        <Typography variant="body2">
                                            <strong>Casa:</strong> {char.hogwartsHouse || 'Desconhecida'}
                                        </Typography>

                                        <Typography variant="body2">
                                            <strong>Interpretado por:</strong> {char.interpretedBy || 'N/A'}
                                        </Typography>
                                    </CardContent>

                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Container>
        </Box>
    );
};

export default Characters;
