import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import { CircleUserIcon, Home, Phone } from 'lucide-react';
import React, { useMemo } from 'react';
import { useToBeImplemented } from '../hooks/useToBeImplemented';
import { useVirtualKeyboardVisible } from '../hooks/useVirtualKeyboardVisible';
import { useNavigate, useLocation } from 'zmp-ui';

const tabs = {
    '/': {
        label: 'Trang chủ',
        icon: <Home />
    },
    // '/phone': {
    //     label: 'Liên hệ',
    //     icon: <Phone />
    // },
    '/user': {
        label: 'Cá nhân',
        icon: <CircleUserIcon />
    }
};

export const NO_BOTTOM_NAVIGATION_PAGES = ['/account-info', '/qr-code/', '/game', '/scheme', '/congra-gift'];

const Navigation = () => {
    const [value, setValue] = React.useState(0);
    const navigate = useNavigate();
    const keyboardVisible = useVirtualKeyboardVisible();
    const location = useLocation();
    const onClick = useToBeImplemented();

    const noBottomNav = useMemo(() => {
        return (
            NO_BOTTOM_NAVIGATION_PAGES.includes(location.pathname) ||
            location.pathname.startsWith('/vnm') ||
            location.pathname.startsWith('/lixil') ||
            location.pathname.startsWith('/hzl')
        );
    }, [location]);

    if (
        noBottomNav ||
        keyboardVisible ||
        location.pathname.startsWith('/qr') ||
        location.pathname.startsWith('/scheme') ||
        location.pathname.startsWith('/account') ||
        location.pathname.startsWith('/game') ||
        location.pathname.startsWith('/welcome') ||
        location.pathname.startsWith('/home-by') ||
        location.pathname.startsWith('/reward') ||
        location.pathname.startsWith('/point-history') ||
        location.pathname.startsWith('/my-gift') ||
        location.pathname.startsWith('/gift-detail') ||
        location.pathname.startsWith('/workshop-info')
    ) {
        return <></>;
    }

    const handleChange = (path: string) => {
        if (path === '/phone') {
            // window.open('tel:1900996672');
            onClick();
            return;
        }
        return navigate(path, { replace: true });
    };

    return (
        <BottomNavigation
            sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgb(255,255,255, .35)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                height: 'auto',
                boxShadow: '0px 3px 3px -2px rgba(0, 0, 0, 0.2), 0px 3px 4px 0px rgba(0, 0, 0, 0.14), 0px 1px 8px 0px rgba(0, 0, 0, 0.12)'
            }}
            showLabels
            value={value}
            onChange={(event, newValue) => {
                if (newValue === 1) {
                    return;
                }
                setValue(newValue);
            }}
        >
            {Object.keys(tabs).map((path: any) => (
                <BottomNavigationAction
                    sx={{ py: '1rem', pb: '2rem' }}
                    key={path}
                    label={tabs[path].label}
                    icon={tabs[path].icon}
                    onClick={() => handleChange(path)}
                />
            ))}
        </BottomNavigation>
    );
};
export default Navigation;
