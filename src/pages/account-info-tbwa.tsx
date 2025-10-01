import { yupResolver } from '@hookform/resolvers/yup';
import LoadingButton from '@mui/lab/LoadingButton';
import { Stack, TextField, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Header, useLocation, useNavigate } from 'zmp-ui';
import BlurView from '../components/BlurView';
import Container from '../components/Container';
import { refPermissionZalo } from '../components/PermissionZaloModal';
import { useGlobalValue } from '../components/app';
import ErrorScreen from '../components/error-screen';
import LoadingScreen from '../components/loading-screen';
import { TYPE } from '../constant';
import { useConfirmMutation, useGetDataFromQRCode } from '../hooks/useApiv2';
import { Confirm, ReportContent } from '../types/api';

const ERROR_TEXT = 'Trường này không được để trống';
const ERROR_PHONE = 'SĐT không hợp lệ';

const regexPhoneVN = /((^(\+84|84|0|0084){1})(3|5|7|8|9))+([0-9]{8})$/;

export interface IForm {
    fullName?: string;
    phoneNumber?: string;
    fullNameOther?: string;
    orderCode?: string;
    customerEmail?: string;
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
    })
});

const AccountInfoTBWA: React.FunctionComponent = () => {
    const navigate = useNavigate();
    const { state }: { state: { code: string; type: TYPE } } = useLocation();
    const { code, type } = state ?? {};

    const [{ userInfoZalo: user, phoneNumberZalo }] = useGlobalValue();

    const mConfirm = useConfirmMutation({
        confirmSuccess: (v: Confirm) => {
            if (type === TYPE.TBWA) {
                return navigate('/congra-gift', { replace: true });
            }
        }
    });

    const qGetDataFromQRCode = useGetDataFromQRCode({ orderCode: code });

    const qrCodeData = qGetDataFromQRCode.data?.data;

    const content: ReportContent = qrCodeData && JSON?.parse(qrCodeData?.content ?? '');
    console.log(content, 'content');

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
            customerEmail: ''
        },
        resolver: yupResolver(validationSchema)
    });

    useEffect(() => {
        // console.log(user, phoneNumberZalo, 'ppppp', code);
        if (user && phoneNumberZalo) {
            reset({
                fullName: user.name,
                phoneNumber: phoneNumberZalo,
                orderCode: code ?? '',
                fullNameOther: ''
            });
        }
    }, [user, phoneNumberZalo, code]);

    const onSubmit = (d: IForm) => {
        if (!user) {
            refPermissionZalo.current?.toggle();
            return;
        }
        console.log(d, 'dd');
        const dataAPI: IForm & {
            phoneNumberOther: string;
            zaloUserId: string;
            isOnlyUserInfo: boolean;
            type?: TYPE;
            isIncluedCreateSellout: boolean;
        } = {
            ...d,
            zaloUserId: user?.id,
            isOnlyUserInfo: true,
            type,
            isIncluedCreateSellout: true,
            phoneNumber: _.replace(_.get(d, 'phoneNumber', ''), /^84/, '0'),
            phoneNumberOther: ''
        };

        mConfirm.mutate(dataAPI);
    };

    console.log(errors, 'errors form');

    const onBackClick = () => {
        if (type === TYPE.SCHEME) {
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

    if (qGetDataFromQRCode.isLoading) return <LoadingScreen />;

    if (qGetDataFromQRCode.error)
        return (
            <ErrorScreen
                errorText={_.get(qGetDataFromQRCode, 'error.response.data.error.message', 'Không tìm thấy dữ liệu!')}
                onRetry={qGetDataFromQRCode.refetch}
            />
        );
    return (
        <Container>
            <Header title={content?.giftTypeName ?? 'CREGift'} onBackClick={onBackClick} />
            <Stack m={2} spacing={2}>
                <BlurView>
                    <Stack spacing={2}>
                        <Typography color={'primary.main'} variant="subtitle1">{`Thông tin khách hàng`}</Typography>
                        <Controller
                            name="fullName"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    required
                                    label="Tên của anh/chị"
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
            <Stack px={2} py={1}>
                <LoadingButton
                    onClick={_.isEmpty(user) ? () => refPermissionZalo.current?.toggle() : handleSubmit(onSubmit)}
                    size="large"
                    fullWidth
                    variant="contained"
                    disabled={Boolean(qGetDataFromQRCode.error) || mConfirm.isPending}
                    loading={mConfirm.isPending}
                >
                    {`Xác nhận`}
                </LoadingButton>
            </Stack>
        </Container>
    );
};

export default AccountInfoTBWA;
