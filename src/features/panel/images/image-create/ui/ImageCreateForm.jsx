import {Form} from "@/shared/ui/form";
import {useState} from "react";
import {Field} from "@/shared/ui/field";
import {ImageField} from "@/shared/ui/image-field";

const ImageCreateForm = () => {
    const [name, setName] = useState('');
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
    }
    return (
        <Form
            noValidate
            btnText="Добавить"
            // to="/registration"
            // toText="Нет аккаунта? Зарегистрироваться."
            // isLoading={loginMutation.isPending}
            loaderText={"Загрузка профиля..."}
            error={errors?.form}
            onSubmit={handleSubmit}

        >

            <div className="two-column">
                   <div className="column block">
                        <ImageField />
                   </div>
                   <div className="column block">
                       <Field
                           placeholder="Название"
                           label="Название"
                           name="name"
                           type="text"
                           value={name}
                           onChange={(e) => setName(e.target.value)}
                           autoComplete="email"
                           error={errors?.name}
                       />
                   </div>
            </div>

        </Form>

    )
}

export default ImageCreateForm;