import {Form} from "@/shared/ui/form";
import {Field} from "@/shared/ui/field";
import {useEffect, useRef, useState} from "react";
import {useRegister} from "../model/useRegister";

const RegisterForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const nameRef = useRef(null);

    const registerMutation = useRegister()

    useEffect(() => {
        nameRef.current?.focus();
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();

        registerMutation.mutate(
            {name, email, password},

        )
    }
    return (
        <Form
            noValidate
            onSubmit={handleSubmit}
        >

            <Field
                ref={nameRef}
                placeholder="Введите имя"
                label="Имя"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <Field
                placeholder="Введите почту"
                label="Почта"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <Field
                placeholder="Введите пароль"
                label="Пароль"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
        </Form>
    )
}

export default RegisterForm;