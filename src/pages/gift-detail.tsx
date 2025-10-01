import { Box, Button, LinearProgress, Paper, Stack, Typography, linearProgressClasses } from '@mui/material';
import { RewardItemData } from '../types/api';
import { Header, useLocation } from 'zmp-ui';
import { BASE_URL_IMG } from '../constant';
import { styled } from '@mui/material/styles';
import { useCreateRedeemMutation, useGetLoyaltyPointTotal } from '../hooks/useApiv2';
import { refPointBox } from '../components/point-box';
import { useGlobalValue } from '../components/app';
import Container from '../components/Container';
import BlurView from '../components/BlurView';
import { toast } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 5,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: theme.palette.grey[theme.palette.mode === 'light' ? 200 : 800]
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: theme.palette.mode === 'light' ? '#1a90ff' : '#308fe8'
    }
}));

const GiftDetailPage = () => {
    const [{ userInfoZalo: user }] = useGlobalValue();

    const { state }: { state: RewardItemData & { fromMyGift?: boolean } } = useLocation() ?? {};
    const qGetLoyaltyPointTotal = useGetLoyaltyPointTotal({
        zaloId: user?.id ?? null
    });
    console.log(user);

    const d = _.find(qGetLoyaltyPointTotal.data?.data, (t) => t.campaignId === Number(state.campaignId));
    const mCreateRedeem = useCreateRedeemMutation({
        createRedeemSuccess: () => {
            confirm.onFalse();
            refPointBox.current?.fetchData();
            qGetLoyaltyPointTotal.refetch();
        }
    });
    const confirm = useBoolean();

    const onPress = () => {
        confirm.onTrue();
    };
    return (
        <Container>
            <Header title={'Chi tiết'} />
            <Stack spacing={2} m={2} flex={1}>
                <BlurView>
                    <Stack alignItems={'center'}>
                        <img
                            src={`${BASE_URL_IMG}${state?.giftWinImage || state?.giftIcon}`}
                            style={{ width: 180, height: 180, alignSelf: 'center' }}
                        />
                    </Stack>
                </BlurView>
                <BlurView>
                    <Stack spacing={2}>
                        <Typography variant="h6" fontWeight={'500'}>
                            {state?.giftName}
                        </Typography>
                        <BorderLinearProgress variant="determinate" value={50} />
                        <Typography>{`${d?.totalPoint ?? 0} / ${1}`}</Typography>
                        <Typography fontWeight={'500'}>{`Thông tin sản phẩm:`}</Typography>
                        <Typography variant="subtitle2">{state?.giftMessage}</Typography>
                    </Stack>
                </BlurView>
                <Box flex={1} />
                {state?.fromMyGift ? null : <Button onClick={onPress} variant="contained" size="large" fullWidth>{`Đổi quà`}</Button>}
            </Stack>

            <ConfirmDialog
                open={confirm.value}
                onClose={confirm.onFalse}
                title="Bạn có chắc chắn?"
                content={`Bạn sẽ đổi ${state?.giftName}!`}
                action={
                    <Button
                        variant="contained"
                        onClick={() => {
                            mCreateRedeem.mutate({
                                campaignId: Number(state?.campaignId),
                                userUniqueId: user?.id ?? '',
                                giftId: state?.giftId,
                                point: 1
                            });
                        }}
                    >
                        Có, đổi ngay
                    </Button>
                }
            />
        </Container>
    );
};

export default GiftDetailPage;
