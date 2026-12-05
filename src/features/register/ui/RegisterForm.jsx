import {Form} from "@/shared/ui/form";
import {Field} from "@/shared/ui/field";
import {useEffect, useRef, useState} from "react";
import {useRegister} from "../model/useRegister";
import {validationRegisterForm} from "../model/validation";

const RegisterForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({})

    const nameRef = useRef(null)

    const registerMutation = useRegister();

    useEffect(() => {
        nameRef.current?.focus();
    }, [])

    const handleSubmit = (e) => {
        setErrors({});
        e.preventDefault();
        const validationErrors = validationRegisterForm(name, email, password);
        setErrors(validationErrors);

        if(Object.keys(validationErrors).length > 0){
            return;
        }

        registerMutation.mutate(
            {name, email, password},
            {
                onError: (error) =>{
                    setErrors((prev) => ({
                        ...prev,
                        form: error.userMessage,
                    }));
                }
            }
        )
    }

    return (
        <Form
            noValidate
            title="Регистрация"
            btnText="Зарегистрироваться"
            isLoading={registerMutation.isPending}
            loaderText={"Регистрируем..."}
            error={errors?.form}
            onSubmit={handleSubmit}
            className="block"
        >

            <Field
                ref={nameRef}
                placeholder="Введите имя"
                label="Имя"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                error={errors?.userName}
            />

            <Field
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
                placeholder="Придумайте пароль"
                label="Пароль"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                error={errors?.password}
            />
        </Form>
    )
}

export default RegisterForm;