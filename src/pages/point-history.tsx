import { Box, Stack, Typography } from '@mui/material';
import { Header } from 'zmp-ui';
import BlurView from '../components/BlurView';
import Container from '../components/Container';
import ErrorScreen from '../components/error-screen';
import LoadingScreen from '../components/loading-screen';
import PointBox from '../components/point-box';
import { useGetLoyaltyPoint } from '../hooks/useApiv2';
import dayjs from 'dayjs';
import { useParams } from 'src/hooks/use-params';

const PointHistory = () => {
    const { campaignId } = useParams();
    const qHistory = useGetLoyaltyPoint({ campaignId });

    if (qHistory.isLoading) return <LoadingScreen />;

    if (qHistory.error) return <ErrorScreen onRetry={qHistory.refetch} />;
    return (
        <Container>
            <Header title={'Lịch sử'} />
            <Box m={2}>
                <PointBox campaignId={campaignId} />
            </Box>
            <Stack spacing={2} m={2} mt={0}>
                {_.map(qHistory.data?.data, (t) => (
                    <HistoryItem content={t.content} key={t.id} name={t.giftId} point={t.point} date={t.createdDate} />
                ))}
            </Stack>
        </Container>
    );
};

export default PointHistory;

const HistoryItem = ({ name, point, date, content }) => {
    return (
        <BlurView>
            <Stack direction={'row'} alignItems={'center'} spacing={1}>
                <Typography>{`Bạn đã ${Number(point) > 0 ? 'tích' : 'đổi'}`}</Typography>
                <Box flex={1} borderBottom={1} borderColor={'divider'} />
                <Typography variant="h6" fontWeight={'500'} color={Number(point) > 0 ? 'success.main' : 'error.main'}>
                    {point}
                </Typography>
                <Typography>{`điểm`}</Typography>
            </Stack>
            <Typography variant="subtitle2">{content}</Typography>
            <Typography variant="caption">{dayjs(date).format('DD/MM/YYYY')}</Typography>
        </BlurView>
    );
};
