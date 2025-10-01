import { Avatar, Divider, Stack, Typography } from '@mui/material';
import { ChevronRight } from 'lucide-react';
import { Header, Page } from 'zmp-ui';
import BlurView from '../components/BlurView';
import Container from '../components/Container';
import { useGlobalValue } from '../components/app';
import { useToBeImplemented } from '../hooks/useToBeImplemented';
import { refPermissionZalo } from '../components/PermissionZaloModal';
import { addRating } from 'zmp-sdk/apis';
const UserPage = () => {
    const [{ userInfoZalo: user }] = useGlobalValue();

    console.log(user, 'user');

    const onClick = useToBeImplemented();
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
    return (
        <Container>
            <Header showBackIcon={false} title="Thông tin tài khoản" />
            <Stack spacing={2} m={2}>
                {Boolean(user) ? (
                    <>
                        <BlurView>
                            <Stack direction={'row'} alignItems={'center'} spacing={2}>
                                <Avatar sx={{ width: 48, height: 48 }} src={Boolean(user?.avatar) ? user?.avatar : '/broken-image.jpg'} />
                                <Stack spacing={1}>
                                    <Typography>{user?.name ?? 'Guest'}</Typography>
                                    <Typography>{`${user?.id ?? 'N/A'}`}</Typography>
                                </Stack>
                            </Stack>
                        </BlurView>
                        <BlurView>
                            <Stack spacing={2}>
                                {/* <Stack direction={'row'} alignItems={'center'} spacing={2} onClick={onClick}>
                                    <Typography flex={1}>{`Chỉnh sửa thông tin`}</Typography>
                                    <ChevronRight />
                                </Stack> */}
                                {/* <Divider /> */}
                                <Stack direction={'row'} alignItems={'center'} spacing={2} onClick={onRating}>
                                    <Typography flex={1}>{`Đánh giá ứng dụng`}</Typography>
                                    <ChevronRight />
                                </Stack>
                            </Stack>
                        </BlurView>
                    </>
                ) : (
                    <Subscription onClick={() => refPermissionZalo.current?.toggle()} />
                )}
            </Stack>
        </Container>
    );
};

export default UserPage;

const Subscription = ({ onClick }: { onClick?: () => void }) => {
    return (
        <BlurView onPress={onClick}>
            <Stack direction={'row'} alignItems={'center'} spacing={2}>
                <Avatar sx={{ width: 48, height: 48 }} src={'/broken-image.jpg'} />
                <Stack spacing={1}>
                    <Typography>{'Đăng ký thành viên'}</Typography>
                    <Typography variant="body2">{`Tích điểm đổi thưởng, mở rộng tiện ích`}</Typography>
                </Stack>
                <ChevronRight />
            </Stack>
        </BlurView>
    );
};
