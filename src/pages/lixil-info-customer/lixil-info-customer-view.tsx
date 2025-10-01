import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { alpha, Card, CardContent, Link, MenuItem, Stack, Typography } from '@mui/material';
import { useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useGlobalValue } from 'src/components/app';
import { RHFCheckbox, RHFSelect, RHFTextField } from 'src/components/hook-form';
import { LixilBgImage, LixilTagline, LixilTopImage } from 'src/components/lixil';
import { useBoolean } from 'src/hooks/use-boolean';
import { bgGradient } from 'src/theme/css';
import districts from 'src/utils/districts';
import provinces from 'src/utils/provinces';
import * as yup from 'yup';
import { Page, useLocation, useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import TermDialog from './term-dialog';
import { useGetTermCondition } from 'src/api';
//
const validationSchema = yup.object().shape({
    fullName: yup.string().required('Không được để trống'),
    phoneNumber: yup.string().required('Không được để trống'),
    age: yup.string().required('Không được để trống'),
    province: yup.string().required('Không được để trống'),
    district: yup.string().when('province', ([province]) => {
        if (_.toString(province) === '79') {
            return yup.string().required('Không được để trống');
        }
        return yup.string().notRequired();
    }),
    terms: yup.boolean().oneOf([true], 'Vui lòng đồng ý điều khoản sử dụng thông tin cá nhân')
});

export type InfoCustomerFormType = yup.InferType<typeof validationSchema>;

export default function LixilInfoCustomerView() {
    const [{ userInfoZalo, phoneNumberZalo, projectType }] = useGlobalValue();
    const navigate = useNavigate();
    const location = useLocation();
    const info = location.state?.info;

    const qGetTerm = useGetTermCondition(projectType || '');

    const defaultValues = useMemo(() => {
        return {
            fullName: info?.fullName || '',
            phoneNumber: info?.phoneNumber || phoneNumberZalo || '',
            age: info?.age || '',
            province: info?.province || '',
            district: info?.district || '',
            terms: info?.terms || false
        };
    }, [userInfoZalo, phoneNumberZalo, info]);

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
    }, [defaultValues, info, reset, userInfoZalo, phoneNumberZalo]);

    console.log(values, 'values');

    const handleBack = () => {
        navigate('/lixil-home-page', { replace: true, direction: 'backward' });
    };

    const onSubmit = (data: InfoCustomerFormType) => {
        console.log(data, 'data');
        navigate('/lixil-survey-customer', { replace: true, state: { info: data }, direction: 'forward' });
    };

    const districtOptions = useMemo(() => {
        return districts?.filter((option) => _.toString(option.provinceId) === _.toString(values.province));
    }, [values.province]);
    const confirm = useBoolean();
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
                <Stack p={2} justifyContent={'center'}>
                    <LixilTopImage />
                    <LixilTagline />

                    <Card
                        sx={{
                            ...bgGradient({
                                startColor: '#73dbf4',
                                endColor: alpha('#73dbf4', 0.9),
                                direction: '135deg'
                            }),
                            border: 1,
                            borderColor: 'background.paper',
                            borderRadius: 2,
                            pb: 3
                        }}
                    >
                        <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Stack spacing={0.5}>
                                <Typography textTransform={'uppercase'} variant="subtitle2" color={'primary.main'}>
                                    Họ và tên
                                </Typography>
                                <RHFTextField
                                    size="small"
                                    name="fullName"
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                />
                            </Stack>

                            <Stack spacing={0.5}>
                                <Typography textTransform={'uppercase'} variant="subtitle2" color={'primary.main'}>
                                    Số điện thoại
                                </Typography>
                                <RHFTextField
                                    size="small"
                                    name="phoneNumber"
                                    disabled
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                />
                            </Stack>

                            <Stack spacing={0.5} flex={1}>
                                <Typography textTransform={'uppercase'} variant="subtitle2" color={'primary.main'}>
                                    Độ tuổi
                                </Typography>
                                <RHFSelect
                                    name="age"
                                    size="small"
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                >
                                    {ageOptions?.map((option) => (
                                        <MenuItem key={option.value} value={option.value || ''}>
                                            {option.label || ''}
                                        </MenuItem>
                                    ))}
                                </RHFSelect>
                            </Stack>

                            <Stack spacing={0.5} flex={1}>
                                <Typography textTransform={'uppercase'} variant="subtitle2" color={'primary.main'}>
                                    Sinh sống
                                </Typography>
                                <RHFSelect
                                    name="province"
                                    size="small"
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                    onChange={(e) => {
                                        clearErrors('province');
                                        setValue('province', e.target.value);
                                        setValue('district', '');
                                    }}
                                >
                                    {provinces?.map((option) => (
                                        <MenuItem key={option.Id} value={option.Id || ''}>
                                            {option.Name || ''}
                                        </MenuItem>
                                    ))}
                                </RHFSelect>
                            </Stack>

                            {_.toString(values.province) === '79' && (
                                <Stack spacing={0.5} flex={1}>
                                    <Typography textTransform={'uppercase'} variant="subtitle2" color={'primary.main'}>
                                        Quận
                                    </Typography>
                                    <RHFSelect
                                        disabled={!values.province}
                                        name="district"
                                        size="small"
                                        sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                    >
                                        {districtOptions?.map((option) => (
                                            <MenuItem key={option.Id} value={option.Id || ''}>
                                                {option.Name || ''}
                                            </MenuItem>
                                        ))}
                                    </RHFSelect>
                                </Stack>
                            )}

                            <RHFCheckbox
                                name="terms"
                                label={
                                    <Typography variant="caption" color={'background.paper'}>
                                        Tôi đồng ý điều khoản sử dụng thông tin cá nhân.{' '}
                                        <Link sx={{ textDecoration: 'underline' }} href="#" onClick={confirm.onTrue}>
                                            Xem điều khoản
                                        </Link>
                                    </Typography>
                                }
                            />
                        </CardContent>
                    </Card>

                    <LoadingButton
                        sx={{ mt: -2, alignSelf: 'center', px: 4, textTransform: 'uppercase', fontWeight: 400 }}
                        variant="contained"
                        onClick={handleSubmit(onSubmit)}
                        color="primary"
                    >
                        Tiếp tục
                    </LoadingButton>
                </Stack>

                <LixilBgImage />
                <TermDialog open={confirm.value} onClose={confirm.onFalse} term={qGetTerm.data?.data} />
            </Page>
        </FormProvider>
    );
}

const ageOptions = [
    { label: 'Dưới 18 tuổi', value: 1 },
    { label: '18 tuổi - 25 tuổi', value: 2 },
    { label: '26 tuổi - 40 tuổi', value: 3 },
    { label: 'Trên 40 tuổi', value: 4 }
];
