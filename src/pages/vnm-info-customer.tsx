import { useGlobalValue } from 'src/components/app';
import { RHFRadioGroup, RHFSelect, RHFTextField } from 'src/components/hook-form';
import Image from 'src/components/image/image';
import { refPermissionZalo } from 'src/components/PermissionZaloModal';
import { useCreateCustomerMutation, useGetOutletQuery } from 'src/hooks/use-vinamilk-api';
import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, MenuItem, Stack, Typography } from '@mui/material';
import { size } from 'lodash';
import React, { useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import bg2 from '../static/images/vnm-bg-2.png';

const validationSchema = yup.object().shape({
    fullName: yup.string().required('Không được để trống'),
    phoneNumber: yup.string().required('Không được để trống'),
    fullNameOther: yup.string().required('Không được để trống'),
    shopId: yup.string().required('Không được để trống'),
    customerRelationship: yup.string().required('Không được để trống')
});

type FormType = yup.InferType<typeof validationSchema>;

const VinamilkInfoCustomer = () => {
    const [{ userInfoZalo, phoneNumberZalo, deviceId }] = useGlobalValue();
    const navigate = useNavigate();
    console.log(deviceId, 'deviceId');
    const mCreate = useCreateCustomerMutation();

    const qOutlet = useGetOutletQuery();
    const outletOptions = useMemo(() => {
        return qOutlet.data?.data.map((outlet) => ({
            label: outlet.shopName,
            value: outlet.shopId
        }));
    }, [qOutlet.data?.data]);

    const onPressRegister = (data: FormType) => {
        // console.log('onPressRegister', data);
        if (!userInfoZalo) return refPermissionZalo.current?.toggle();
        const payload = {
            zaloUserId: userInfoZalo.id,
            phoneNumber: phoneNumberZalo || '',
            fullName: userInfoZalo.name,
            fullNameOther: data.fullNameOther,
            shopId: data.shopId,
            customerRelationship: data.customerRelationship,
            deviceId
        };

        console.log(payload, 'payload');

        mCreate.mutate(payload, {
            onSuccess(res, variables, context) {
                console.log(res, 'res create');

                if (Number(res.data) > 0) {
                    navigate('/vnm-qr-code', { replace: true, state: { sellid: res.data } });
                } else {
                    alert('Đăng ký thất bại');
                }
            },
            onError(error, variables, context) {
                console.log(error.response?.data?.error?.message, 'error');
                alert(error.response?.data?.error?.message || error.message || 'Đăng ký thất bại');
            }
        });
    };

    const defaultValues = useMemo(() => {
        return {
            fullName: userInfoZalo?.name || '',
            phoneNumber: phoneNumberZalo || '',
            fullNameOther: '',
            shopId: '',
            customerRelationship: ''
        };
    }, [userInfoZalo, phoneNumberZalo]);

    const form = useForm({
        defaultValues,
        resolver: yupResolver(validationSchema)
    });
    const { handleSubmit, watch } = form;
    const values = watch();
    console.log(values, 'values');
    const handleBack = () => {
        navigate('/vnm-home-page', { replace: true, direction: 'backward' });
    };
    return (
        <FormProvider {...form}>
            <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', height: '100vh' }}>
                <Header
                    onBackClick={handleBack}
                    title={
                        (
                            <Typography variant="h6" fontWeight={400}>
                                Thông tin khách hàng
                            </Typography>
                        ) as unknown as string
                    }
                    style={{ background: 'transparent', boxShadow: 'none' }}
                />

                <Stack spacing={2} flex={1} p={2}>
                    <RHFTextField name="fullName" label="Tên Zalo của Anh/ Chị" disabled />

                    <RHFTextField name="phoneNumber" label="Số điện thoại" disabled />

                    <RHFSelect name="shopId" label="Trường học">
                        {outletOptions?.map((option) => (
                            <MenuItem key={option.value} value={option.value || ''}>
                                {option.label || ''}
                            </MenuItem>
                        ))}
                    </RHFSelect>

                    <RHFTextField name="fullNameOther" label="Tên của Anh/ Chị" />

                    <Stack spacing={1}>
                        <Typography variant="body2">Phụ huynh tham gia cùng con không?</Typography>

                        <RHFRadioGroup spacing={size(question) * 2} row name="customerRelationship" options={question} />
                    </Stack>
                </Stack>

                <LoadingButton
                    sx={{ backgroundColor: 'background.default', m: 2, typography: 'h3', color: 'primary.main', mb: 4 }}
                    size="large"
                    variant="outlined"
                    onClick={handleSubmit(onPressRegister)}
                    loading={mCreate.isPending}
                >
                    Đăng ký
                </LoadingButton>

                <Image
                    src={bg2}
                    alt="vnm-home-page"
                    ratio="9/16"
                    sx={{
                        zIndex: -1,
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0
                    }}
                />
            </Box>
        </FormProvider>
    );
};

export default VinamilkInfoCustomer;

const question = [
    { label: 'Có', value: '1' },
    { label: 'Không', value: '2' }
];
