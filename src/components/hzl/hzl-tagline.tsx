import Image from 'src/components/image/image';
import { pxToRem } from 'src/theme/typography';
const baseUrl = 'https://advancesystem.creasia.vn/Contents/hzl/';
export const HzlTagline = () => {
    return <Image src={`${baseUrl}tagline.png`} alt="tagline" sx={{ width: pxToRem(300), alignSelf: 'center' }} />;
    // return <Image src={`https://placehold.co/600x400`} alt="tagline" sx={{ width: pxToRem(300), alignSelf: 'center' }} />;
};
