import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { alpha, Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useCreateCustomerHzl } from 'src/api/hzl-api';
import { useGlobalValue } from 'src/components/app';
import { RHFTextField } from 'src/components/hook-form';
import { HzlBgImage, HzlTagline } from 'src/components/hzl';
import { bgGradient, paper } from 'src/theme/css';
import { pxToRem } from 'src/theme/typography';
import * as yup from 'yup';
import { Page, useLocation, useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import { toast } from 'src/components/snackbar';
import { useTheme } from '@mui/material/styles';

const validationSchema = yup.object().shape({
    fullName: yup.string().required('Không được để trống'),
    phoneNumber: yup.string().required('Không được để trống')
});

export type InfoCustomerFormType = yup.InferType<typeof validationSchema>;

export default function HzlInfoCustomerView() {
    const [{ userInfoZalo, phoneNumberZalo, projectType }] = useGlobalValue();
    const navigate = useNavigate();
    const mCreateCustomerHzl = useCreateCustomerHzl();

    const defaultValues = useMemo(() => {
        return {
            fullName: '',
            phoneNumber: phoneNumberZalo || ''
        };
    }, [phoneNumberZalo]);

    const form = useForm<InfoCustomerFormType>({
        defaultValues,
        resolver: yupResolver<InfoCustomerFormType>(validationSchema)
    });
    const {
        handleSubmit,
        watch,
        control,
        reset,
        setValue,
        clearErrors,
        formState: { errors }
    } = form;
    const values = watch();
    console.log(values, 'values');

    console.log(errors, 'error');

    useEffect(() => {
        reset(defaultValues);
    }, [defaultValues, reset, phoneNumberZalo]);

    console.log(values, 'values');

    const handleBack = () => {
        navigate('/hzl-home-page', { replace: true, direction: 'backward' });
    };

    const onSubmit = (data: InfoCustomerFormType) => {
        console.log(data, 'data');
        const payload = {
            customerCode: userInfoZalo?.id ?? '',
            campaignId: projectType ?? '',
            customerName: data.fullName,
            customerMobile: data.phoneNumber,
            customerId: 0
        };
        mCreateCustomerHzl.mutate(payload, {
            onSuccess: (rs) => {
                console.log(rs, 'rs');
                if (Number(rs.data) > 0) {
                    navigate('/hzl-success-page', { replace: true, state: { info: data }, direction: 'forward' });
                } else {
                    toast.error('Đăng ký thất bại');
                }
            },
            onError: (error: any) => {
                console.log(error, 'error', error.response?.data);
                toast.error(error.response?.data?.error?.message || 'Đăng ký thất bại');
            }
        });
    };

    const theme = useTheme();

    return (
        <FormProvider {...form}>
            <Page>
                <Header
                    onBackClick={handleBack}
                    title={'Thông tin khách hàng'}
                    style={{
                        flex: 'none',
                        paddingBottom: 6,
                        background: 'transparent',
                        boxShadow: 'none',
                        paddingTop: 'calc(env(safe-area-inset-top) + 8px)'
                    }}
                />
                <Stack gap={2} p={2} justifyContent={'center'}>
                    <HzlTagline />
                    <Box height={pxToRem(80)} />
                    <Card
                        sx={{
                            ...paper({ theme }),
                            border: 1,
                            borderColor: 'background.paper',
                            borderRadius: 2,
                            pb: 3
                        }}
                    >
                        <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Stack spacing={0.5}>
                                <Typography textTransform={'uppercase'} variant="subtitle2" color={'text.primary'}>
                                    Họ và tên
                                </Typography>
                                <RHFTextField
                                    size="small"
                                    name="fullName"
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                />
                            </Stack>

                            <Stack spacing={0.5}>
                                <Typography textTransform={'uppercase'} variant="subtitle2" color={'text.primary'}>
                                    Số điện thoại
                                </Typography>
                                <RHFTextField
                                    size="small"
                                    name="phoneNumber"
                                    disabled
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                />
                            </Stack>
                        </CardContent>
                    </Card>

                    <LoadingButton
                        sx={{ mt: -4, alignSelf: 'center', px: 4, textTransform: 'uppercase', fontWeight: 400 }}
                        variant="contained"
                        onClick={handleSubmit(onSubmit)}
                        color="primary"
                        loading={mCreateCustomerHzl.isPending}
                    >
                        ĐĂNG KÝ
                    </LoadingButton>
                </Stack>

                <HzlBgImage />
            </Page>
        </FormProvider>
    );
}
