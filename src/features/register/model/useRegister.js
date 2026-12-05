import {useNavigation} from "react-router";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {register} from "@/entities/user";

export const useRegister = () => {
    const navigation = useNavigation();
    const queryClient = useQueryClient();


    return useMutation({
        mutationFn: async ({name, email, password}) => {
            try {
                return await register(name, email, password);
            }catch (error) {
                throw error;
            }
        },
        networkMode: 'always',
        onSuccess: (data) => {
            console.log(data);
        }
    })
}