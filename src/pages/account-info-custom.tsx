import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
    Box,
    Checkbox,
    FormControl,
    FormControlLabel,
    FormGroup,
    FormHelperText,
    FormLabel,
    InputLabel,
    MenuItem,
    Radio,
    RadioGroup,
    Select,
    Stack,
    TextField,
    Typography
} from '@mui/material';
import React, { Fragment } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Header, useNavigate } from 'zmp-ui';
import { useGlobalValue } from '../components/app';
import BlurView from '../components/BlurView';
import Container from '../components/Container';
import { refPermissionZalo } from '../components/PermissionZaloModal';
import { TYPE } from '../constant';
import { useParams } from 'src/hooks/use-params';

const AccountInfoCustom = () => {
    const navigate = useNavigate();
    const { code, type } = useParams();
    const [{ userInfoZalo, phoneNumberZalo }] = useGlobalValue();

    // const fieldList = [
    //     { key: 'firstName', label: 'First Name', type: 'text', required: true, requiredMessage: 'please add', defaultValue: '' },
    //     { key: 'lastName', label: 'Last Name', type: 'text', required: true, requiredMessage: 'please add', defaultValue: 'bb' },
    //     {
    //         key: 'email',
    //         label: 'Email',
    //         type: 'text',
    //         required: false,
    //         validation: 'email',
    //         requiredMessage: 'please add',
    //         defaultValue: 'bb'
    //     },
    //     {
    //         key: 'phoneNumberOther',
    //         label: 'Phone Number Other',
    //         type: 'text',
    //         required: false,
    //         regex: /((^(\+84|84|0|0084){1})(3|5|7|8|9))+([0-9]{8})$/,
    //         requiredMessage: 'please add',
    //         defaultValue: ''
    //     },
    //     {
    //         key: 'subscribe',
    //         label: 'Subscribe to Newsletter',
    //         type: 'checkbox',
    //         requiredMessage: 'please add',
    //         required: true,
    //         defaultValue: true
    //     },
    //     {
    //         key: 'gender',
    //         label: 'Gender',
    //         type: 'select',
    //         options: ['Male', 'Female', 'Other'],
    //         required: true,
    //         requiredMessage: 'please add',
    //         defaultValue: ''
    //     },
    //     {
    //         key: 'color',
    //         label: 'Favorite Color',
    //         type: 'radio',
    //         options: ['Red', 'Blue', 'Green'],
    //         required: true,
    //         requiredMessage: 'please add',
    //         defaultValue: 'Red'
    //     },
    //     {
    //         key: 'hobbies',
    //         label: 'Hobbies',
    //         type: 'multi-checkbox',
    //         options: ['Reading', 'Sports', 'Music', 'Traveling'],
    //         required: true,
    //         requiredMessage: 'Please select at least one hobby',
    //         defaultValue: []
    //     },
    //     {
    //         key: 'hobbies-2',
    //         label: 'Hobbies-2',
    //         type: 'multi-checkbox',
    //         options: ['Reading-2', 'Sports-2', 'Music-2', 'Traveling-2'],
    //         required: false,
    //         requiredMessage: 'Please select at least one hobby 2',
    //         defaultValue: []
    //     }
    // ];

    const fieldList = [
        {
            key: 'fullName',
            label: 'Tên Zalo của Anh/ Chị',
            type: 'text',
            required: false,
            requiredMessage: '',
            defaultValue: ''
        },
        {
            key: 'phoneNumber',
            label: 'Số điện thoại',
            type: 'text',
            required: false,
            requiredMessage: '',
            defaultValue: ''
        },
        {
            key: 'phoneNumberOther',
            label: 'Số điện thoại liên hệ khác (nếu có)',
            type: 'text',
            required: false,
            requiredMessage: '',
            defaultValue: ''
        },
        {
            key: 'fullNameOther',
            label: 'Tên của Anh/ Chị',
            type: 'text',
            required: true,
            requiredMessage: 'Vui lòng nhập tên của Anh/ Chị',
            defaultValue: ''
        }
    ];

    // Dynamically create Yup validation schema based on fieldList
    const createValidationSchema = (fields) => {
        const schemaShape = fields.reduce((schema, field) => {
            let fieldSchema;
            switch (field.type) {
                case 'text':
                    fieldSchema = yup.string();
                    if (field.required) {
                        fieldSchema = fieldSchema.required(field.requiredMessage || `${field.label} is required`);
                    }
                    if (field.validation === 'email') {
                        fieldSchema = fieldSchema.email('Invalid email format');
                    }
                    if (field.regex) {
                        fieldSchema = fieldSchema.matches(field.regex, { message: `Invalid ${field.label} format` });
                    }
                    break;
                case 'checkbox':
                    fieldSchema = yup.boolean();
                    if (field.required) {
                        fieldSchema = fieldSchema.oneOf([true], field.requiredMessage || `${field.label} is required`);
                    }
                    break;
                case 'select':
                case 'radio':
                    fieldSchema = yup.string();
                    if (field.required) {
                        fieldSchema = fieldSchema.required(field.requiredMessage || `${field.label} is required`);
                    }
                    break;
                case 'multi-checkbox':
                    fieldSchema = yup.array();
                    if (field.required) {
                        fieldSchema = fieldSchema.min(1, field.requiredMessage || `${field.label} is required`);
                    }
                    break;
                default:
                    fieldSchema = yup.mixed();
            }
            schema[field.key] = fieldSchema;
            return schema;
        }, {});

        return yup.object().shape(schemaShape);
    };

    const validationSchema = createValidationSchema(fieldList);

    // Initialize react-hook-form with Yup validation
    const {
        setValue,
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: async () => _.mapValues(_.keyBy(fieldList, 'key'), 'defaultValue')
        // defaultValues: {}
    });

    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };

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

    const handleChangeMultiCheckbox = (e, option, value, onChange) => {
        const newValue = Array.isArray(value) ? [...value] : [];
        if (e.target.checked) {
            newValue.push(option);
        } else {
            const index = newValue.indexOf(option);
            if (index > -1) {
                newValue.splice(index, 1);
            }
        }
        onChange(newValue);
    };
    console.log(errors);
    console.log(validationSchema, 'validationSchema');

    return (
        <Container>
            <Header title={'Thông tin người nhận quà'} onBackClick={onBackClick} />
            <Stack m={2} spacing={2}>
                <BlurView>
                    <Stack spacing={2}>
                        <Typography color={'primary.main'} variant="subtitle1">{`Thông tin người nhận quà`}</Typography>
                        {_.map(fieldList, (fieldItem) => {
                            return (
                                <Fragment key={fieldItem.key}>
                                    {fieldItem.type === 'text' && (
                                        <Controller
                                            key={fieldItem.key}
                                            name={fieldItem.key}
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    value={field.value ?? ''}
                                                    required={fieldItem.required}
                                                    label={fieldItem.label}
                                                    type={fieldItem.type}
                                                    error={Boolean(errors[fieldItem.key])}
                                                    helperText={errors[fieldItem.key]?.message as string}
                                                />
                                            )}
                                        />
                                    )}
                                    {fieldItem.type === 'checkbox' && (
                                        <Controller
                                            key={fieldItem.key}
                                            name={fieldItem.key}
                                            control={control}
                                            render={({ field }) => (
                                                <FormControl error={Boolean(errors[fieldItem.key])}>
                                                    <FormGroup>
                                                        <FormControlLabel
                                                            control={<Checkbox checked={field.value ?? false} onChange={field.onChange} />}
                                                            label={fieldItem.label}
                                                        />
                                                    </FormGroup>
                                                    <FormHelperText>{errors[fieldItem.key]?.message as string}</FormHelperText>
                                                </FormControl>
                                            )}
                                        />
                                    )}

                                    {fieldItem.type === 'select' && (
                                        <Controller
                                            key={fieldItem.key}
                                            name={fieldItem.key}
                                            control={control}
                                            render={({ field }) => (
                                                <FormControl error={Boolean(errors[fieldItem.key])}>
                                                    <InputLabel required={fieldItem.required}>{fieldItem.label}</InputLabel>
                                                    <Select {...field} label={fieldItem.label} value={field.value ?? ''}>
                                                        {_.map(fieldItem.options, (option) => {
                                                            return (
                                                                <MenuItem key={option} value={option}>
                                                                    {option}
                                                                </MenuItem>
                                                            );
                                                        })}
                                                    </Select>
                                                    <FormHelperText>{errors[fieldItem.key]?.message as string}</FormHelperText>
                                                </FormControl>
                                            )}
                                        />
                                    )}

                                    {fieldItem.type === 'radio' && (
                                        <Controller
                                            key={fieldItem.key}
                                            name={fieldItem.key}
                                            control={control}
                                            render={({ field }) => (
                                                <FormControl error={Boolean(errors[fieldItem.key])}>
                                                    <FormLabel required={fieldItem.required}>{fieldItem.label}</FormLabel>
                                                    <RadioGroup {...field} value={field.value ?? ''}>
                                                        {_.map(fieldItem.options, (option) => {
                                                            return (
                                                                <FormControlLabel
                                                                    key={option}
                                                                    value={option}
                                                                    control={<Radio />}
                                                                    label={option}
                                                                />
                                                            );
                                                        })}
                                                    </RadioGroup>
                                                    <FormHelperText>{errors[fieldItem.key]?.message as string}</FormHelperText>
                                                </FormControl>
                                            )}
                                        />
                                    )}

                                    {fieldItem.type === 'multi-checkbox' && (
                                        <Controller
                                            key={fieldItem.key}
                                            name={fieldItem.key}
                                            control={control}
                                            render={({ field: { onChange, value } }) => {
                                                console.log(value, 'value', fieldItem.key);

                                                return (
                                                    <FormControl error={Boolean(errors[fieldItem.key])}>
                                                        <FormLabel required={fieldItem.required}>{fieldItem.label}</FormLabel>
                                                        <FormGroup>
                                                            {_.map(fieldItem.options, (option) => (
                                                                <FormControlLabel
                                                                    key={option}
                                                                    control={
                                                                        <Checkbox
                                                                            checked={Array.isArray(value) && value.includes(option)}
                                                                            onChange={(e) =>
                                                                                handleChangeMultiCheckbox(e, option, value, onChange)
                                                                            }
                                                                        />
                                                                    }
                                                                    label={option}
                                                                />
                                                            ))}
                                                            <FormHelperText>{errors[fieldItem.key]?.message as string}</FormHelperText>
                                                        </FormGroup>
                                                    </FormControl>
                                                );
                                            }}
                                        />
                                    )}
                                </Fragment>
                            );
                        })}
                    </Stack>
                </BlurView>
            </Stack>

            <Stack px={2} pt={1}>
                <LoadingButton
                    onClick={_.isEmpty(userInfoZalo) ? () => refPermissionZalo.current?.toggle() : handleSubmit(onSubmit)}
                    size="large"
                    fullWidth
                    variant="contained"
                    // disabled={Boolean(qGetDataFromQRCode.error) || (!hasMatchPhone && Boolean(user))}
                    // loading={mConfirm.isPending || mCheckPhone.isPending}
                >
                    {`Xác nhận`}
                </LoadingButton>
            </Stack>
        </Container>
    );
};

export default AccountInfoCustom;
