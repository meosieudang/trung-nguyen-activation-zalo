import { LoadingButton } from '@mui/lab';
import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import dayjs from 'dayjs';
import { HzlBgImage, HzlTagline } from 'src/components/hzl';
import Iconify from 'src/components/iconify';
import { paper } from 'src/theme/css';
import { closeApp } from 'zmp-sdk/apis';
import { Page, useLocation, useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import { InfoCustomerFormType } from './hzl-info-customer-page';

const HzlSuccessPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const info = location.state?.info as InfoCustomerFormType;

    const closeMiniApp = async () => {
        try {
            await closeApp({});
        } catch (error) {
            // xử lý khi gọi api thất bại
            console.log(error);
        }
    };
    const theme = useTheme();

    const renderSuccess = (
        <>
            <Card
                sx={{
                    ...paper({ theme }),
                    border: 1,
                    borderColor: 'background.paper',
                    borderRadius: 2,
                    mt: 6,
                    pt: 2
                }}
            >
                <CardContent sx={{ p: 0.5 }}>
                    <Box gap={1} display="flex" flex="1 1 auto" flexDirection="column" justifyContent="center" alignItems={'center'}>
                        <Typography mb={2} textAlign="center" variant="h5" textTransform={'uppercase'}>
                            Cảm ơn bạn đã đăng ký
                        </Typography>

                        <Box>
                            <Stack direction="row" spacing={2} justifyContent={'space-between'}>
                                <Typography color="text.secondary">Họ và tên: </Typography>
                                <Typography component="span" variant="subtitle1" color="text.primary">
                                    {info?.fullName ?? 'aaa'}
                                </Typography>
                            </Stack>
                            <Stack direction="row" spacing={2} justifyContent={'space-between'}>
                                <Typography color="text.secondary">Số điện thoại: </Typography>
                                <Typography component="span" variant="subtitle1" color="text.primary">
                                    {info?.phoneNumber ?? '0909090909'}
                                </Typography>
                            </Stack>

                            <Stack direction="row" spacing={2} justifyContent={'space-between'}>
                                <Typography color="text.secondary">Thời gian đăng ký: </Typography>
                                <Typography component="span" variant="subtitle1" color="text.primary">
                                    {dayjs().format('DD/MM/YYYY HH:mm')}
                                </Typography>
                            </Stack>
                        </Box>
                        <LoadingButton
                            sx={{ mt: 2 }}
                            color="primary"
                            variant="contained"
                            onClick={closeMiniApp}
                            startIcon={<Iconify icon="tabler:home" />}
                        >
                            Hoàn tất
                        </LoadingButton>
                    </Box>
                </CardContent>
            </Card>
        </>
    );
    return (
        <Page>
            <Header
                showBackIcon={false}
                title={'Thông tin đăng ký'}
                style={{
                    flex: 'none',
                    paddingBottom: 6,
                    background: 'transparent',
                    boxShadow: 'none',
                    paddingTop: 'calc(env(safe-area-inset-top) + 8px)'
                }}
            />
            <Stack p={2} spacing={2} justifyContent={'center'}>
                <HzlTagline />
                {renderSuccess}
            </Stack>
            <HzlBgImage />
        </Page>
    );
};

export default HzlSuccessPage;
