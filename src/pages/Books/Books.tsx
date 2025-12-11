import React, { useState, useEffect } from 'react';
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
    IconButton
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';

interface Book {
    number: number;
    title: string;
    originalTitle: string;
    releaseDate: string;
    description: string;
    pages: number;
    cover: string;
}

const API_URL = 'https://potterapi-fedeperin.vercel.app/pt/books';

const Books: React.FC = () => {
    const navigate = useNavigate();
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const handleGoHome = () => {
        navigate('/');
    };

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`Erro HTTP: ${response.status}`);
                }
                const data: Book[] = await response.json();
                
                const sortedBooks = data.sort((a, b) => a.number - b.number);
                
                setBooks(sortedBooks);
                setError(null);
            } catch (err) {
                console.error("Erro ao buscar livros:", err);
                setError("Não foi possível carregar os dados dos livros. Verifique a API ou sua conexão.");
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const renderContent = () => {
        if (loading) {
            return (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                    <CircularProgress color="warning" />
                    <Typography ml={2} color="white">Carregando...</Typography>
                </Box>
            );
        }

        if (error) {
            return <Alert severity="error" sx={{ m: 4 }}>{error}</Alert>;
        }

        return (
            <Grid container spacing={4} justifyContent="center">
                {books.map((book) => (
                    <Grid item key={book.number} xs={12} sm={6} md={4} lg={3}>
                        <Card 
                            sx={{ 
                                height: '100%', 
                                display: 'flex', 
                                flexDirection: 'column',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                color: 'white',
                                borderRadius: '12px',
                                transition: 'transform 0.3s',
                                '&:hover': {
                                    transform: 'translateY(-5px)',
                                    boxShadow: '0 8px 25px rgba(255, 255, 255, 0.1)',
                                }
                            }}
                        >
                            <Box sx={{ height: 350, p: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <CardMedia
                                component="img"
                                height="auto"
                                image={book.cover}
                                alt={`Capa do Livro ${book.title}`}
                                sx={{ 
                                    objectFit: 'contain', 
                                    width: 'auto', 
                                    maxHeight: '100%',
                                    maxWidth: '100%',
                                }}
                            />
                            </Box>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography 
                                    variant="h6" 
                                    component="div" 
                                    fontWeight="bold"
                                    sx={{ color: '#FFD700' }}
                                >
                                    Livro {book.number}: {book.title}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ color: '#B0C4DE' }}>
                                    Título Original: {book.originalTitle}
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    Páginas: {book.pages}
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    Lançamento: {new Date(book.releaseDate).toLocaleDateString('pt-BR')}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontSize: '0.85rem' }}>
                                    {book.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        );
    };

    return (
        <Box 
            sx={{ 
                minHeight: '100vh', 
                backgroundColor: '#1C1C1C', // Fundo escuro
                color: 'white', 
                py: 6 
            }}
        >
            <Container maxWidth="lg">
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
                            color: '#FFD700', // Cor dourada
                            '&:hover': {
                                backgroundColor: 'rgba(255, 215, 0, 0.1)',
                            }
                        }}
                    >
                        <HomeIcon fontSize="large" />
                    </IconButton>
                    <Typography 
                        variant="button" 
                        onClick={handleGoHome} 
                        sx={{
                            color: '#FFD700', 
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            '&:hover': {
                                textDecoration: 'underline'
                            }
                        }}
                    >
                        Voltar
                    </Typography>
                </Stack>

                <Typography 
                    variant="h3" 
                    component="h1" 
                    gutterBottom 
                    align="center"
                    sx={{ 
                        mb: 5, 
                        fontWeight: 700,
                        color: '#4169E1', // Cor azul mágica
                        textShadow: '0 0 10px rgba(65, 105, 225, 0.5)'
                    }}
                >
                    Os Livros da Saga
                </Typography>
                
                {renderContent()}
                
            </Container>
        </Box>
    );
};

export default Books;