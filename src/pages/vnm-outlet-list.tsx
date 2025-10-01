import Image from 'src/components/image/image';
import { useGetRegisterQuery } from 'src/hooks/use-vinamilk-api';
import { VNMRegisterResponse } from 'src/types/api';
import { Box, Card, Stack, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { useNavigate } from 'zmp-ui';
import Header from 'zmp-ui/header';
import bg2 from '../static/images/vnm-bg-2.png';

const VinamilkOutletList = () => {
    const navigate = useNavigate();
    const qRegister = useGetRegisterQuery();
    const data = qRegister.data?.data;
    console.log(data, 'qRegister');

    const handleBack = () => {
        navigate('/vnm-home-page', { replace: true, direction: 'backward' });
    };

    const onPressItem = (item: VNMRegisterResponse) => {
        console.log('onPressItem', item);
        navigate('/vnm-qr-code', { replace: true, state: { sellid: item.id, schoolName: item.shopName } });
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100vh' }}>
            <Header
                onBackClick={handleBack}
                title={
                    (
                        <Typography variant="h6" fontWeight={400}>
                            {'Danh sách trường'}
                        </Typography>
                    ) as unknown as string
                }
                style={{ background: 'transparent', boxShadow: 'none' }}
            />
            <Stack spacing={2} m={2}>
                {_.size(data) > 0 ? (
                    data?.map((item, index) => <OutletItem key={index} item={item} onPress={() => onPressItem(item)} />)
                ) : (
                    <Typography variant="body2" textAlign={'center'}>
                        Không có dữ liệu
                    </Typography>
                )}
            </Stack>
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
    );
};

export default VinamilkOutletList;

// ==================================================
const OutletItem = ({ item, onPress }: { item: VNMRegisterResponse; onPress: () => void }) => {
    return (
        <Card sx={{ p: 2 }} onClick={onPress}>
            <Stack spacing={1}>
                <Label label="Tên trường" value={item.shopName} />
                <Label label="Ngày đăng ký" value={dayjs(item.createdDate).format('DD/MM/YYYY')} />
                <Label label="Code" value={item.orderCode} />
            </Stack>
        </Card>
    );
};

const Label = ({ label, value }: { label: string; value: string }) => {
    return (
        <Stack direction={'row'} spacing={1}>
            <Typography variant="body2">{`${label}:`}</Typography>
            <Typography sx={{ flex: 1 }} variant="body2" color={'primary'}>
                {value}
            </Typography>
        </Stack>
    );
};
