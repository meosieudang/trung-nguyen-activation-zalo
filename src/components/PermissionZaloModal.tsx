import { Modal } from 'zmp-ui';
import { useCheckPermission } from '../hooks/usePermissionZalo';
import { Button, Stack, Typography, useTheme } from '@mui/material';
import { CircleAlert } from 'lucide-react';
import { useGlobalValue } from './app';
import { TYPE } from 'src/constant';
import { createRef, useImperativeHandle, useState } from 'react';

export const refPermissionZalo = createRef<{ toggle: () => void }>();
const PermissionZaloModal = ({}) => {
    const [open, setOpen] = useState(false);
    const [{ projectType }] = useGlobalValue();
    const isVnm = projectType === TYPE.VINAMILK;

    const { requestPermission } = useCheckPermission();

    const handleOk = () => {
        setOpen(false);
        requestPermission();
    };

    const handleClose = () => {
        setOpen(false);
    };

    useImperativeHandle(refPermissionZalo, () => ({
        toggle: () => {
            setOpen(true);
        }
    }));
    const theme = useTheme();
    return (
        <Modal maskClosable={false} visible={open} onClose={handleClose} verticalActions>
            <Stack alignItems={'center'} gap={'1rem'}>
                <CircleAlert size={60} color={theme.palette.primary.main} />
                <Typography variant="h5" fontWeight={400} textAlign={'center'}>
                    {'Đăng kí mới'}
                </Typography>
                <Typography variant="body1" textAlign={'center'}>
                    {isVnm
                        ? 'Để phục vụ trong quá trình tham gia bạn vui lòng cho phép Vinamilk truy cập thông tin bao gồm Tên, ảnh đại diện Zalo và số điện thoại liên kết với Zalo nhé!'
                        : 'Cho phép truy cập thông tin người dùng, số điện thoại cho CREGift để sử dụng ứng dụng'}
                </Typography>
                <Stack direction={'row'} spacing={1.5} alignSelf={'flex-end'}>
                    <Button variant="contained" onClick={handleOk} sx={{ fontWeight: 400 }}>
                        {'Đồng ý'}
                    </Button>
                    <Button variant="text" onClick={handleClose} sx={{ fontWeight: 400 }}>
                        {'Để sau'}
                    </Button>
                </Stack>
            </Stack>
        </Modal>
    );
};

export default PermissionZaloModal;
