import { LoadingButton } from '@mui/lab';
import { useCheckUniqueCustomer } from 'src/api';
import { useGlobalValue } from 'src/components/app';
import { HzlBgImage, HzlTagline } from 'src/components/hzl';
import { refPermissionZalo } from 'src/components/PermissionZaloModal';
import { Welcome } from 'src/components/welcome';
import { Page, useNavigate } from 'zmp-ui';
import { Box, Stack, Typography } from '@mui/material';
import { AlertDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { pxToRem } from 'src/theme/typography';
//
const HzlHomePage = () => {
    const [{ userInfoZalo, phoneNumberZalo, projectType }] = useGlobalValue();
    const navigate = useNavigate();

    const mCheckUniqueCustomer = useCheckUniqueCustomer();
    const confirm = useBoolean();

    const onPressRegister = () => {
        console.log('onPressRegister');
        if (!userInfoZalo) return refPermissionZalo.current?.toggle();
        if (!phoneNumberZalo) return;

        navigate('/hzl-info-customer-page', { replace: true });
    };

    return (
        <Page>
            <Welcome />
            <Stack spacing={2} p={2}>
                <HzlTagline />
                <Box height={pxToRem(100)} />
                <LoadingButton
                    loading={mCheckUniqueCustomer.isPending}
                    variant="contained"
                    size="large"
                    color="primary"
                    sx={{ typography: 'h4', p: 4 }}
                    onClick={onPressRegister}
                >
                    ĐĂNG KÝ THÔNG TIN
                </LoadingButton>

                <HzlBgImage />

                <AlertDialog
                    open={confirm.value}
                    onClose={confirm.onFalse}
                    title="Thông báo"
                    content={
                        <Typography whiteSpace={'pre-line'} variant="body2">
                            {mCheckUniqueCustomer.data?.data.message || mCheckUniqueCustomer.error?.message || 'Có lỗi xảy ra'}
                        </Typography>
                    }
                />
            </Stack>
        </Page>
    );
};

export default HzlHomePage;
