import { lazy, Suspense, useEffect } from 'react';
import { Route } from 'react-router';
import { getSystemInfo } from 'zmp-sdk';
import { AnimationRoutes, Box, useNavigate } from 'zmp-ui';
import { useGetDeviceId, useGetSystemInfoQuery } from '../hooks/usePermissionZalo';

import { Typography } from '@mui/material';
import { TYPE } from '../constant';
import { useGlobalValue } from './app';
import Navigation from './navigation';
import PermissionZaloModal from './PermissionZaloModal';
import UpdateZaloModal from './UpdateZaloModal';

const Home = lazy(() => import('../pages/index'));
const QRCode = lazy(() => import('../pages/qr-code'));
const AccountInfo = lazy(() => import('../pages/account-info'));
const UserPage = lazy(() => import('../pages/user'));
const SchemePage = lazy(() => import('../pages/scheme'));
const RewardPage = lazy(() => import('../pages/reward'));
const HomeByCampaign = lazy(() => import('../pages/home-by-campaign'));
const PointHistory = lazy(() => import('../pages/point-history'));
const MyGiftPage = lazy(() => import('../pages/my-gift'));
const GiftDetailPage = lazy(() => import('../pages/gift-detail'));
const CongraGiftPage = lazy(() => import('../pages/congra-gift'));
const AccountInfoTBWA = lazy(() => import('../pages/account-info-tbwa'));
const AccountInfoCustom = lazy(() => import('../pages/account-info-custom'));
const WorkshopInfo = lazy(() => import('../pages/workshop-info'));
// VINAMILK
const VinamilkInfoCustomer = lazy(() => import('../pages/vnm-info-customer'));
const VinamilkHomePage = lazy(() => import('../pages/vnm-home-page'));
const VinamilkQRCode = lazy(() => import('../pages/vnm-qr-code'));
const VinamilkOutletList = lazy(() => import('../pages/vnm-outlet-list'));

// Lixil
const LixilHomePage = lazy(() => import('../pages/lixil-home-page'));
const LixilInfoCustomer = lazy(() => import('../pages/lixil-info-customer/lixil-info-customer-view'));
const LixilSurveyCustomer = lazy(() => import('../pages/lixil-survey-customer'));
const LixilTermCondition = lazy(() => import('../pages/lixil-term-condition'));

// Hzl
const HzlHomePage = lazy(() => import('../pages/hzl-home-page'));
const HzlInfoCustomer = lazy(() => import('../pages/hzl-info-customer-page'));
const HzlSuccessPage = lazy(() => import('../pages/hzl-success-page'));

// const paramsString2 = '?code=247&type=5';
// const paramsString2 = '?code=z697Epz9fqhR3gB5&type=2';
// const a = new URLSearchParams(location.search);
// console.log(a.get("code"), window.location.search);
// Lixil
// export const mockParamsLixil = '?type=376';

if (false) {
    document.body.style.setProperty('--zaui-safe-area-inset-top', '24px');
} else if (getSystemInfo().platform === 'android') {
    const statusBarHeight = window.ZaloJavaScriptInterface?.getStatusBarHeight() ?? 0;
    const androidSafeTop = Math.round(statusBarHeight / window.devicePixelRatio);
    document.body.style.setProperty('--zaui-safe-area-inset-top', `${androidSafeTop}px`);
}

const Layout = () => {
    const navigate = useNavigate();
    const qSystemInfo = useGetSystemInfoQuery();
    const qDeviceId = useGetDeviceId();
    const [v, setGlobal] = useGlobalValue();
    // const { granted } = useCheckPermission({ disableCheck: false });
    // const locationPath = new URLSearchParams(mockParamsLixil);
    // const locationPath = new URLSearchParams(paramsString2);
    const locationPath = new URLSearchParams(location.search);

    const type = locationPath.get('type');
    const code = locationPath.get('code');

    useEffect(() => {
        // console.log(locationPath.get("type") === TYPE.LUCKY_DRAW);
        setGlobal((prev) => ({ ...prev, projectType: type }));

        if (locationPath.has('type') && type === TYPE.VINAMILK) {
            return navigate(`/vnm-home-page`, { state: { type }, replace: true });
        }

        if (locationPath.has('type') && type === TYPE.LIXIL) {
            return navigate(`/lixil-home-page`, { state: { type }, replace: true });
            // return navigate(`/lixil-term-condition`, { state: { type }, replace: true });
            // return navigate(`/lixil-survey-customer`, { state: { type }, replace: true });
        }

        if (locationPath.has('type') && type === TYPE.HZL) {
            return navigate(`/hzl-home-page`, { state: { type }, replace: true });
            // return navigate(`/hzl-info-customer`, { state: { type }, replace: true });
            // return navigate(`/hzl-success-page`, { state: { type }, replace: true });
        }

        if (locationPath.has('code') && locationPath.has('type')) {
            if (type === TYPE.SCHEME) {
                return navigate(`/account-info`, { state: { code, type }, replace: true });
            }
            if (type === TYPE.TBWA) {
                return navigate(`/account-info-tbwa`, { state: { code, type }, replace: true });
            }
            if (type === TYPE.WORKSHOP) {
                return navigate('/workshop-info', { state: { code, type }, replace: true });
            }

            return navigate(`/account-info`, { state: { code, type }, replace: true });
        }
    }, []);

    return (
        <>
            <Box flex flexDirection="column" style={{ height: '100vh' }}>
                {/* <Box className="aaa"> */}
                <Suspense fallback={<FallBackComponent />}>
                    <AnimationRoutes>
                        <Route path="/" element={<Home />} />
                        <Route path="/account-info" element={<AccountInfo />} />
                        <Route path="/scheme/:code/:type?" element={<SchemePage />} />
                        <Route path="/notification" element={<></>} />
                        <Route path="/user" element={<UserPage />} />
                        <Route path="/qr-code/:code?" element={<QRCode />} />
                        <Route path="/reward/:campaignId?" element={<RewardPage />} />
                        <Route path="/home-by-campaign/:campaignId/:campaignName?" element={<HomeByCampaign />} />
                        <Route path="/point-history/:campaignId?" element={<PointHistory />} />
                        <Route path="/my-gift/:campaignId?" element={<MyGiftPage />} />
                        <Route path="/gift-detail" element={<GiftDetailPage />} />
                        <Route path="/congra-gift" element={<CongraGiftPage />} />
                        <Route path="/account-info-tbwa" element={<AccountInfoTBWA />} />
                        <Route path="/account-info-custom/:code/:type?" element={<AccountInfoCustom />} />
                        <Route path="/workshop-info" element={<WorkshopInfo />} />

                        {/* Vinamilk */}
                        <Route path="/vnm-home-page" element={<VinamilkHomePage />} />
                        <Route path="/vnm-info-customer" element={<VinamilkInfoCustomer />} />
                        <Route path="/vnm-outlet-list" element={<VinamilkOutletList />} />
                        <Route path="/vnm-qr-code" element={<VinamilkQRCode />} />

                        {/* Lixil */}
                        <Route path="/lixil-home-page" element={<LixilHomePage />} />
                        <Route path="/lixil-info-customer" element={<LixilInfoCustomer />} />
                        <Route path="/lixil-survey-customer" element={<LixilSurveyCustomer />} />
                        <Route path="/lixil-term-condition" element={<LixilTermCondition />} />

                        {/* Hzl */}
                        <Route path="/hzl-home-page" element={<HzlHomePage />} />
                        <Route path="/hzl-info-customer-page" element={<HzlInfoCustomer />} />
                        <Route path="/hzl-success-page" element={<HzlSuccessPage />} />
                    </AnimationRoutes>
                </Suspense>
                {/* </Box> */}
                {/* <Navigation /> */}
                <PermissionZaloModal />
                {import.meta.env.DEV ? null : <UpdateZaloModal />}
            </Box>
        </>
    );
};

export default Layout;

const FallBackComponent = () => {
    return (
        <Box style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={400}>
                Đang tải...
            </Typography>
        </Box>
    );
};
