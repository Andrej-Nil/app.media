import {Form} from "@/shared/ui/form";
import {Field} from "@/shared/ui/field";

const RegisterForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('send');
    }
    return (
        <Form onSubmit={handleSubmit}>
            <Field
                label="Почта"
                name="email"
                type="email"
            />

            <Field
                label="Пароль"
                name="password"
                type="password"
            />
        </Form>
    )
}

export default RegisterForm;