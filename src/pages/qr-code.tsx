import { Box, Button, Stack, Typography } from '@mui/material';
import { QRCodeSVG } from 'qrcode.react';
import { Header, useNavigate } from 'zmp-ui';
import ErrorScreen from '../components/error-screen';
import { useGetDataFromQRCode } from '../hooks/useApiv2';
import { ReportContent } from '../types/api';
import GiftItem from '../components/gift-item';
import LoadingScreen from '../components/loading-screen';
import Container from '../components/Container';
import BlurView from '../components/BlurView';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { useParams } from 'src/hooks/use-params';

const QRCode = () => {
    const { code } = useParams();
    const navi = useNavigate();

    const qGetDataFromQRCode = useGetDataFromQRCode({ orderCode: code });
    const qrCodeData = qGetDataFromQRCode.data?.data;
    const content: ReportContent = qrCodeData && JSON.parse(qrCodeData?.content ?? '');

    const onCloseApp = async () => {
        confirm.onTrue();
    };
    const confirm = useBoolean();

    if (qGetDataFromQRCode.isLoading) return <LoadingScreen />;
    if (qGetDataFromQRCode.error) return <ErrorScreen onRetry={qGetDataFromQRCode.refetch} />;

    return (
        <Container>
            <Header title={qrCodeData?.shopName ?? 'CREGift'} showBackIcon={false} />
            <Stack m={2} spacing={2}>
                <BlurView>
                    <Stack alignItems={'center'} spacing={2}>
                        <Typography variant="h6">{`QR Code`}</Typography>
                        {code && <QRCodeSVG bgColor="transparent" value={code} style={{ width: 200, height: 200 }} />}

                        <Typography>{`QR xác nhận thông tin đổi quà`}</Typography>
                        <Typography textAlign={'center'} color={'error.main'}>{`Đưa mã này cho PG để hoàn thành đổi quà`}</Typography>
                        <Typography
                            variant="body2"
                            color={'grey.500'}
                        >{`Phát hành ngày ${qrCodeData?.createdDate?.toString()}`}</Typography>
                    </Stack>
                </BlurView>

                <BlurView>
                    <Stack spacing={2}>
                        <Typography color={'primary.main'} variant="subtitle1">{`Thông tin quà tặng`}</Typography>
                        {(content?.gifts ?? []).map((t) => (
                            <GiftItem {...t} createdDate={qrCodeData?.createdDate?.toString()} />
                        ))}
                    </Stack>
                </BlurView>

                <Box flex={1} />
                <Button onClick={onCloseApp} size="large" fullWidth variant="contained">
                    Trở về trang chủ
                </Button>
            </Stack>

            <ConfirmDialog
                open={confirm.value}
                onClose={confirm.onFalse}
                title="Bạn có chắc chắn?"
                content="Bạn sẽ thoát màn hình này!"
                action={
                    <Button variant="contained" color="error" onClick={() => navi('/', { replace: true })}>
                        Về trang chủ
                    </Button>
                }
            />
        </Container>
    );
};

export default QRCode;
