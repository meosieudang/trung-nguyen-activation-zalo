import Image from 'src/components/image/image';
import { pxToRem } from 'src/theme/typography';
const baseUrl = 'https://advancesystem.creasia.vn/Contents/lixil/';
export const LixilTagline = () => {
    return <Image src={`${baseUrl}tagline.png`} alt="tagline" sx={{ width: pxToRem(300), alignSelf: 'center' }} />;
};
