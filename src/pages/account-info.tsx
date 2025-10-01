import { yupResolver } from '@hookform/resolvers/yup';
import LoadingButton from '@mui/lab/LoadingButton';
import { Alert, AlertTitle, Box, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { RHFTextField } from 'src/components/hook-form';
import { toast } from 'src/components/snackbar';
import * as yup from 'yup';
import { Header, Page, useLocation, useNavigate } from 'zmp-ui';
import { refPermissionZalo } from '../components/PermissionZaloModal';
import { useGlobalValue } from '../components/app';
import ErrorScreen from '../components/error-screen';
import GiftItem from '../components/gift-item';
import LoadingScreen from '../components/loading-screen';
import { TYPE } from '../constant';
import { useCheckPhoneNumber, useConfirmMutation, useGetDataFromQRCode } from '../hooks/useApiv2';
import { Confirm, ReportContent } from '../types/api';
import { replace84 } from '../utils';

const ERROR_TEXT = 'Trường này không được để trống';
const ERROR_PHONE = 'SĐT không hợp lệ';

const regexPhoneVN = /((^(\+84|84|0|0084){1})(3|5|7|8|9))+([0-9]{8})$/;

const validationSchema = yup.object({
    fullName: yup.string(),
    phoneNumber: yup.string(),
    phoneNumberOther: yup.string().matches(regexPhoneVN, { excludeEmptyString: true, message: ERROR_PHONE }).nullable().notRequired(),
    fullNameOther: yup.string().when('fullName', {
        is: (v) => Boolean(v),
        then: () => yup.string().required(ERROR_TEXT)
    }),
    // fullNameOther: yup.string().required(ERROR_TEXT),
    orderCode: yup.string()
});

const AccountInfo: React.FunctionComponent = () => {
    const navigate = useNavigate();
    const { state }: { state: { code: string; type: TYPE } } = useLocation();
    const { type, code } = state ?? {};
    const [{ userInfoZalo: user, phoneNumberZalo }] = useGlobalValue();
    const mConfirm = useConfirmMutation({
        confirmSuccess: (v: Confirm) => {
            if (type === TYPE.LUCKY_DRAW) {
                return navigate(`/game/${code}/${type}`, { replace: true, state: v });
            }
            if (type === TYPE.SCHEME) {
                return navigate('/congra-gift', { replace: true });
                // return navigate(`/scheme/${code}/${type}`, { replace: true, state: v });
            }
            return navigate(`/qr-code/${code}`, { replace: true });
        }
    });
    const mCheckPhone = useCheckPhoneNumber({
        success(isValid, dataHookForm) {
            if (isValid) {
                // if true => this user zalo can recieve gift
                handleConfirm(dataHookForm);
            } else {
                toast.error(`Số điện thoại này đã tham gia chương trình. Vui lòng liên hệ PG!`);
            }
        }
    });
    const qGetDataFromQRCode = useGetDataFromQRCode({ orderCode: code });

    const qrCodeData = qGetDataFromQRCode.data?.data;
    // const luckyDrawGiftData = qGetDataLuckyGift.data?.data;

    // console.log(user, phoneNumberZalo, 'AccountInfo', qrCodeData);
    const content: ReportContent = _.size(qrCodeData?.content) ? JSON.parse(qrCodeData?.content ?? '') : null;
    console.log(content, 'content');

    const methods = useForm({
        defaultValues: {
            fullName: '',
            phoneNumber: '',
            orderCode: '',
            phoneNumberOther: '',
            fullNameOther: ''
        },
        resolver: yupResolver(validationSchema)
    });
    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        setValue
    } = methods;

    useEffect(() => {
        // console.log(user, phoneNumberZalo, 'ppppp', code);
        if (user && phoneNumberZalo) {
            reset({
                fullName: user.name,
                phoneNumber: phoneNumberZalo,
                orderCode: code ?? '',
                fullNameOther: user.name
            });
        }
    }, [user, phoneNumberZalo, code]);

    const handleCheckPhone = ({ phone, dataHookForm }) => {
        mCheckPhone.mutate({ mobile: phone, campaignId: qrCodeData?.campaignId, dataHookForm });
    };

    const handleConfirm = (d: Confirm) => {
        if (!user) {
            refPermissionZalo.current?.toggle();
            return;
        }
        console.log(d, 'dd');
        // const giftsD = type === TYPE.SCHEME ? state : type === TYPE.LUCKY_DRAW ? luckyDrawGiftData : [];
        const dataAPI: Confirm & { zaloUserId: string; isOnlyUserInfo: boolean; type?: TYPE; isIncluedCreateSellout: boolean } = {
            ...d,
            // gifts: JSON.stringify(giftsD),
            zaloUserId: user?.id,
            isOnlyUserInfo: true,
            type,
            isIncluedCreateSellout: true,
            phoneNumber: replace84(d.phoneNumber),
            phoneNumberOther: replace84(d.phoneNumberOther)
        };

        // const datatest: Confirm & { zaloUserId: string; isOnlyUserInfo: boolean; type?: TYPE }  = {
        //     fullName: 'A',
        //     fullNameOther:'A',
        //     orderCode: code ?? '',
        //     phoneNumber:'+84123456789',
        //     zaloUserId: '12121212121',
        //     isOnlyUserInfo: true,
        //     type
        // }
        // const content = JSON.parse(_.get(value3, 'data.data.content'))
        // const newSamples = _.map(content.samples, t=> ({...t, giftName: t.productName}))
        mConfirm.mutate(dataAPI);
    };

    const onSubmit = (d: Confirm) => {
        console.log(user, 'user');

        if (!user) {
            refPermissionZalo.current?.toggle();
            return;
        }
        // handle check phone
        const hasSamePhone = content.phoneInput === replace84(_.get(d, 'phoneNumber'));

        if (!hasSamePhone) {
            handleCheckPhone({ phone: replace84(_.get(d, 'phoneNumber')), dataHookForm: d });
            return;
        }

        // submit
        handleConfirm(d);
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
    const hasMatchPhone = _.isEqual(_.get(content, 'phoneInput', ''), phoneNumberZalo);
    if (qGetDataFromQRCode.isLoading) return <LoadingScreen />;

    if (qGetDataFromQRCode.error)
        return (
            <ErrorScreen
                errorText={_.get(qGetDataFromQRCode, 'error.response.data.error.message', 'Không tìm thấy dữ liệu!')}
                onRetry={qGetDataFromQRCode.refetch}
            />
        );
    return (
        <FormProvider {...methods}>
            <Page>
                <Header title={qrCodeData?.shopName ?? 'CREGift'} showBackIcon={false} />

                {!hasMatchPhone && Boolean(user) ? (
                    <Alert severity="error">
                        <AlertTitle>Lưu ý</AlertTitle>
                        {`Số điện thoại zalo không đúng với số điện thoại đã cung cấp`}
                    </Alert>
                ) : null}

                <Stack m={2} spacing={3}>
                    <Stack spacing={2} bgcolor={'background.neutral'} p={2} borderRadius={2}>
                        <Typography color={'primary.main'} variant="subtitle1">{`Thông tin người nhận quà`}</Typography>
                        <RHFTextField variant="filled" name="fullName" label="Tên Zalo của Anh/ Chị" disabled />
                        <RHFTextField variant="filled" name="phoneNumber" label="Số điện thoại" disabled />
                        <RHFTextField variant="filled" name="phoneNumberOther" label="Số điện thoại liên hệ khác (nếu có)" />
                        <RHFTextField variant="filled" name="fullNameOther" label="Tên của Anh/ Chị" />
                    </Stack>

                    {_.toNumber(content?.totalAmount) > 0 && (
                        <Stack spacing={2} bgcolor={'background.neutral'} p={2} borderRadius={2}>
                            <Typography color={'primary.main'} variant="subtitle1">{`Thông tin hóa đơn`}</Typography>
                            <TextField
                                variant="filled"
                                value={new Intl.NumberFormat().format(_.toNumber(content?.totalAmount))}
                                label="Tổng tiền"
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">VND</InputAdornment>
                                }}
                                disabled
                            />
                        </Stack>
                    )}
                    {!_.isEmpty(_.get(content, 'products')) && (
                        <Stack spacing={2} bgcolor={'background.neutral'} p={2} borderRadius={2}>
                            <Typography color={'primary.main'} variant="subtitle1">{`Thông tin sản phẩm mua`}</Typography>
                            {_.map(content?.products ?? [], (t) => (
                                //@ts-ignore
                                <GiftItem key={t.productId} {...t} giftName={t.productName} createdDate={undefined} useImgDefaultProduct />
                            ))}
                        </Stack>
                    )}

                    {(!_.isEmpty(content?.gifts) || !_.isEmpty(content?.samples)) && (
                        <Stack spacing={2} bgcolor={'background.neutral'} p={2} borderRadius={2}>
                            <Typography color={'primary.main'} variant="subtitle1">{`Thông tin quà tặng`}</Typography>
                            {_.includes([TYPE.DEFAULT, TYPE.SCHEME], type) &&
                                (content?.gifts ?? []).map((t) => (
                                    <GiftItem key={t.giftId} {...t} createdDate={qrCodeData?.createdDate?.toString()} />
                                ))}
                            {_.map(content?.samples ?? [], (t) => (
                                //@ts-ignore
                                <GiftItem key={t.giftId} {...t} createdDate={qrCodeData?.createdDate?.toString()} />
                            ))}
                            {type === TYPE.LUCKY_DRAW && (
                                //@ts-ignore
                                <GiftItem giftName="Vòng quay may mắn" quantity={1} createdDate={qrCodeData?.createdDate?.toString()} />
                            )}
                        </Stack>
                    )}
                </Stack>

                <Box m={2} mb={4}>
                    <LoadingButton
                        onClick={_.isEmpty(user) ? () => refPermissionZalo.current?.toggle() : handleSubmit(onSubmit)}
                        size="large"
                        fullWidth
                        variant="contained"
                        disabled={
                            Boolean(qGetDataFromQRCode.error) ||
                            (!hasMatchPhone && Boolean(user)) ||
                            mConfirm.isPending ||
                            mCheckPhone.isPending
                        }
                        loading={mConfirm.isPending || mCheckPhone.isPending}
                    >
                        {_.includes([TYPE.LUCKY_DRAW], type) ? `Tiếp theo` : `Xác nhận`}
                    </LoadingButton>
                </Box>
            </Page>
        </FormProvider>
    );
};

export default AccountInfo;
