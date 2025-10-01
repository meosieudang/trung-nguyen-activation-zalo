import { Button, Stack, Typography, useTheme } from '@mui/material';
import { CircleAlert } from 'lucide-react';
import React from 'react';
import { closeApp, requestUpdateZalo } from 'zmp-sdk/apis';
import { Modal } from 'zmp-ui';

export const refUpdateZaloModal = React.createRef<{ toggle: () => void }>();
const UpdateZaloModal = ({}) => {
    const [open, setOpen] = React.useState(false);

    const updateZalo = async () => {
        try {
            await requestUpdateZalo({});
            await closeMiniApp();
        } catch (error) {
            console.log(error);
        }
    };

    const closeMiniApp = async () => {
        try {
            await closeApp({});
        } catch (error) {
            // xử lý khi gọi api thất bại
            console.log(error);
        }
    };

    const handleOk = async () => {
        await updateZalo();
    };

    const handleClose = async () => {
        await closeMiniApp();
    };

    React.useImperativeHandle(refUpdateZaloModal, () => ({
        toggle: () => setOpen(!open)
    }));
    const theme = useTheme();
    return (
        <Modal maskClosable={false} visible={open} onClose={handleClose} verticalActions>
            <Stack alignItems={'center'} gap={'1rem'}>
                <CircleAlert size={60} color={theme.palette.primary.main} />
                <Typography variant="h6" textAlign={'center'}>
                    {'Cập nhật Zalo'}
                </Typography>
                <Typography>{'Vui lòng cập nhật Zalo để sử dụng ứng dụng!'}</Typography>
                <Stack direction={'row'} spacing={1.5} alignSelf={'flex-end'}>
                    <Button variant="contained" onClick={handleOk}>
                        {'Đồng ý'}
                    </Button>
                    <Button variant="text" onClick={handleClose}>
                        {'Để sau'}
                    </Button>
                </Stack>
            </Stack>
        </Modal>
    );
};

export default UpdateZaloModal;
