import Image from 'src/components/image/image';
const baseUrl = 'https://advancesystem.creasia.vn/Contents/lixil/';

export const LixilBgImage = () => {
    return (
        <Image
            src={`${baseUrl}bg.png`}
            alt="bg"
            ratio="9/16"
            sx={{
                zIndex: -1,
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                pointerEvents: 'none'
            }}
        />
    );
};
