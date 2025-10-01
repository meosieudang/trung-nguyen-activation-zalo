import { CircularProgress, Stack, Typography } from '@mui/material';
import Container from './Container';

const LoadingScreen = () => {
    return (
        <Container>
            <Stack height={'100vh'} spacing={2} justifyContent={'center'} alignItems={'center'} flex={1}>
                <CircularProgress />
                <Typography>{`Đang tải...`}</Typography>
            </Stack>
        </Container>
    );
};

export default LoadingScreen;
