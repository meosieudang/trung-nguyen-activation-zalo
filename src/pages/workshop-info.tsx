import { yupResolver } from '@hookform/resolvers/yup';
import LoadingButton from '@mui/lab/LoadingButton';
import { Box, FormControl, FormHelperText, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Header, useLocation, useNavigate } from 'zmp-ui';
import BlurView from '../components/BlurView';
import Container from '../components/Container';
import { refPermissionZalo } from '../components/PermissionZaloModal';
import { useGlobalValue } from '../components/app';
import { TYPE } from '../constant';
import { useConfirmTBWAMutation, useGetOutletQuery } from '../hooks/useApiv2';
import { Confirm, ConfirmTBWARequest } from '../types/api';

const ERROR_TEXT = 'Trường này không được để trống';

export interface IForm {
    fullName?: string;
    phoneNumber?: string;
    fullNameOther?: string;
    orderCode?: string;
    customerEmail?: string;
    shopId?: string;
}

const validationSchema = yup.object({
    fullName: yup.string(),
    phoneNumber: yup.string(),
    fullNameOther: yup.string().when('fullName', {
        is: (v) => Boolean(v),
        then: () => yup.string().required(ERROR_TEXT)
    }),
    orderCode: yup.string(),
    customerEmail: yup.string().when('fullName', {
        is: (v) => Boolean(v),
        then: () => yup.string().email('Email không hợp lệ').required(ERROR_TEXT)
    }),
    shopId: yup.string().when('fullName', {
        is: (v) => Boolean(v),
        then: () => yup.string().required(ERROR_TEXT)
    })
});

const WorkshopInfo: React.FunctionComponent = () => {
    const navigate = useNavigate();
    const { state }: { state: { code: string; type: TYPE } } = useLocation();

    const [{ userInfoZalo: user, phoneNumberZalo }] = useGlobalValue();
    const qGetOutlet = useGetOutletQuery(Number(state.code));

    const mConfirm = useConfirmTBWAMutation({
        confirmSuccess: (v: Confirm) => {
            if (state.type === TYPE.WORKSHOP) {
                return navigate('/congra-gift', { replace: true });
            }
        }
    });

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        setValue
    } = useForm<IForm>({
        defaultValues: {
            fullName: '',
            phoneNumber: '',
            orderCode: '',
            fullNameOther: '',
            customerEmail: '',
            shopId: ''
        },
        resolver: yupResolver(validationSchema)
    });

    useEffect(() => {
        // console.log(user, phoneNumberZalo, 'ppppp', code);
        if (user && phoneNumberZalo) {
            reset({
                fullName: user.name,
                phoneNumber: phoneNumberZalo,
                orderCode: `WORKSHOP-${state.code}`,
                fullNameOther: user.name
            });
        }
    }, [user, phoneNumberZalo, state.code]);

    const onSubmit = (d: IForm) => {
        if (!user) return;

        console.log(d, 'dd');
        //@ts-ignore
        const dataAPI: ConfirmTBWARequest = {
            ...d,
            zaloUserId: user?.id,
            isOnlyUserInfo: true,
            isIncluedCreateSellout: true,
            phoneNumber: _.replace(_.get(d, 'phoneNumber', ''), /^84/, '0'),
            phoneNumberOther: '',
            gifts: '',
            sellOutTypeId: 1147, // workshop id
            campaignId: Number(state.code), // note: code is campaign id
            shopId: Number(d.shopId)
        };

        mConfirm.mutate(dataAPI);
    };

    console.log(errors, 'errors form');

    const onBackClick = () => {
        if (state.type === TYPE.SCHEME) {
            const a = confirm('Xác nhận thoát?');
            if (a) {
                navigate(-1);
            }
            return;
        } else {
            const b = confirm('Bạn có muốn thoát?');
            if (b) {
                navigate('/', { replace: true });
            }
        }
    };

    // if (qGetDataFromQRCode.isLoading) return <LoadingScreen />;

    // if (qGetDataFromQRCode.error) return <ErrorScreen onRetry={qGetDataFromQRCode.refetch} />;
    return (
        <Container>
            <Header title={'Workshop'} onBackClick={onBackClick} />
            <Stack m={2} spacing={2}>
                <BlurView>
                    <Stack spacing={2}>
                        <Typography color={'primary.main'} variant="subtitle1">{`Thông tin khách hàng`}</Typography>
                        <Controller
                            name="shopId"
                            control={control}
                            render={({ field }) => (
                                <FormControl error={Boolean(errors['shopId'])}>
                                    <InputLabel>{'Chọn địa điểm'}</InputLabel>
                                    <Select {...field} label={'Chọn địa điểm'} value={field.value ?? ''}>
                                        {_.size(qGetOutlet.data?.data) > 0 ? (
                                            _.map(qGetOutlet.data?.data, (option) => {
                                                return (
                                                    <MenuItem key={option.shopId} value={option.shopId}>
                                                        {option.shopName}
                                                    </MenuItem>
                                                );
                                            })
                                        ) : (
                                            <MenuItem value="">{'Không có địa điểm nào'}</MenuItem>
                                        )}
                                    </Select>
                                    <FormHelperText>{errors['shopId']?.message as string}</FormHelperText>
                                </FormControl>
                            )}
                        />
                        <Controller
                            name="fullName"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    required
                                    label="Tên zalo của anh/chị"
                                    {...field}
                                    error={Boolean(errors['fullName'])}
                                    helperText={Boolean(errors['fullName']) && errors['fullName']?.message}
                                    disabled
                                />
                            )}
                        />
                        <Controller
                            name="phoneNumber"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    required
                                    label="Số điện thoại"
                                    {...field}
                                    error={Boolean(errors['phoneNumber'])}
                                    helperText={Boolean(errors['phoneNumber']) && errors['phoneNumber']?.message}
                                    disabled
                                />
                            )}
                        />
                        <Controller
                            name="fullNameOther"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    required
                                    label="Tên của Anh/ Chị"
                                    {...field}
                                    error={Boolean(errors['fullNameOther'])}
                                    helperText={Boolean(errors['fullNameOther']) && errors['fullNameOther']?.message}
                                />
                            )}
                        />
                        <Controller
                            name="customerEmail"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    required
                                    label="Email của anh/chị"
                                    {...field}
                                    error={Boolean(errors['customerEmail'])}
                                    helperText={Boolean(errors['customerEmail']) && errors['customerEmail']?.message}
                                />
                            )}
                        />
                    </Stack>
                </BlurView>
            </Stack>
            <Stack px={2} pt={1}>
                <LoadingButton
                    onClick={_.isEmpty(user) ? () => refPermissionZalo.current?.toggle() : handleSubmit(onSubmit)}
                    size="large"
                    fullWidth
                    variant="contained"
                    loading={mConfirm.isPending}
                    disabled={mConfirm.isPending}
                >
                    {`Xác nhận`}
                </LoadingButton>
            </Stack>
        </Container>
    );
};

export default WorkshopInfo;
