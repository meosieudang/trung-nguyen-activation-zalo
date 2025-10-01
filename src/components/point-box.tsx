import { Divider, Box, Stack, Typography } from '@mui/material';
import React, { useImperativeHandle } from 'react';
import { useGetLoyaltyPointTotal } from '../hooks/useApiv2';
import medal from '../static/icons/medal.png';
import BlurView from './BlurView';
import { useGlobalValue } from './app';

export const refPointBox = React.createRef<{ fetchData: () => void }>();
const PointBox = ({ campaignId }) => {
    const [{ userInfoZalo: user }] = useGlobalValue();
    const qGetLoyaltyPointTotal = useGetLoyaltyPointTotal({
        zaloId: user?.id ?? null
    });
    const d = _.find(qGetLoyaltyPointTotal.data?.data, (t) => t.campaignId === Number(campaignId));

    useImperativeHandle(refPointBox, () => ({
        fetchData: qGetLoyaltyPointTotal.refetch
    }));
    return (
        <BlurView>
            <Stack spacing={2}>
                <Stack direction={'row'} spacing={1}>
                    <Typography>{`Điểm tích lũy:`}</Typography>
                    <Box flex={1} />
                    <img src={medal} style={{ height: 24, width: 24 }} />
                    <Typography fontWeight={'bold'}>{d?.totalPoint}</Typography>
                </Stack>
                <Divider />
                <Stack justifyContent={'space-between'} direction={'row'} spacing={1}>
                    <Typography>{`Tên chương trình:`}</Typography>
                    <Typography fontWeight={'bold'}>{d?.campaignName}</Typography>
                </Stack>
            </Stack>
        </BlurView>
    );
};

export default PointBox;
