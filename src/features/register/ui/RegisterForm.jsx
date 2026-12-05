import {Form} from "@/shared/ui/form";
import {Field} from "@/shared/ui/field";
import {useEffect, useRef, useState} from "react";

const RegisterForm = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const emailRef = useRef(null);

    useEffect(() => {
        emailRef.current?.focus();
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();
    }
    return (
        <Form onSubmit={handleSubmit}>
            <Field
                ref={emailRef}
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