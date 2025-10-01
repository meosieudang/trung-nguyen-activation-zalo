import { LoadingButton } from '@mui/lab';
import { useCheckUniqueCustomer } from 'src/api';
import { useGlobalValue } from 'src/components/app';
import { LixilBgImage, LixilTagline, LixilTopImage } from 'src/components/lixil';
import { refPermissionZalo } from 'src/components/PermissionZaloModal';
import { Welcome } from 'src/components/welcome';
import { Page, useNavigate } from 'zmp-ui';
import { Stack, Typography } from '@mui/material';
import { AlertDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
//
const LixilHomePage = () => {
    const [{ userInfoZalo, phoneNumberZalo, projectType }] = useGlobalValue();
    const navigate = useNavigate();

    const mCheckUniqueCustomer = useCheckUniqueCustomer();
    const confirm = useBoolean();

    const onPressRegister = () => {
        console.log('onPressRegister');
        if (!userInfoZalo) return refPermissionZalo.current?.toggle();
        if (!phoneNumberZalo) return;

        const payload = {
            mobile: phoneNumberZalo,
            zaloId: userInfoZalo.id,
            campaignId: _.toNumber(projectType)
        };
        mCheckUniqueCustomer.mutate(payload, {
            onSuccess: (rs) => {
                console.log(rs, 'rs');
                if (_.isNull(rs.data.message)) {
                    navigate('/lixil-info-customer', { replace: true });
                } else {
                    confirm.onTrue();
                }
            },
            onError: (error) => {
                console.log(error, 'error');
                confirm.onTrue();
            }
        });
    };

    return (
        <Page>
            <Welcome />
            <Stack spacing={2} p={2}>
                <LixilTopImage />

                <LixilTagline />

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

                <LixilBgImage />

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

export default LixilHomePage;
