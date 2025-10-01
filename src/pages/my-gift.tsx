import { Box, Grid, Stack } from '@mui/material';
import { Header, useNavigate } from 'zmp-ui';
import Container from '../components/Container';
import ErrorScreen from '../components/error-screen';
import LoadingScreen from '../components/loading-screen';
import PointBox from '../components/point-box';
import RewardItem from '../components/reward-item';
import { BASE_URL_IMG } from '../constant';
import { useGetRedeem } from '../hooks/useApiv2';
import { useParams } from 'src/hooks/use-params';

const MyGiftPage = () => {
    const { campaignId } = useParams();
    const qGetRedeem = useGetRedeem({ campaignId });
    const navi = useNavigate();

    if (qGetRedeem.isLoading) return <LoadingScreen />;

    if (qGetRedeem.error) return <ErrorScreen onRetry={qGetRedeem.refetch} />;
    return (
        <Container>
            <Header title="Quà của tôi" />
            <Box m={2}>
                <PointBox campaignId={campaignId} />
            </Box>
            <Box m={2}>
                <Grid container spacing={3}>
                    {_.map(qGetRedeem.data?.data ?? [], (t, i) => (
                        <Grid item xs={6} key={i}>
                            <RewardItem
                                status
                                name={t.giftName}
                                urlImg={`${BASE_URL_IMG}${t.giftIcon}`}
                                onPressDetail={() => navi('/gift-detail', { state: { ...t, fromMyGift: true } })}
                                onPressExchange={() => {}}
                                hidePoint
                            />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Container>
    );
};

export default MyGiftPage;
