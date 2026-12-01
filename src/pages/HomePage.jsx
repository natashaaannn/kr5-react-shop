import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <Paper elevation={2} sx={{ p: 4 }}>
        <Box sx={{ display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h2">
            Добро пожаловать в SpookyShop 🎃
          </Typography>

          <Typography color="text.secondary">
            Костюмы, грим, декор и сладости для Хэллоуина.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/catalog" variant="contained">
              Перейти в каталог
            </Button>

            <Button component={Link} to="/order" variant="outlined">
              Оставить заявку
            </Button>
          </Stack>
        </Box>
      </Paper>
    </main>
  );
}

export default HomePage;
