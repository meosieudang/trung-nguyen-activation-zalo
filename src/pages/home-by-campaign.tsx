import { Stack, Grid, IconButton, Typography } from '@mui/material';
import { Header, useNavigate } from 'zmp-ui';
import BlurView from '../components/BlurView';
import Container from '../components/Container';
import { useGlobalValue } from '../components/app';
import PointBox from '../components/point-box';
import { useToBeImplemented } from '../hooks/useToBeImplemented';
import delivery from '../static/icons/delivery.png';
import giftIcon from '../static/icons/gift.png';
import surveyor from '../static/icons/surveyor.png';
import transfer from '../static/icons/transfer.png';
import { refPermissionZalo } from '../components/PermissionZaloModal';
import { useParams } from 'src/hooks/use-params';

const HomeByCampaign = () => {
    const { campaignId, campaignName } = useParams();

    return (
        <Container>
            <Header title={campaignName} />
            <Stack spacing={2} m={2}>
                <PointBox campaignId={campaignId} />
                <PaperSecond campaignId={campaignId} />
            </Stack>
        </Container>
    );
};

export default HomeByCampaign;

const PaperSecond = ({ campaignId }) => {
    const onClick = useToBeImplemented();
    const navi = useNavigate();
    return (
        <BlurView>
            <Grid container spacing={2}>
                <Grid item xs={4}>
                    <BoxFunc title="Đổi quà" icon={transfer} onPress={() => navi(`/reward/${campaignId}`)} />
                </Grid>
                <Grid item xs={4}>
                    <BoxFunc title={`Lịch sử đổi quà`} onPress={() => navi(`/point-history/${campaignId}`)} icon={delivery} />
                </Grid>
                <Grid item xs={4}>
                    <BoxFunc title={'Quà đã tôi'} onPress={() => navi(`/my-gift/${campaignId}`)} icon={giftIcon} />
                </Grid>
            </Grid>
        </BlurView>
    );
};

const BoxFunc = ({ title, onPress, icon }) => {
    const [{ userInfoZalo: user }] = useGlobalValue();

    const handlePress = () => {
        if (!user) {
            refPermissionZalo.current?.toggle();
            return;
        }
        return onPress();
    };
    return (
        <Stack alignItems={'center'} spacing={1}>
            <IconButton onClick={handlePress}>
                <img src={icon} style={{ width: 24, height: 24 }} />
            </IconButton>
            <Typography variant="caption" textAlign={'center'}>
                {title}
            </Typography>
        </Stack>
    );
};
