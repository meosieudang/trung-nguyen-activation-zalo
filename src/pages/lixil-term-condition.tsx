import { LoadingButton } from '@mui/lab';
import { Card, CardContent, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useGlobalValue } from 'src/components/app';
import { LixilBgImage, LixilTopImage } from 'src/components/lixil';
import { useCreateCustomerMutation } from 'src/hooks/use-vinamilk-api';
import { Page, useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';

const LixilTermCondition = () => {
    const navigate = useNavigate();

    const mCreate = useCreateCustomerMutation();
    const [step, setStep] = useState<'term' | 'success'>('success');

    const onPressHome = () => {
        navigate('/lixil-home-page', { replace: true, direction: 'backward' });
    };

    const onAgree = () => {
        setStep('success');
    };

    const renderSuccess = (
        <>
            <Card
                sx={{
                    bgcolor: 'transparent',
                    border: 1,
                    borderColor: 'background.paper',
                    borderRadius: 2,
                    py: 2,
                    mt: 6
                }}
            >
                <CardContent sx={{ p: 0.5 }}>
                    <Stack spacing={2}>
                        <Typography
                            textAlign={'center'}
                            textTransform={'uppercase'}
                            whiteSpace={'pre-line'}
                            variant="h5"
                            color={'primary.main'}
                        >{`CHÚC MỪNG QUÝ KHÁCH ĐÃ\nđã hoàn thành thử thách`}</Typography>
                        <Typography
                            textAlign={'center'}
                            textTransform={'inherit'}
                            whiteSpace={'pre-line'}
                            variant="h5"
                            color={'background.paper'}
                        >
                            {`Quý khách vui lòng liên hệ\nlễ tân để đổi quà`}
                        </Typography>
                        <Typography
                            textAlign={'center'}
                            textTransform={'inherit'}
                            whiteSpace={'pre-line'}
                            variant="h5"
                            color={'primary.main'}
                        >
                            {`CẢM ƠN QUÝ KHÁCH\nĐÃ ĐĂNG KÝ\nTHAM GIA CHƯƠNG TRÌNH`}
                        </Typography>
                    </Stack>
                </CardContent>
            </Card>
            <LoadingButton
                sx={{ mt: -4, alignSelf: 'center', px: 4, textTransform: 'uppercase', fontWeight: 400 }}
                variant="contained"
                onClick={onPressHome}
                loading={mCreate.isPending}
                color="primary"
            >
                trang chủ
            </LoadingButton>
        </>
    );
    return (
        <Page>
            <Header
                showBackIcon={false}
                title={''}
                style={{
                    flex: 'none',
                    paddingBottom: 6,
                    background: 'transparent',
                    boxShadow: 'none',
                    paddingTop: 'calc(env(safe-area-inset-top) + 8px)'
                }}
            />
            <Stack p={2} spacing={2} justifyContent={'center'}>
                <LixilTopImage />
                {step === 'success' && renderSuccess}
            </Stack>
            <LixilBgImage />
        </Page>
    );
};

export default LixilTermCondition;
