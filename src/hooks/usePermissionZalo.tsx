import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { authorize, getAccessToken, getDeviceIdAsync, getPhoneNumber, getSetting, getSystemInfo, getUserInfo } from 'zmp-sdk/apis';
import { useGlobalValue } from '../components/app';
import { refUpdateZaloModal } from '../components/UpdateZaloModal';
import { replace84 } from '../utils';
import axiosServices from '../utils/axios';
import { toast } from 'src/components/snackbar';

export const useGetSettingQuery = () => {
    const [val, setVal] = useGlobalValue();
    const q = useQuery({
        queryKey: ['useGetSetting'],
        queryFn: () => getSetting({})
    });

    useEffect(() => {
        if (q.data?.authSetting) {
            console.log(q.data.authSetting, 'data auth setting');
            setVal((prev) => ({
                ...prev,
                hasAuthorize: Boolean(q.data.authSetting['scope.userInfo'] && q.data.authSetting['scope.userPhonenumber'])
            }));
        }
    }, [q.data]);
    return q;
};

export const useAuthorizeMutation = () => {
    return useMutation({
        mutationFn: () =>
            authorize({
                scopes: ['scope.userInfo', 'scope.userPhonenumber']
            })
    });
};

export const useGetAccessTokenQuery = () => {
    const [val, setVal] = useGlobalValue();
    return useQuery({
        queryKey: ['useGetAccessToken'],
        queryFn: () => getAccessToken(),
        enabled: val.hasAuthorize
    });
};

export const useGetUserInfoQuery = () => {
    const [val, setVal] = useGlobalValue();
    const q = useQuery({
        queryKey: ['useGetUserInfo'],
        queryFn: () => getUserInfo({ avatarType: 'small' }),
        enabled: val.hasAuthorize
    });
    useEffect(() => {
        if (q.data) {
            console.log(q.data, 'data user info');
            setVal((prev) => ({ ...prev, userInfoZalo: _.get(q.data, 'userInfo') }));
        } else {
            console.log(q.error, 'error user info');
        }
    }, [q.data]);
    return q;
};

export const useGetTokenPhoneNumber = () => {
    const [val, setVal] = useGlobalValue();
    return useQuery({
        queryKey: ['useGetTokenPhoneNumber'],
        queryFn: () => getPhoneNumber({ fail: console.warn }),
        enabled: val.hasAuthorize
    });
};

const useGetPhoneNumberQuery = (access_token: string, code: string) => {
    const [val, setVal] = useGlobalValue();
    const q = useQuery<{ data: { error: number; message: string; data: { number: string } } }>({
        queryKey: ['useGetPhoneNumberQuery', access_token, code],
        queryFn: () =>
            axiosServices.post(`api/miniapp/cregift/getphonenumber`, {
                access_token,
                code
            }),
        enabled: Boolean(access_token && code && val.hasAuthorize),
        staleTime: Infinity
    });
    useEffect(() => {
        console.log(q.data, 'data get phone number');
        const data = q.data;
        if (_.get(data, 'error') === 0) {
            setVal((prev) => ({ ...prev, phoneNumberZalo: replace84(_.get(data, 'data.number')) }));
        }
        if (_.includes([114, 115, 116, 117, 118, 119], _.get(data, 'error'))) {
            toast.error(`Có lỗi khi lấy thông tin số điện thoại #${_.get(data, 'error')}. Vui lòng thử lại sau`);
        }
    }, [q.data]);
    return q;
};

export const useGetInfoToken = () => {
    const qAccessToken = useGetAccessTokenQuery();
    const qTokenPhoneNumber = useGetTokenPhoneNumber();
    console.log(qAccessToken.data, qTokenPhoneNumber.data, 'data access token and token phone number');

    return { access_token: qAccessToken.data ?? '', code: qTokenPhoneNumber.data?.token ?? '' };
};

const MINIMUM_ANDROID_VERSION = '724';
const MINIMUM_IOS_VERSION = '573';
// const MINIMUM_SDK_VERSION = '2.34.0';

export const useGetSystemInfoQuery = () => {
    const { data, error } = useQuery({
        queryKey: ['useGetSystemInfoQuery'],
        queryFn: () => getSystemInfo(),
        staleTime: Infinity
    });
    useEffect(() => {
        if (data) {
            console.log(data, 'data system info');
            if (_.toLower(data.platform) === 'android' && _.toNumber(data.zaloVersion) <= _.toNumber(MINIMUM_ANDROID_VERSION)) {
                console.log('sdk version is too old');
                refUpdateZaloModal.current?.toggle();
            }
            if (_.toLower(data.platform) === 'ios' && _.toNumber(data.zaloVersion) <= _.toNumber(MINIMUM_IOS_VERSION)) {
                console.log('sdk version is too old');
                refUpdateZaloModal.current?.toggle();
            }
        } else {
            console.log(error, 'error system info');
        }
    }, [data]);

    return data;
};

export const useCheckPermission = () => {
    const qSetting = useGetSettingQuery();
    const qUserInfo = useGetUserInfoQuery();
    const { access_token, code } = useGetInfoToken();
    const qGetInfoPhoneNumber = useGetPhoneNumberQuery(access_token, code);
    const mAuthorize = useAuthorizeMutation();
    const [val, setVal] = useGlobalValue();
    console.log(val, 'val global');

    const requestPermission = () => {
        mAuthorize.mutate(undefined, {
            onSuccess(data) {
                console.log(data, 'data request permission');
                if (data['scope.userInfo'] && data['scope.userPhonenumber']) {
                    setVal((prev) => ({ ...prev, hasAuthorize: true }));
                } else {
                    setVal((prev) => ({ ...prev, hasAuthorize: false }));
                    toast.error(`Có lỗi dữ liệu. Vui lòng thử lại sau`);
                }
            },
            onError(error) {
                console.log(error, 'error request permission');
                setVal((prev) => ({ ...prev, hasAuthorize: false }));
            }
        });
    };

    return {
        requestPermission
    };
};

export const useGetDeviceId = () => {
    const [val, setVal] = useGlobalValue();

    const { data } = useQuery({
        queryKey: ['useGetDeviceId'],
        queryFn: () => getDeviceIdAsync()
    });

    useEffect(() => {
        if (data) {
            setVal((prev) => ({ ...prev, deviceId: data }));
        } else {
            console.log('error get device id');
        }
    }, [data]);

    return data;
};
