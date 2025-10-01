import { Box, Button, Grid, Stack } from '@mui/material';
import React, { useState } from 'react';
import { Header, useNavigate } from 'zmp-ui';
import ErrorScreen from '../components/error-screen';
import LoadingScreen from '../components/loading-screen';
import PointBox, { refPointBox } from '../components/point-box';
import RewardItem from '../components/reward-item';
import { BASE_URL_IMG } from '../constant';
import { useCreateRedeemMutation, useGetReward } from '../hooks/useApiv2';
import { RewardItemData } from '../types/api';
import { useGlobalValue } from '../components/app';
import Container from '../components/Container';
import { useBoolean } from 'src/hooks/use-boolean';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useParams } from 'src/hooks/use-params';

const RewardPage = () => {
    const { campaignId } = useParams();
    const [{ userInfoZalo: user }] = useGlobalValue();
    const navi = useNavigate();
    const qGetReward = useGetReward({ campaignId });
    const mCreateRedeem = useCreateRedeemMutation({
        createRedeemSuccess: () => {
            confirm.onFalse();
            qGetReward.refetch();
            refPointBox.current?.fetchData();
        }
    });
    const d = {
        status: 'success',
        data: [
            {
                quantity: null,
                id: 282,
                giftId: 282,
                campaignId: 222,
                giftName: 'Ca Nhựa',
                giftMessage: 'Ca Nhựa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_346567.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_068414.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:31:43.217',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 283,
                giftId: 283,
                campaignId: 222,
                giftName: 'Quạt để bàn',
                giftMessage: 'Quạt để bàn',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_312723.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_970516.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 9,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:32:22.757',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 284,
                giftId: 284,
                campaignId: 222,
                giftName: 'Máy Lạnh',
                giftMessage: 'Máy Lạnh',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_138887.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_425484.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 14,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:01.057',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            },
            {
                quantity: null,
                id: 285,
                giftId: 285,
                campaignId: 222,
                giftName: 'Quạt Điều Hòa',
                giftMessage: 'Quạt Điều Hòa',
                giftIcon: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-icon_038893.png',
                giftBackground: '',
                giftWinImage: '/UploadFiles/LuckyWheels/222_zalo-mini-app-demo/gift-win_276227.png',
                giftBackgroundColor: '',
                defaultRate: 0,
                totalQuantity: 0,
                totalUsed: 8,
                giftIndex: null,
                isWin: false,
                createdDate: '2024-06-13T10:33:56.177',
                provinceApply: null,
                productApply: null,
                channelApply: null,
                isLuckyDraw: true,
                isTakeGift: false
            }
        ],
        error: null
    };
    const confirm = useBoolean();
    const [selectedItem, setSelectedItem] = useState<RewardItemData | null>(null);
    const onPressExchange = (item: RewardItemData) => {
        confirm.onTrue();
        setSelectedItem(item);
    };

    if (qGetReward.isLoading) return <LoadingScreen />;

    if (qGetReward.error) return <ErrorScreen onRetry={qGetReward.refetch} />;

    return (
        <Container>
            <Header title="Đổi Quà" />
            <Box m={2}>
                <PointBox campaignId={campaignId} />
            </Box>
            <Box m={2}>
                <Grid container spacing={3}>
                    {_.map(qGetReward.data?.data ?? [], (t, i) => (
                        <Grid item xs={6} key={i}>
                            <RewardItem
                                onPressDetail={() => navi(`/gift-detail`, { state: t })}
                                name={t.giftName}
                                urlImg={`${BASE_URL_IMG}${t.giftWinImage}`}
                                onPressExchange={() => onPressExchange(t)}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Box>

            <ConfirmDialog
                open={confirm.value}
                onClose={confirm.onFalse}
                title="Bạn có chắc chắn?"
                content={`Bạn sẽ đổi ${selectedItem?.giftName}!`}
                action={
                    <Button
                        variant="contained"
                        onClick={() => {
                            mCreateRedeem.mutate({
                                campaignId: Number(campaignId),
                                userUniqueId: user?.id ?? '',
                                giftId: selectedItem?.giftId ?? 0,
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

export default RewardPage;
