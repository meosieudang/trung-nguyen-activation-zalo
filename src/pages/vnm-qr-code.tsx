import { useGlobalValue } from 'src/components/app';
import Image from 'src/components/image/image';
import { useGetDetailRegisterQuery } from 'src/hooks/use-vinamilk-api';
import { renderCurrentMoment } from 'src/utils/datetime';
import { Avatar, Box, Button, Stack, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import bg2 from '../static/images/vnm-bg-2.png';
import Logo from '../static/images/vnm-logo.png';
import { pxToRem } from 'src/theme/typography';

const code = '1234567890';
const VinamilkQRCode = () => {
    const [{ userInfoZalo: user, phoneNumberZalo }] = useGlobalValue();
    const navigate = useNavigate();
    const location = useLocation();
    const { sellid, schoolName } = location.state as { sellid: number; schoolName: string };
    console.log(sellid, schoolName, 'sellid, schoolName');

    const qDetail = useGetDetailRegisterQuery(sellid);

    console.log(qDetail.data, 'qDetail');
    const onPress = () => {
        navigate('/vnm-home-page', { replace: true, direction: 'backward' });
    };

    const handleBack = () => {
        if (schoolName) {
            navigate('/vnm-outlet-list', { replace: true, direction: 'backward' });
        } else {
            navigate('/vnm-home-page', { replace: true, direction: 'backward' });
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100vh' }}>
            <Header
                onBackClick={handleBack}
                showBackIcon={!!schoolName}
                title={
                    (schoolName ? (
                        <Typography variant="h6" fontWeight={400}>
                            {schoolName}
                        </Typography>
                    ) : (
                        <Stack direction={'row'} spacing={1} alignItems={'center'} justifyItems={'center'}>
                            <Avatar src={user?.avatar} />
                            <Stack>
                                <Typography variant="body2">{user?.name ? renderCurrentMoment() : 'Xin chào,'}</Typography>
                                <Typography variant="body1">{user?.name ?? 'Guest'}</Typography>
                            </Stack>
                        </Stack>
                    )) as unknown as string
                }
                style={{ background: 'transparent', boxShadow: 'none' }}
            />
            <Stack flex={1}>
                <Image src={Logo} alt="vnm-home-page" ratio="1/1" sx={{ width: pxToRem(150), alignSelf: 'center' }} />
                <Stack spacing={2} alignItems={'center'}>
                    <Typography variant="body1">{`Mã tham gia chương trình`}</Typography>
                    <Box border={1} borderRadius={4} borderColor={'primary.main'} p={1}>
                        <Image src={qDetail.data} alt="vnm-home-page" ratio="1/1" sx={{ width: pxToRem(210), height: pxToRem(210) }} />
                    </Box>
                    <Typography variant="body2">{`Đưa mã này cho PG để tham gia chương trình`}</Typography>
                </Stack>
            </Stack>
            <Button
                variant="outlined"
                size="large"
                color="primary"
                sx={{ typography: 'h3', backgroundColor: 'background.default', m: 2, mb: 4 }}
                onClick={onPress}
            >
                Màn hình chính
            </Button>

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

export default VinamilkQRCode;
