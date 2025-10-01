import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Card, CardContent, Divider, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useEffect, useMemo } from 'react';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useCreateCustomer, useGetSurvey } from 'src/api';
import { useGlobalValue } from 'src/components/app';
import { RHFCheckbox, RHFMultiCheckbox, RHFRadioGroup, RHFTextField } from 'src/components/hook-form';
import { LixilBgImage, LixilTopImage } from 'src/components/lixil';
import { bgGradient } from 'src/theme/css';
import { CreateCustomerType, ISurvey } from 'src/types';
import * as yup from 'yup';
import { Page, useLocation, useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import { InfoCustomerFormType } from './lixil-info-customer/lixil-info-customer-view';
import { toast } from 'src/components/snackbar';
//
const validationSchema = yup.object().shape({
    questions: yup.array().of(
        yup.object().shape({
            answers: yup.array().of(
                yup.object().shape({
                    id: yup.number(),
                    typing: yup.boolean().nullable(),
                    selected: yup.boolean().nullable(),
                    text: yup
                        .string()
                        .nullable()
                        .when(['typing', 'selected', 'questionType', 'required'], ([typing, selected, questionType, required]) => {
                            return (Boolean(typing) && Boolean(selected)) || (['text', 'number'].includes(questionType) && required === 1)
                                ? questionType === 'number'
                                    ? yup
                                          .number()
                                          .required('Câu trả lời số là bắt buộc')
                                          .positive('Phải lớn hơn 0')
                                          .typeError('Vui lòng nhập số')
                                          .integer('Vui lòng nhập số nguyên')
                                    : yup.string().required('Vui lòng nhập')
                                : yup.string().nullable();
                        }),
                    questionType: yup.string(),
                    required: yup.number()
                })
            ),
            checkboxAnswer: yup.array().when(['required', 'questionType'], ([required, questionType]) => {
                return required === 1 && questionType === 'checkbox'
                    ? yup.array().min(1, 'Câu trả lời là bắt buộc')
                    : yup.array().of(yup.string());
            }),
            radioAnswer: yup.string().when(['required', 'questionType'], ([required, questionType]) => {
                return required === 1 && questionType === 'radio'
                    ? yup.string().required('Câu trả lời là bắt buộc')
                    : yup.string().nullable();
            }),
            required: yup.number()
        })
    )
});

type FormType = yup.InferType<typeof validationSchema>;

const LixilSurveyCustomer = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const info: InfoCustomerFormType = location.state?.info;
    const [{ projectType }] = useGlobalValue();

    const mCreateCustomer = useCreateCustomer();

    const qGetSurvey = useGetSurvey(projectType || '');
    const surveyData = qGetSurvey.data;

    console.log(info, 'info');
    const onSubmit = (data: FormType) => {
        console.log('onSubmit', data);

        const survey = _.flatMap(data.questions, 'answers')
            .filter((s) => s.selected)
            .map((s) => ({
                questionId: s.questionId,
                answerId: s.id,
                answerText: s.text,
                sellId: 0
            }));

        const payload: CreateCustomerType = {
            customerName: info.fullName,
            customerMobile: info.phoneNumber,
            customerAge: _.toNumber(info.age),
            customerProvince: _.toNumber(info.province),
            customerDistrict: _.toNumber(info.district),
            survey,
            campaignId: _.toNumber(projectType)
        };

        mCreateCustomer.mutate(payload, {
            onSuccess(rs) {
                console.log('success', rs);
                if (rs.data > 0) {
                    navigate('/lixil-term-condition', { replace: true, state: { info, questions: data.questions }, direction: 'forward' });
                } else {
                    toast.error('Gửi thông tin thất bại');
                }
            },
            onError(error) {
                console.log(error, 'error');
                toast.error(error.message);
            }
        });
    };

    const defaultValues = useMemo(() => {
        return {
            questions: surveyData?.map((item) => ({
                ...item,
                checkboxAnswer: _.filter(item.answers, (s) => s.selected),
                radioAnswer: '',
                answers: item.answers.map((answer) => ({
                    ...answer,
                    questionType: item.questionType,
                    required: item.required
                }))
            }))
        };
    }, [surveyData]);

    const form = useForm<FormType>({
        defaultValues,
        resolver: yupResolver(validationSchema)
    });
    const {
        handleSubmit,
        watch,
        reset,
        formState: { errors },
        clearErrors
    } = form;
    const values = watch();

    console.log(values.questions, 'values');
    console.log(errors, 'errors');
    useEffect(() => {
        if (surveyData?.length > 0) {
            reset(defaultValues);
        }
    }, [surveyData, reset]);

    const handleBack = () => {
        navigate('/lixil-info-customer', { replace: true, direction: 'backward', state: { info } });
    };

    return (
        <FormProvider {...form}>
            <Page>
                <Header
                    onBackClick={handleBack}
                    title={'Khảo sát khách hàng'}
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
                    <Typography
                        variant="h1"
                        color={'primary.main'}
                        whiteSpace={'pre-line'}
                        textAlign={'center'}
                        textTransform={'uppercase'}
                    >
                        {`Khảo sát\nkhách hàng`}
                    </Typography>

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
                        <CardContent
                            sx={{
                                p: 2,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 2,
                                height: 'calc(100vh - 400px)',
                                overflowY: 'auto'
                            }}
                        >
                            {qGetSurvey.isLoading ? (
                                <Typography textAlign={'center'}>Đang tải dữ liệu...</Typography>
                            ) : (
                                _.map(surveyData, (item, index) => <SurveyQuestionItem key={item.id} item={item} index={index} />)
                            )}
                        </CardContent>
                    </Card>

                    <LoadingButton
                        sx={{ mt: -4, alignSelf: 'center', px: 4, textTransform: 'uppercase', fontWeight: 400 }}
                        variant="contained"
                        onClick={handleSubmit(onSubmit)}
                        color="primary"
                        loading={mCreateCustomer.isPending}
                        disabled={qGetSurvey.isLoading}
                    >
                        Gửi thông tin
                    </LoadingButton>
                </Stack>
                <LixilBgImage />
            </Page>
        </FormProvider>
    );
};

export default LixilSurveyCustomer;

const SurveyQuestionItem = ({ item, index }: { item: ISurvey; index: number }) => {
    const { questionName, questionType, answers, questionId } = item;
    const { watch, setValue, clearErrors } = useFormContext();
    const values = watch();

    const options = useMemo(() => {
        return answers.map((answer) => ({
            value: answer.id,
            label: answer.label,
            typing: answer.typing
        }));
    }, [answers]);

    return (
        <Stack spacing={1}>
            <Typography variant="subtitle2" color={'primary.main'} fontWeight={600}>
                {index + 1}. {questionName}
            </Typography>

            {questionType === 'radio' && (
                <RHFRadioGroup
                    name={`questions.${index}.radioAnswer`}
                    options={options}
                    sx={{
                        '& .MuiFormControlLabel-root': {
                            color: 'background.paper'
                        },
                        '& .MuiButtonBase-root.MuiRadio-root.Mui-checked': {
                            color: 'background.paper'
                        }
                    }}
                    renderOther={(option, optionIndex) => {
                        return (
                            option.typing &&
                            _.toString(option.value) === _.toString(values?.questions?.[index]?.radioAnswer) && (
                                <RHFTextField
                                    name={`questions.${index}.answers.${optionIndex}.text`}
                                    size="small"
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                />
                            )
                        );
                    }}
                    onChange={(e) => {
                        clearErrors(`questions.${index}.radioAnswer`);
                        setValue(`questions.${index}.radioAnswer`, e.target.value);
                        answers.forEach((answer, answerIndex) => {
                            setValue(
                                `questions.${index}.answers.${answerIndex}.selected`,
                                _.toString(answer.id) === _.toString(e.target.value)
                            );
                            setValue(`questions.${index}.answers.${answerIndex}.text`, '');
                        });
                    }}
                />
            )}

            {questionType === 'text' && (
                <Stack spacing={2}>
                    {answers.map((option, optionIndex) => (
                        <RHFTextField
                            key={option.value}
                            name={`questions.${index}.answers.${optionIndex}.text`}
                            size="small"
                            sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                            label={option.label}
                            onChange={(e) => {
                                setValue(`questions.${index}.answers.${optionIndex}.text`, e.target.value);
                                setValue(
                                    `questions.${index}.answers.${optionIndex}.selected`,
                                    values?.questions?.[index]?.answers?.[optionIndex]?.text ? true : false
                                );
                            }}
                        />
                    ))}
                </Stack>
            )}

            {questionType === 'number' && (
                <Stack spacing={2}>
                    {answers.map((option, optionIndex) => (
                        <RHFTextField
                            key={option.value}
                            name={`questions.${index}.answers.${optionIndex}.text`}
                            size="small"
                            sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                            type="number"
                            label={option.label}
                            onChange={(e) => {
                                setValue(`questions.${index}.answers.${optionIndex}.text`, e.target.value);
                                setValue(
                                    `questions.${index}.answers.${optionIndex}.selected`,
                                    values?.questions?.[index]?.answers?.[optionIndex]?.text ? true : false
                                );
                            }}
                        />
                    ))}
                </Stack>
            )}

            {questionType === 'checkbox' && (
                <RHFMultiCheckbox
                    name={`questions.${index}.checkboxAnswer`}
                    options={options}
                    sx={{
                        '& .MuiFormControlLabel-root': {
                            color: 'background.paper'
                        },
                        '& .MuiButtonBase-root.MuiCheckbox-root.Mui-checked': {
                            color: 'background.paper'
                        }
                    }}
                    renderOther={(option, optionIndex) => {
                        return (
                            option.typing &&
                            values?.questions?.[index]?.checkboxAnswer?.includes(option.value) && (
                                <RHFTextField
                                    name={`questions.${index}.answers.${optionIndex}.text`}
                                    size="small"
                                    sx={{ borderRadius: 1, '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
                                />
                            )
                        );
                    }}
                    handleOtherChange={(values: any[], optionIndex: number) => {
                        answers.forEach((answer, answerIndex) => {
                            setValue(`questions.${index}.answers.${answerIndex}.selected`, values.includes(answer.id));
                            setValue(`questions.${index}.answers.${answerIndex}.text`, '');
                        });
                    }}
                />
            )}

            <Divider sx={{ borderStyle: 'dashed' }} />
        </Stack>
    );
};
