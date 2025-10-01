import Image from 'src/components/image/image';
import { Stack } from '@mui/material';
import { pxToRem } from 'src/theme/typography';
const baseUrl = 'https://advancesystem.creasia.vn/Contents/lixil/';
export const LixilTopImage = () => {
    return (
        <Stack direction={'row'} spacing={2} alignItems={'center'} justifyContent={'space-between'}>
            <Image src={`${baseUrl}logo-1.png`} alt="logo-1" sx={{ width: pxToRem(80), alignSelf: 'center' }} />
            <Image src={`${baseUrl}logo-2.png`} alt="logo-2" sx={{ width: pxToRem(80), alignSelf: 'center' }} />
        </Stack>
    );
};
