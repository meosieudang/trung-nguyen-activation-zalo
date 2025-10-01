// eslint-disable-next-line import/no-extraneous-dependencies
import * as Yup from 'yup';
import { useCallback, useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
// routes
// _mock
// types
// assets
// components
import FormProvider, { RHFCode } from 'src/components/hook-form';
import { isNull } from 'lodash';
import { Card, CardContent, CardHeader } from '@mui/material';
import { bgGradient } from 'src/theme/css';
import { alpha } from '@mui/material/styles';
// ----------------------------------------------------------------------

interface FormValuesProps {
    code: string;
}

type Props = {
    open: boolean;
    onClose: VoidFunction;
    term: string;
};

export default function TermDialog({ open, onClose, term }: Props) {
    const renderTerm = (
        <Box
            sx={{
                ...bgGradient({
                    startColor: '#73dbf4',
                    endColor: alpha('#73dbf4', 0.9),
                    direction: '135deg'
                })
            }}
        >
            <CardHeader
                sx={{ p: 1 }}
                title={
                    <Typography
                        textAlign={'center'}
                        textTransform={'uppercase'}
                        whiteSpace={'pre-line'}
                        variant="subtitle2"
                        color={'primary.main'}
                        fontSize={'0.8rem'}
                    >
                        {`Thông báo\n`}
                        <Typography fontSize={'0.8rem'} component={'span'} variant="subtitle2" color={'primary.main'}>
                            Điều khoản sử dụng thông tin cá nhân
                        </Typography>
                    </Typography>
                }
            />
            <CardContent sx={{ bgcolor: 'background.paper', overflowY: 'auto', height: 'calc(100vh - 400px)', p: 2 }}>
                <Typography variant="body2" whiteSpace={'pre-line'}>
                    {term}
                </Typography>
            </CardContent>
        </Box>
    );
    return (
        <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
            {renderTerm}
            <DialogActions>
                <Button fullWidth variant="contained" color="primary" onClick={onClose}>
                    Đóng
                </Button>
            </DialogActions>
        </Dialog>
    );
}
