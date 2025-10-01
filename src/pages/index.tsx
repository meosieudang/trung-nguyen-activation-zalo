import {
    Avatar,
    Box,
    Button,
    Card,
    Divider,
    List,
    ListItem,
    ListItemAvatar,
    ListItemButton,
    ListItemText,
    ListSubheader,
    Stack,
    Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import React from 'react';
import BlurView from 'src/components/BlurView';
import { useGlobalValue } from 'src/components/app';
import Iconify from 'src/components/iconify';
import star from 'src/static/icons/star.png';
import { paper } from 'src/theme/css';
import { Header, Page, useNavigate } from 'zmp-ui';
import { Campaign } from '../types/api';
import { renderCurrentMoment } from '../utils/datetime';
import { closeApp } from 'zmp-sdk/apis';
import { addRating } from 'zmp-sdk/apis';
const Home = () => {
    const [{ userInfoZalo: user, phoneNumberZalo }] = useGlobalValue();
    const navigate = useNavigate();
    // const qGetLoyaltyPointTotal = useGetLoyaltyPointTotal({ zaloId: user?.id ?? null });
    // const data = qGetLoyaltyPointTotal.data?.data;
    const theme = useTheme();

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
        <Page>
            <Card sx={{ ...paper({ theme }), height: '100vh' }}>
                <Header
                    showBackIcon={false}
                    title={
                        (
                            <Stack direction={'row'} spacing={1} alignItems={'center'} justifyItems={'center'}>
                                <Avatar src={user?.avatar} />
                                <Stack>
                                    <Typography variant="body2" color={'white'}>
                                        {user?.name ? renderCurrentMoment() : 'Xin chào,'}
                                    </Typography>
                                    <Typography variant="body1" fontWeight={'500'} color={'white'}>
                                        {user?.name ?? 'Guest'}
                                    </Typography>
                                </Stack>
                            </Stack>
                        ) as unknown as string
                    }
                    style={{ background: 'transparent', boxShadow: 'none' }}
                />
                <Box
                    height={'80vh'}
                    gap={1}
                    display="flex"
                    flex="1 1 auto"
                    flexDirection="column"
                    justifyContent="center"
                    alignItems={'center'}
                    m={2}
                >
                    <Typography variant="h6" textAlign={'center'} mb={2}>
                        {'Chúng tôi đang chuẩn bị những trải nghiệm tuyệt vời cho bạn'}
                    </Typography>
                    <Typography variant="subtitle2" textAlign={'center'}>
                        {'Trong lúc chờ đợi, bạn có thể giúp chúng tôi bằng cách để lại đánh giá'}
                    </Typography>
                    <Button sx={{ mt: 1, width: '50%' }} variant="outlined" onClick={onRating}>
                        {'Đánh giá ứng dụng'}
                    </Button>
                    <Button sx={{ mt: 1, width: '50%' }} variant="contained" onClick={closeMiniApp}>
                        {'Thoát ứng dụng'}
                    </Button>
                </Box>
            </Card>
        </Page>
    );
};

export default Home;

const PaperFirst = ({ data }: { data?: Campaign[] }) => {
    if (_.size(data) === 0)
        return (
            <BlurView>
                <List
                    sx={{ borderRadius: 2 }}
                    disablePadding
                    subheader={
                        <ListSubheader disableGutters sx={{ background: 'transparent', lineHeight: '20px' }}>
                            {`Danh sách chương trình`}
                        </ListSubheader>
                    }
                >
                    <Typography component={'li'} variant="subtitle2" textAlign={'center'} p={2}>
                        {'Không có dữ liệu'}
                    </Typography>
                </List>
            </BlurView>
        );
    const navigate = useNavigate();
    return (
        <BlurView>
            <List
                disablePadding
                subheader={
                    <ListSubheader disableGutters sx={{ background: 'transparent', lineHeight: '20px' }}>
                        {`Danh sách chương trình`}
                    </ListSubheader>
                }
            >
                {_.map(data, (t, i) => (
                    <React.Fragment key={i}>
                        <ListItem disableGutters disablePadding>
                            <ListItemButton onClick={() => navigate(`/home-by-campaign/${t.campaignId}/${t.campaignName}`)}>
                                <ListItemAvatar>
                                    <Avatar src={star} />
                                </ListItemAvatar>
                                <ListItemText
                                    sx={{ mx: 1 }}
                                    primary={t.campaignName}
                                    secondary={
                                        <>
                                            <Stack direction={'row'}>
                                                <Typography component={'span'}>{`Điểm của bạn: `}</Typography>
                                                <Typography
                                                    component={'span'}
                                                    overflow={'hidden'}
                                                    whiteSpace={'nowrap'}
                                                    textOverflow={'ellipsis'}
                                                    mx={1}
                                                    fontWeight={'500'}
                                                    color={'black'}
                                                >
                                                    {`${t.totalPoint} điểm`}
                                                </Typography>
                                            </Stack>
                                        </>
                                    }
                                />
                                <Iconify icon="mingcute:right-line" />
                            </ListItemButton>
                        </ListItem>
                        <Divider />
                    </React.Fragment>
                ))}
            </List>
        </BlurView>
    );
};
