import { useMutation, useQuery } from '@tanstack/react-query';
import axiosServices from 'src/utils/axios';
import { CreateCustomerHzlType } from 'src/types/hzl-types';
//

export const useCreateCustomerHzl = () => {
    return useMutation({
        mutationFn: (data: CreateCustomerHzlType) =>
            axiosServices.post('/api/miniapp/customerluckydraw/create_customers', data, {
                params: {
                    campaignId: data.campaignId
                }
            })
    });
};
