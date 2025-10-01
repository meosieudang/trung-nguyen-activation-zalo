import { useGlobalValue } from 'src/components/app';
import Image from 'src/components/image/image';
import { refPermissionZalo } from 'src/components/PermissionZaloModal';
import { renderCurrentMoment } from 'src/utils/datetime';
import { Avatar, Box, Button, Stack, Typography } from '@mui/material';
import { useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import bg2 from '../static/images/vnm-bg-2.png';
import Logo from '../static/images/vnm-logo.png';
import { pxToRem } from 'src/theme/typography';

const VinamilkHomePage = () => {
    const [{ userInfoZalo: user }] = useGlobalValue();
    const navigate = useNavigate();

    const onPressRegister = () => {
        console.log('onPressRegister');
        if (!user) return refPermissionZalo.current?.toggle();
        navigate('/vnm-info-customer', { replace: true });
    };

    const onPressQR = () => {
        console.log('onPressQR');
        if (!user) return refPermissionZalo.current?.toggle();
        navigate('/vnm-outlet-list', { replace: true });
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100vh' }}>
            <Header
                showBackIcon={false}
                title={
                    (
                        <Stack direction={'row'} spacing={1} alignItems={'center'} justifyItems={'center'}>
                            <Avatar src={user?.avatar} />
                            <Stack>
                                <Typography variant="body2">{user?.name ? renderCurrentMoment() : 'Xin chào,'}</Typography>
                                <Typography variant="body1">{user?.name ?? 'Guest'}</Typography>
                            </Stack>
                        </Stack>
                    ) as unknown as string
                }
                style={{ background: 'transparent', boxShadow: 'none' }}
            />
            <Image src={Logo} alt="vnm-home-page" ratio="1/1" sx={{ width: pxToRem(150), alignSelf: 'center' }} />
            <Typography textAlign={'center'} variant="h1" fontWeight={700} mb={3}>
                SCHOOL TOUR 2025
            </Typography>

            <Stack spacing={2} sx={{ m: 2 }}>
                <Button variant="contained" size="large" color="primary" sx={{ typography: 'h3', p: 4 }} onClick={onPressRegister}>
                    ĐĂNG KÝ THÔNG TIN
                </Button>
                <Button variant="outlined" size="large" color="primary" sx={{ typography: 'h3', p: 4 }} onClick={onPressQR}>
                    QR ĐÃ NHẬN
                </Button>
            </Stack>

            <Image
                src={bg2}
                alt="vnm-home-page"
                ratio="9/16"
                sx={{
                    zIndex: -1,
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0
                }}
            />
        </Box>
    );
};

export default VinamilkHomePage;
