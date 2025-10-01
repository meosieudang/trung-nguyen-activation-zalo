import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';
import { createGlobalState } from 'react-use';
import ThemeProvider from 'src/theme';
import { App, SnackbarProvider, ZMPRouter } from 'zmp-ui';
import FallbackComponent from './FallbackComponent';
import Layout from './layout';
import { Snackbar } from './snackbar';
// @mui
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

type GetUserInfoReturns = {
    userInfo: {
        id: string;
        name: string;
        avatar: string;
        idByOA?: string;
        isSensitive?: boolean;
        followedOA?: boolean;
    };
};

interface GlobalState {
    phoneNumberZalo: string | null;
    userInfoZalo: GetUserInfoReturns['userInfo'] | null;
    hasAuthorize: boolean;
    projectType: string | null;
    deviceId: string | null;
}

export const useGlobalValue = createGlobalState<GlobalState>({
    projectType: null,

    deviceId: null,
    phoneNumberZalo: null,
    userInfoZalo: null,
    hasAuthorize: false

    // phoneNumberZalo: '0818181318',
    // userInfoZalo: {
    //     avatar: 'https://s75-ava-talk.zadn.vn/5/4/3/3/13/75/21bd430758c6ff0fb41041c21f061898.jpg',
    //     followedOA: false,
    //     id: '6387044739791513066',
    //     idByOA: undefined,
    //     isSensitive: false,
    //     name: 'Hoàng Thuận'
    // },
    // hasAuthorize: true,
    // deviceId: 'd2b0647264e093ec513378c5547176b4'
});

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false
        }
    }
});

const MyApp = () => {
    console.log(import.meta.env, 'sss');

    return (
        <ErrorBoundary FallbackComponent={FallbackComponent}>
            <QueryClientProvider client={queryClient}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <ThemeProvider>
                        <App>
                            <SnackbarProvider>
                                <ZMPRouter>
                                    <Layout />
                                    <Snackbar />
                                </ZMPRouter>
                            </SnackbarProvider>
                        </App>
                    </ThemeProvider>
                </LocalizationProvider>
            </QueryClientProvider>
        </ErrorBoundary>
    );
};
export default MyApp;
