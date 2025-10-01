import { Box, Button, Stack, Typography, useTheme } from '@mui/material';
import dayjs from 'dayjs';
import Iconify from 'src/components/iconify';
import { addRating, closeApp } from 'zmp-sdk/apis';
import { Page } from 'zmp-ui';
import Container from '../components/Container';
import { useGlobalValue } from '../components/app';

const CongraGift = () => {
    const t = useTheme();
    const [{ phoneNumberZalo, userInfoZalo }] = useGlobalValue();
    const onRating = async () => {
        try {
            await addRating();
        } catch (error) {
            // xử lý khi gọi api thất bại
            console.log(error);
            //@ts-ignore
            if (error.code === -203) {
                alert('Vui lòng thử lại sau!');
            }
        }
    };

    const closeMiniApp = async () => {
        try {
            await closeApp({});
        } catch (error) {
            // xử lý khi gọi api thất bại
            console.log(error);
        }
    };

    return (
        <Container>
            <Page>
                <Box
                    height={'100vh'}
                    gap={1}
                    display="flex"
                    flex="1 1 auto"
                    flexDirection="column"
                    justifyContent="center"
                    alignItems={'center'}
                >
                    <Box alignSelf={'center'}>
                        <Iconify icon={'line-md:confirm-circle-filled'} width={200} height={200} color={t.palette.success.main} />
                    </Box>
                    <Typography mb={2} textAlign="center" variant="h6" textTransform={'uppercase'}>
                        Cảm ơn bạn đã tham gia chương trình
                    </Typography>
                    <Stack spacing={0.5}>
                        <Stack direction="row" spacing={2} justifyContent={'space-between'}>
                            <Typography color="text.secondary">Họ và tên: </Typography>
                            <Typography component="span" variant="subtitle1" color="text.primary">
                                {userInfoZalo?.name ?? 'aaa'}
                            </Typography>
                        </Stack>
                        <Stack direction="row" spacing={2} justifyContent={'space-between'}>
                            <Typography color="text.secondary">Số điện thoại: </Typography>
                            <Typography component="span" variant="subtitle1" color="text.primary">
                                {phoneNumberZalo ?? '0909090909'}
                            </Typography>
                        </Stack>

                        <Stack direction="row" spacing={2} justifyContent={'space-between'}>
                            <Typography color="text.secondary">Thời gian: </Typography>
                            <Typography component="span" variant="subtitle1" color="text.primary">
                                {dayjs().format('DD/MM/YYYY HH:mm')}
                            </Typography>
                        </Stack>
                    </Stack>

                    <Stack direction={'row'} gap={2} alignSelf={'center'} mt={2}>
                        <Button size="large" variant="outlined" onClick={onRating}>{`Đánh giá`}</Button>
                        <Button size="large" variant="contained" onClick={closeMiniApp}>{`Hoàn tất`}</Button>
                    </Stack>
                </Box>
            </Page>
        </Container>
    );
};

export default CongraGift;
