import {Form} from "@/shared/ui/form";
import {Field} from "@/shared/ui/field";
import {useEffect, useRef, useState} from "react";
import {useLogin} from "../model/useLogin";
import {validateLoginForm} from "@/features/login/model/validation";

const LoginForm = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const emailRef = useRef(null);

    const loginMutation = useLogin()

    useEffect(() => {
        emailRef.current?.focus();
    }, [])

    const handleSubmit = async (e) => {


        e.preventDefault();

        setErrors({});

        const validationErrors = validateLoginForm(email, password);
        setErrors(validationErrors);
        if(Object.keys(validationErrors).length > 0){

            return;
        }

        loginMutation.mutate(
            {email, password},
            {
                onError: (error) => {
                    setErrors((prev) => ({
                        ...prev,
                        form: error.userMessage
                    }));
                    setPassword('');
                }
            }
        )
    }
    return (
        <Form
            noValidate
            btnText="Войти"
            // to="/registration"
            // toText="Нет аккаунта? Зарегистрироваться."
            isLoading={loginMutation.isPending}
            loaderText={"Загрузка профиля..."}
            error={errors?.form}
            onSubmit={handleSubmit}
            className="block"
        >
            <Field
                ref={emailRef}
                placeholder="Введите почту"
                label="Почта"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                error={errors?.email}
            />

            <Field
                placeholder="Введите пароль"
                label="Пароль"
                name="password"
                type="password"
                value={password}
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                error={errors?.password}
            />
        </Form>
    )
}

export default LoginForm;