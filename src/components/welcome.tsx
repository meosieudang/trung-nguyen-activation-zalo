import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Avatar, Header } from 'zmp-ui';
import { useGlobalValue } from './app';

export const Welcome = () => {
    const [{ userInfoZalo: user }] = useGlobalValue();

    return (
        <Header
            style={{
                flex: 'none',
                background: 'transparent',
                boxShadow: 'none',
                paddingTop: 'env(safe-area-inset-top)'
            }}
            showBackIcon={false}
            title={
                (
                    <Stack direction={'row'} spacing={1} alignItems={'center'} justifyItems={'center'}>
                        <Avatar src={user?.avatar} />
                        <Stack>
                            <Typography variant="body2">{user?.name ? renderCurrentMoment() : 'Xin chào,'}</Typography>
                            <Typography variant="body1">{user?.name ?? 'Guest'}</Typography>
                        </Stack>
                    </Stack>
                ) as unknown as string
            }
        />
    );
};

const renderCurrentMoment = () => {
    const currentTime = new Date().getHours();
    let greetingText = '';

    if (currentTime < 12) {
        greetingText = 'Chào buổi sáng,';
    } else if (currentTime < 18) {
        greetingText = 'Chào buổi chiều,';
    } else {
        greetingText = 'Chào buổi tối,';
    }
    return greetingText;
};
