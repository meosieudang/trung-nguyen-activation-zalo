import Image from 'src/components/image/image';
const baseUrl = 'https://advancesystem.creasia.vn/Contents/hzl/';

export const HzlBgImage = () => {
    return (
        <Image
            src={`${baseUrl}bg.png`}
            alt="bg"
            sx={{
                zIndex: -1,
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                pointerEvents: 'none'
            }}
        />
    );
};
